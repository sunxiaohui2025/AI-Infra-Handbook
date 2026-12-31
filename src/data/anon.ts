// 匿名访客标识 + 访问埋点 + 反馈提交。
// 不需要注册：首次访问在浏览器 localStorage 生成一个随机 ID（ai_vid），之后每次访问都带上。
// 后端只收到匿名 ID，不含姓名/手机/邮箱等个人信息。
import { backendUrl } from './site';

const KEY = 'ai_vid';

// 心跳从 20 秒放宽到 60 秒：每次上报的是「距上次心跳的真实秒数」，累计停留时长不变，
// 但 D1 的 UPDATE 次数（rows_written / 请求量）降到原来的 1/3。
const DWELL_INTERVAL_MS = 60000;
const IDLE_MS = 5 * 60_000; // 连续五分钟没有操作后暂停

// 本次浏览对应的 pageview id + 上次心跳时间，用于累加停留时长
let pvId = 0;
let lastPing = 0;
let dwellTimer: number | undefined;

/** 取得（或首次生成）匿名访客 ID。存 localStorage，跨页面、跨访问保持。 */
export function getAnonId(): string {
  try {
    let v = localStorage.getItem(KEY);
    if (!v) {
      v = (crypto.randomUUID?.() ?? 'anon-' + Math.random().toString(36).slice(2) + Date.now().toString(36));
      localStorage.setItem(KEY, v);
    }
    return v;
  } catch {
    // localStorage 不可用（隐私模式等）时退回内存随机 ID，本次访问有效
    return 'anon-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

/** 发送一次停留心跳：把自上次心跳以来经过的秒数累加到这一条 pageview 上。 */
function sendDwell(vid: string, id: number, seconds: number) {
  if (!id || !(seconds > 0)) return;
  const dt = Math.round(seconds);
  if (dt <= 0) return;
  try {
    fetch(backendUrl('/api/dwell'), {
      method: 'POST',
      keepalive: true, // 页面跳转/关闭时也尽力送达
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vid, id, dt }),
    }).catch(() => {});
  } catch {
    /* 忽略：埋点不能影响正常浏览 */
  }
}

function stopDwell() {
  if (dwellTimer !== undefined) {
    clearInterval(dwellTimer);
    dwellTimer = undefined;
  }
}

/** 页面加载后启动停留统计：每 60 秒心跳一次；离开/切后台时补发剩余时长。只计“页面可见”的时间。 */
function startDwell(vid: string) {
  stopDwell();
  let activeUntil = 0;
  const activate = () => {
    if (document.hidden) return;
    const now = Date.now();
    if (now > activeUntil) {
      flush();
      lastPing = now;
    }
    activeUntil = now + IDLE_MS;
  };
  function flush() {
    if (!lastPing) return;
    const end = Math.min(Date.now(), activeUntil);
    const sec = Math.floor((end - lastPing) / 1000);
    if (sec > 0) {
      sendDwell(vid, pvId, sec);
      lastPing += sec * 1000;
    }
  }
  const pause = () => {
    flush();
    lastPing = activeUntil = 0;
    stopDwell();
  };
  const resume = () => {
    if (document.hidden || dwellTimer !== undefined) return;
    activate();
    dwellTimer = window.setInterval(flush, DWELL_INTERVAL_MS);
  };
  for (const event of ['scroll', 'pointerdown', 'keydown', 'input']) {
    document.addEventListener(event, activate, { capture: true, passive: true });
  }
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
  resume();
}

/** 上报一次页面浏览，并启动停留时长统计。静默失败，不影响页面本身。 */
export function track(path?: string, title?: string) {
  const vid = getAnonId();
  const payload = {
    vid,
    path: path || location.pathname,
    title: title || document.title,
  };
  try {
    fetch(backendUrl('/api/track'), {
      method: 'POST',
      keepalive: true, // 页面跳转/关闭时也尽力送达
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((r) => r.json().catch(() => ({})))
      .then((d) => {
        if (d && d.id) {
          pvId = d.id;
          startDwell(vid);
        }
      })
      .catch(() => {});
  } catch {
    /* 忽略：埋点不能影响正常浏览 */
  }
}

/** 上报一次「全文PDF」下载。静默失败，不影响下载本身（点击外链会离开当前页）。 */
export function trackPdfDownload() {
  try {
    fetch(backendUrl('/api/pdfdl'), {
      method: 'POST',
      keepalive: true, // 跳转到外部下载地址时也尽力送达
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vid: getAnonId() }),
    }).catch(() => {});
  } catch {
    /* 忽略：埋点不能影响正常下载 */
  }
}

/** 提交一条反馈意见。返回 Promise，可由调用方展示成功/失败。 */
export function sendFeedback(p: { kind: string; content: string; page?: string; contact?: string }) {
  return fetch(backendUrl('/api/feedback'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vid: getAnonId(), ...p }),
  }).then((r) => r.json());
}
