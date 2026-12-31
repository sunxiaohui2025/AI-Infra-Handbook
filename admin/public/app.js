// AI Infra Handbook 实时在线 (Live Pulse) —— 前端逻辑
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const app = $('#app');
let currentTab = 'overview';
let fbFilter = 'all';

/* ---------- 管理员会话（token 只放本标签页的 sessionStorage） ---------- */
const TOKEN_KEY = 'admin_token';
function token() { try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } }
function setToken(t) {
  try { t ? sessionStorage.setItem(TOKEN_KEY, t) : sessionStorage.removeItem(TOKEN_KEY); } catch {}
}

/* ---------- 通用 API 请求 ---------- */
async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const t = token();
  if (t) headers.Authorization = 'Bearer ' + t;
  const res = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (res.status === 401) throw new Error('unauthorized');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || data.error || ('HTTP ' + res.status));
  return data;
}

/* ---------- 管理员登录态：控制「访客明细」「反馈意见」两个标签的显隐 ---------- */
function applyAdminState(on) {
  $$('.tab--admin').forEach((t) => { t.hidden = !on; });
  const btn = $('#adminLoginBtn');
  if (btn) {
    btn.textContent = on ? '管理员已登录 · 退出' : '管理员登录';
    btn.classList.toggle('is-on', on);
    btn.title = on ? '点击退出管理员登录' : '输入管理密码后可查看访客明细与反馈意见';
  }
}

/* ---------- 切换 Tab ---------- */
function setActiveTab(tab) {
  currentTab = tab;
  $$('.tab').forEach((x) => x.classList.toggle('active', x.dataset.tab === tab));
  ['overview', 'lectures', 'visitors', 'feedback'].forEach((t) => {
    const el = $('#tab-' + t);
    if (el) el.hidden = t !== tab;
  });
  if (tab === 'overview') loadPresence();
  if (tab === 'lectures') loadLectures();
  if (tab === 'visitors') loadVisitors();
  if (tab === 'feedback') loadFeedback();
}

/* ---------- 1. 实时在线总览 (真实在线人数 + 真实城市分布 + 走势) ---------- */
let cachedMapNodes = [];

// 数据读取失败：整块换成友好提示（而不是留空白或弹红条）。
// 判定为“额度类”错误时给温和解释；其它错误显示对应提示。
function showDataFallback(msg, quota) {
  const box = $('#dataFallback');
  const overview = $('#tab-overview');
  if (!box || !overview) return;
  const desc = box.querySelector('.fallback-desc');
  const hint = box.querySelector('.fallback-hint');
  const detail = $('#fallbackDetail');
  if (quota) {
    if (desc) desc.innerHTML = '多半是今天的数据库读取额度用完了，不是数据出了问题——<b>你的访问记录一条都没丢，都好好存着。</b>';
    if (hint) hint.innerHTML = '额度每天 <b>北京时间 08:00</b> 自动恢复，届时刷新本页即可看到完整数据。';
  } else {
    if (desc) desc.innerHTML = '<b>数据服务暂时没有响应</b>，可能是网络波动或服务正在重启。';
    if (hint) hint.innerHTML = '稍等片刻再点下面的按钮重试即可。';
  }
  if (detail) {
    // 额度类错误的 message 和友好文案重复，不再重复展示；其它错误才给技术细节
    if (msg && !quota) { detail.textContent = '技术细节：' + msg; detail.hidden = false; }
    else detail.hidden = true;
  }
  overview.classList.add('data-error');
  box.hidden = false;
  // 顶栏在线数未知时显示「—」，避免误导为「真的没人」
  const cnt = $('#onlineCount');
  if (cnt) cnt.textContent = '—';
}

function clearDataFallback() {
  const box = $('#dataFallback');
  const overview = $('#tab-overview');
  if (box) box.hidden = true;
  if (overview) overview.classList.remove('data-error');
}

// 完整统计：只在首屏加载一次。含大量全表聚合，不能高频调用（会烧光 D1 的 rows_read 配额）。
async function loadOverview() {
  try {
    const d = await api('/api/admin/stats');
    clearDataFallback();
    updateOnlineCount(d.onlineCount || 0);
    updateLocatedCount(d.locatedCount || 0, (d.mapNodes || []).length);
    renderKpis(d.kpi);
    loadPdfStats().catch(() => {}); // 独立接口，并行拉取，不影响 stats 渲染
    renderMap(d.mapNodes || []);
    renderChart(d.series);
    renderDwellChart(d.series);
  } catch (e) {
    const raw = e.message && e.message !== 'unauthorized' ? e.message : '';
    const quota = /额度|rows_read|quota|429/i.test(raw);
    showDataFallback(raw, quota);
    throw e;
  }
}

// 轻量在线状态：只查最近 30 分钟的 active 访客（走索引）， polls 只调这个，读数极低。
async function loadPresence() {
  try {
    const p = await api('/api/admin/presence');
    // 仅当当前没处于“数据不可用”状态时才清提示，避免把首屏错误刚清掉又填回空数据
    if (!$('#tab-overview')?.classList.contains('data-error')) {
      updateOnlineCount(p.onlineCount || 0);
      updateLocatedCount(p.locatedCount || 0, (p.mapNodes || []).length);
      renderMap(p.mapNodes || []);
      loadPdfStats().catch(() => {}); // 下载数 3 分钟同步刷新
    }
  } catch (e) {
    // 轮询失败：若首屏已成功过，说明只是临时抖动，不整块替换成提示，保持原有数据
  }
}

function updateOnlineCount(cnt) {
  const el = $('#onlineCount');
  if (el) el.textContent = Math.max(Number(cnt) || 0, 0);
}

// 地图副标题：显示「在线 N 人 · 其中 M 人已定位到 K 座城市」
function updateLocatedCount(located, cities) {
  const el = $('#mapActiveCount');
  if (!el) return;
  if (!cities) {
    el.textContent = '暂无可定位的在线访客';
  } else {
    el.textContent = `${cities} 座城市 · ${located} 位访客已定位`;
  }
}

/* 核心 KPI 卡片（恢复最初清晰统计维度） */
let pdfStats = { total: '—', today: '—' };
function renderKpis(k) {
  if (!k) return;
  const cards = [
    { k: '总访问量 (PV)', v: k.totalPv, h: `独立访客 ${k.totalUv}` },
    { k: '独立访客 (UV)', v: k.totalUv, h: `${k.returningVisitors == null ? "回访数据待更新" : "回访 " + k.returningVisitors + " 人 · " + k.returnRate + "%"}` },
    { k: '今日访问', v: k.today, h: `今日独立访客 ${k.todayUv}` },
    { k: '近 7 天访问', v: k.weekPv, h: `新增访客 ${k.newVisitors}` },
    { k: '单页平均停留', v: fmtDur(k.avgDwell), h: `累计停留 ${fmtDur(k.totalDwell)}` },
    { k: 'PDF 下载点击', v: pdfStats.total, h: `今日点击 ${pdfStats.today}`, id: 'kpiPdf' },
  ];
  $('#kpis').innerHTML = cards.map((c) =>
    `<div class="kpi"${c.id ? ` id="${c.id}"` : ''}><div class="k">${c.k}</div><div class="v ${c.cls || ''}">${c.v}</div><div class="hint">${c.h}</div></div>`
  ).join('');
}

// PDF 下载统计：独立轻量接口，3 分钟刷新，不占用 1 小时缓存的重聚合
async function loadPdfStats() {
  const p = await api('/api/admin/pdfstats');
  pdfStats = { total: p.total || 0, today: p.today || 0 };
  updatePdfCard(pdfStats);
}
function updatePdfCard(p) {
  const card = $('#kpiPdf');
  if (!card) return;
  const v = card.querySelector('.v');
  const h = card.querySelector('.hint');
  if (v) { v.textContent = String(p.total); v.classList.remove('small'); }
  if (h) h.textContent = '今日点击 ' + p.today;
}

/* 全球学习地图渲染：节点来自真实访客 IP 地理位置（最近 30 分钟活跃） */
function renderMap(nodes) {
  cachedMapNodes = nodes;
  const container = $('#mapBeacons');
  const tooltip = $('#mapTooltip');
  if (!container) return;

  if (!nodes.length) {
    container.innerHTML = '<div class="map-empty">当前没有已定位的在线访客</div>';
    return;
  }

  container.innerHTML = nodes.map((n, i) => `
    <div class="beacon" style="left: ${n.x}%; top: ${n.y}%;" data-idx="${i}">
      <div class="beacon-ripple"></div>
      <div class="beacon-dot"></div>
      <div class="beacon-label">${esc(n.name)}</div>
    </div>
  `).join('');

  $$('.beacon', container).forEach((el) => {
    el.addEventListener('mouseenter', () => {
      const idx = Number(el.dataset.idx);
      const n = cachedMapNodes[idx];
      if (!n) return;
      tooltip.innerHTML = `
        <div class="tt-city">${esc(n.name)}${n.country ? ' · ' + esc(n.country) : ''}</div>
        <div class="tt-info"><b>${n.learners}</b> 位访客正在学习</div>
        ${n.latestLecture ? `<div class="tt-lec">最近研读：${esc(n.latestLecture)}</div>` : ''}
      `;
      tooltip.style.left = `${n.x}%`;
      tooltip.style.top = `${n.y}%`;
      tooltip.style.display = 'block';
    });
    el.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
  });
}

/* 最硬核讲次榜（简洁大方，无花哨标星） */
function renderHardcore(list) {
  const el = $('#hardcoreList');
  if (!el) return;
  if (!list || !list.length) {
    el.innerHTML = '<div class="loading-hint">暂无研读时长积累</div>';
    return;
  }
  const rankClasses = ['rank-1', 'rank-2', 'rank-3', 'rank-other', 'rank-other', 'rank-other'];

  el.innerHTML = list.slice(0, 6).map((item, i) => {
    const lecNum = item.path.replace('/l/', '');
    const title = item.title || `第 ${lecNum} 讲`;
    return `
      <div class="hardcore-item">
        <div class="rank-badge ${rankClasses[i]}">${i + 1}</div>
        <div class="hc-title">
          <a href="${item.path}" target="_blank">${title}</a>
          <small>${item.views} 次浏览 · ${item.uv} 位读者推敲</small>
        </div>
        <div class="hc-dwell-time">平均 ${fmtDur(item.avgDwell || item.dwell)}</div>
      </div>
    `;
  }).join('');
}

/* 近 30 天走势柱状图：柱顶显示当日 PV 数字 */
function renderChart(series) {
  const el = $('#chart');
  if (!series || !series.length) { el.innerHTML = '<div class="empty">暂无数据</div>'; return; }
  const maxPv = Math.max(...series.map((s) => s.pv), 1);
  el.innerHTML = series.map((s) => {
    const h = Math.round((s.pv / maxPv) * 100);
    return `<div class="col" title="${s.d} PV ${s.pv} / UV ${s.uv}">
      <div class="bar-c">
        <i class="seg uv" style="height:${h}%"></i>
        <span class="pv-num">${s.pv}</span>
      </div>
      <div class="lbl">${s.d.slice(5)}</div>
    </div>`;
  }).join('') + `<div class="legend"><i style="background:var(--accent-2)"></i>PV 浏览趋势</div>`;
}

/* 平均停留趋势纵轴刻度：按数据量级取「漂亮」步长——
   几十秒量级时步长自动细到 10s/20s，几千秒时自动放大到分钟级。 */
function niceAxis(maxV, target = 6) {
  if (!(maxV > 0)) return { step: 1, top: 1 };
  const raw = maxV / target;
  const exp = Math.floor(Math.log10(raw));
  const base = Math.pow(10, exp);
  const f = raw / base;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  const step = nice * base;
  const top = Math.ceil(maxV / step) * step;
  return { step, top };
}
function fmtTick(v) {
  const n = Math.round(v);
  if (n <= 0) return '0';
  if (n < 60) return n + '秒';
  const m = Math.round((n / 60) * 10) / 10;
  return m + '分';
}
/* 折线上直接标注的紧凑数值：30 个点要挤得下，尽量短 */
function fmtShort(v) {
  const n = Math.round(Number(v) || 0);
  if (n <= 0) return '';
  if (n < 60) return n + '秒';
  const m = n / 60;
  return (m < 10 ? Math.round(m * 10) / 10 : Math.round(m)) + '分';
}

/* 近 30 天平均停留时长折线图：左侧纵轴刻度（秒/分自适应，几十秒的变化也看得清）
   + 横向网格 + 底部日期刻度；悬停每天显示具体数值。 */
function renderDwellChart(series) {
  const el = $('#dwellChart');
  if (!el) return;
  if (!series || !series.length) { el.innerHTML = '<div class="empty">暂无数据</div>'; return; }
  const data = series.map((s) => ({ d: s.d, v: Number(s.avgD) || 0 }));
  const n = data.length;
  const maxV = Math.max(...data.map((p) => p.v), 0);
  const { step, top } = niceAxis(maxV, 6);
  const tickCount = Math.round(top / step);
  const ticks = [];
  for (let i = 0; i <= tickCount; i++) ticks.push(i * step);

  const W = 100, H = 100;
  const xAt = (i) => (n === 1 ? W / 2 : (i / (n - 1)) * W);
  const yAt = (v) => H - (top ? (v / top) * H : H);
  const pts = data.map((p, i) => ({ x: xAt(i), y: yAt(p.v), ...p }));
  const line = pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
  const area = `0,${H} ${line} ${W},${H}`;

  // 底部日期刻度：每天一个刻度（含首尾），只标「日」避免 30 个日期挤在一排
  const xIdx = [];
  for (let j = 0; j < n; j++) xIdx.push(j);

  const yLabels = ticks.map((v) => {
    const pct = (yAt(v) / H) * 100;
    let st = `top:${pct.toFixed(3)}%;transform:translateY(-50%)`;
    if (pct <= 0.001) st = 'top:0;transform:translateY(0)';
    else if (pct >= 99.999) st = 'top:100%;transform:translateY(-100%)';
    return `<span style="${st}">${fmtTick(v)}</span>`;
  }).join('');

  const gridH = ticks.map((v) =>
    `<line x1="0" y1="${yAt(v).toFixed(2)}" x2="${W}" y2="${yAt(v).toFixed(2)}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`
  ).join('');
  const gridV = xIdx.map((i) =>
    `<line x1="${xAt(i).toFixed(2)}" y1="${H}" x2="${xAt(i).toFixed(2)}" y2="${H - 2.5}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`
  ).join('');

  const xLabels = xIdx.map((i) => {
    const pct = (xAt(i) / W) * 100;
    const st = pct === 0 ? 'left:0;transform:none'
      : pct === 100 ? 'left:100%;transform:translateX(-100%)'
      : `left:${pct.toFixed(2)}%;transform:translateX(-50%)`;
    return `<span style="${st}">${data[i].d.slice(8)}</span>`;
  }).join('');

  // 每个点上方直接标出当日平均停留（不再只靠悬停）；近图顶的点标到下方，避免冒出图顶
  const valLabels = pts.map((p) => {
    const txt = fmtShort(p.v);
    if (!txt) return '';
    const pctX = (p.x / W) * 100;
    const pctY = (p.y / H) * 100;
    const ty = pctY < 14 ? 'translate(-50%, 30%)' : 'translate(-50%, -125%)';
    return `<span class="dwell-val" style="left:${pctX.toFixed(2)}%;top:${pctY.toFixed(2)}%;transform:${ty}">${txt}</span>`;
  }).join('');

  el.innerHTML = `
    <div class="dwell-chart">
      <div class="dwell-y">${yLabels}</div>
      <div class="dwell-plotwrap">
        <div class="dwell-plot">
          <svg class="dwell-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img">
            <defs>
              <linearGradient id="dwellFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.26"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
            </defs>
            ${gridV}
            ${gridH}
            <polygon points="${area}" fill="url(#dwellFill)"/>
            <polyline points="${line}" fill="none" stroke="var(--accent)" stroke-width="1.6"
              vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>
            ${pts.map((p) => `<rect x="${(p.x - W / n / 2).toFixed(2)}" y="0" width="${(W / n).toFixed(2)}" height="${H}" fill="transparent"><title>${p.d} 平均停留 ${fmtDur(p.v)}</title></rect>`).join('')}
          </svg>
          <div class="dwell-vals">${valLabels}</div>
        </div>
        <div class="dwell-x">${xLabels}</div>
      </div>
    </div>`;
}

/* ---------- 3. 保留的管理功能：每讲热度 ---------- */
async function loadLectures() {
  const d = await api('/api/admin/lectures?limit=30');
  const list = (d && d.list) ? d.list : (Array.isArray(d) ? d : []);
  const rows = $('#lectureRows');
  const empty = $('#lectureEmpty');
  if (!list.length) { rows.innerHTML = ''; empty.hidden = false; return; }
  empty.hidden = true;
  const max = Math.max(...list.map((r) => r.views), 1);
  rows.innerHTML = list.map((r, i) => {
    const id = r.path.replace('/l/', '');
    const title = r.title || `第 ${id} 讲`;
    const pct = Math.round((r.views / max) * 100);
    return `<tr>
      <td class="num">${i + 1}</td>
      <td class="mono">${id}</td>
      <td><a href="${r.path}" target="_blank" style="text-decoration:none; color:inherit; font-weight:500;">${title}</a></td>
      <td class="num">${r.views}</td>
      <td class="num">${r.uv}</td>
      <td class="num">${fmtDur(r.avgDwell)}</td>
      <td><div class="bar"><i style="width:${pct}%"></i></div></td>
    </tr>`;
  }).join('');
}

/* ---------- 4. 保留的管理功能：访客明细 (IP + 轨迹) ---------- */
async function loadVisitors() {
  let d;
  try { d = await api('/api/admin/visitors?limit=100'); }
  catch (e) { if (e.message === 'unauthorized' && token()) noteUnauthorized(); return; }
  const rows = $('#visitorRows');
  const empty = $('#visitorEmpty');
  const list = d.list || [];
  if (!list.length) { rows.innerHTML = ''; empty.hidden = false; return; }
  empty.hidden = true;
  rows.innerHTML = list.map((v) => `
    <tr class="clickable" data-vid="${v.vid}">
      <td class="mono">${v.vid.slice(0, 12)}…</td>
      <td class="mono">${v.ip || '—'}</td>
      <td class="num">${fmt(v.first_seen)}</td>
      <td class="num">${fmt(v.last_seen)}</td>
      <td class="num">${Math.max(0, v.visit_count - 1)}</td>
      <td class="num">${v.page_views}</td>
      <td class="num">${fmtDur(v.dwell)}</td>
      <td class="mono">${v.last_path || ''}</td>
    </tr>
    <tr class="det" data-det="${v.vid}" hidden><td colspan="8"><div class="detail" data-load></div></td></tr>
  `).join('');
  $$('#visitorRows tr.clickable').forEach((tr) =>
    tr.addEventListener('click', () => toggleVisitor(tr))
  );
}

async function toggleVisitor(tr) {
  const vid = tr.dataset.vid;
  const det = $(`[data-det="${vid}"]`);
  const box = det.querySelector('[data-load]');
  if (det.hidden) {
    det.hidden = false;
    if (!box.dataset.loaded) {
      const d = await api('/api/admin/visitors?vid=' + encodeURIComponent(vid));
      const pv = d.detail || [];
      box.innerHTML = pv.length
        ? pv.map((p) => `<div class="muted">${fmt(p.ts)} <span class="chip">${p.path}</span> ${p.title || ''} <span class="muted">${p.ip || ''} · 停留 ${fmtDur(p.dwell)}</span></div>`).join('')
        : '<div class="muted">暂无浏览记录</div>';
      box.dataset.loaded = '1';
    }
  } else {
    det.hidden = true;
  }
}

/* ---------- 5. 保留的管理功能：用户反馈意见与操作 ---------- */
let replyTargetId = null;
let fbCache = [];

/** 只刷「待处理」徽标，不渲染表格：登录后 / 刷新页面时就能看到准确数字，无需先点开标签。 */
async function refreshFeedbackBadge() {
  const badge = $('#fbBadge');
  if (!badge) return;
  if (!token()) { badge.textContent = '0'; badge.classList.add('zero'); return; }
  try {
    const d = await api('/api/admin/feedback?status=all');
    const n = (d.list || []).filter((f) => f.status === 'new').length;
    badge.textContent = String(n);
    badge.classList.toggle('zero', n === 0);
  } catch (e) {
    if (e.message === 'unauthorized' && token()) noteUnauthorized();
  }
}

async function loadFeedback() {
  let d;
  try { d = await api('/api/admin/feedback?status=' + fbFilter); }
  catch (e) { if (e.message === 'unauthorized' && token()) noteUnauthorized(); return; }
  const list = d.list || [];
  fbCache = list;
  const rows = $('#feedbackRows');
  const empty = $('#feedbackEmpty');
  const count = $('#fbCount');
  const badge = $('#fbBadge');
  const newCount = list.filter((f) => f.status === 'new').length;
  if (fbFilter === 'all') {
    badge.textContent = newCount;
    badge.classList.toggle('zero', newCount === 0);
  }
  count.textContent = `${list.length} 条`;
  if (!list.length) { rows.innerHTML = ''; empty.hidden = false; return; }
  empty.hidden = true;
  rows.innerHTML = list.map((f) => {
    const reply = (f.reply || '').trim();
    return `
    <tr>
      <td class="num" style="white-space:nowrap">${fmt(f.ts)}</td>
      <td><span class="chip k">${kindCn(f.kind)}</span></td>
      <td class="fb-content">
        <div class="fb-msg">${esc(f.content)}</div>
        ${reply
          ? `<div class="fb-reply"><span class="fb-reply-tag">回复 · ${fmt(f.reply_at)}</span>${esc(reply)}</div>`
          : `<div class="fb-noreply">未回复</div>`}
      </td>
      <td class="mono">${f.page || ''}</td>
      <td class="mono">${f.contact || ''}</td>
      <td><span class="chip ${f.status}">${statusCn(f.status)}</span></td>
      <td style="white-space:nowrap">
        <button class="mini" data-reply="${f.id}">${reply ? '改回复' : '回复'}</button>
        ${f.status !== 'done' ? `<button class="mini ghost" data-act="done" data-id="${f.id}">处理</button>` : ''}
        ${f.status !== 'ignored' ? `<button class="mini ghost" data-act="ignored" data-id="${f.id}">忽略</button>` : ''}
        ${f.status !== 'new' ? `<button class="mini ghost" data-act="new" data-id="${f.id}">重置</button>` : ''}
        <button class="mini danger" data-del="${f.id}">删除</button>
      </td>
    </tr>
  `;
  }).join('');
  $$('#feedbackRows [data-act]').forEach((b) =>
    b.addEventListener('click', () => setFb(b.dataset.act, b.dataset.id))
  );
  $$('#feedbackRows [data-reply]').forEach((b) =>
    b.addEventListener('click', () => openReply(Number(b.dataset.reply)))
  );
  $$('#feedbackRows [data-del]').forEach((b) =>
    b.addEventListener('click', () => delFeedback(b.dataset.del))
  );
}

async function delFeedback(id) {
  if (!confirm('确定删除这条反馈吗？删除后不可恢复，公开留言板上也会消失。')) return;
  try {
    await api('/api/admin/feedback/' + id, { method: 'DELETE' });
    await loadFeedback();
    refreshFeedbackBadge();
    if (fbFilter === 'all' && currentTab === 'overview') loadOverview();
  } catch (e) {
    if (e.message === 'unauthorized' && token()) noteUnauthorized();
    else alert('删除失败：' + (e.message || '请重试'));
  }
}

// 打开回复面板
function openReply(id) {
  const item = fbCache.find((f) => f.id === id);
  replyTargetId = id;
  const panel = $('#replyPanel');
  if (!panel) return;
  $('#replyQuote').textContent = item ? item.content : '';
  $('#replyText').value = item ? (item.reply || '') : '';
  $('#replyStatus').textContent = '';
  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  $('#replyText').focus();
}

async function saveReply() {
  if (!replyTargetId) return;
  const reply = $('#replyText').value;
  const st = $('#replyStatus');
  const btn = $('#replySave');
  btn.disabled = true;
  st.textContent = '保存中…'; st.className = 'reply-status';
  try {
    const headers = { 'Content-Type': 'application/json' };
    const t = token();
    if (t) headers.Authorization = 'Bearer ' + t;
    const res = await fetch('/api/admin/feedback/' + replyTargetId + '/reply', {
      method: 'POST',
      headers,
      body: JSON.stringify({ reply }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || data.error || ('HTTP ' + res.status));
    st.textContent = '✅ 已保存'; st.className = 'reply-status ok';
    await loadFeedback();
    setTimeout(() => { const p = $('#replyPanel'); if (p) p.hidden = true; }, 700);
  } catch (e) {
    st.textContent = e.message || '保存失败';
    st.className = 'reply-status err';
    if (e.message === 'unauthorized') { closeAdmin(true); }
  } finally {
    btn.disabled = false;
  }
}

async function setFb(status, id) {
  await api('/api/admin/feedback/' + id, { method: 'POST', body: { status } });
  loadFeedback();
  refreshFeedbackBadge();
  if (fbFilter === 'all' && currentTab === 'overview') loadOverview();
}

$$('[data-fstatus]').forEach((b) =>
  b.addEventListener('click', () => { fbFilter = b.dataset.fstatus; loadFeedback(); })
);

// 回复面板按钮
const replySaveBtn = $('#replySave');
if (replySaveBtn) replySaveBtn.addEventListener('click', saveReply);
const replyCloseBtn = $('#replyClose');
if (replyCloseBtn) replyCloseBtn.addEventListener('click', () => { const p = $('#replyPanel'); if (p) p.hidden = true; });

/* ---------- 格式化工具 ---------- */
function fmt(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getMonth() + 1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function fmtTimeAgo(iso) {
  if (!iso) return '刚刚';
  const diffSec = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (diffSec < 60) return '刚刚';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} 分钟前`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} 小时前`;
  return `${Math.floor(diffSec / 86400)} 天前`;
}
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function fmtDur(s) {
  let n = Math.round(Number(s) || 0);
  if (n <= 0) return '0 秒';
  if (n < 60) return n + ' 秒';
  const m = Math.floor(n / 60); const r = n % 60;
  if (m < 60) return r ? `${m} 分 ${r} 秒` : `${m} 分`;
  const h = Math.floor(m / 60); const mr = m % 60;
  return mr ? `${h} 小时 ${mr} 分` : `${h} 小时`;
}
function kindCn(k) { return ({ bug: '问题', suggest: '建议', praise: '表扬', other: '其他' })[k] || (k || '未分类'); }
function statusCn(s) { return ({ new: '待处理', done: '已处理', ignored: '已忽略' })[s] || s; }

/* ---------- 初始化 ---------- */
$$('.tab').forEach((t) => t.addEventListener('click', () => setActiveTab(t.dataset.tab)));

// 「重新加载」按钮：重试完整统计
const retryBtn = $('#fallbackRetry');
if (retryBtn) {
  retryBtn.addEventListener('click', async () => {
    retryBtn.disabled = true;
    retryBtn.textContent = '正在重试…';
    try {
      await loadOverview();
    } catch {
      /* 失败时已由 loadOverview 显示提示 */
    } finally {
      retryBtn.disabled = false;
      retryBtn.textContent = '重新加载';
    }
  });
}

// 刷新策略（为控制 Cloudflare D1 的 rows_read 用量）：
//  - 完整 stats（含大量全表聚合）只在首屏加载一次，绝不轮询；服务端另有 1 小时持久缓存；
//  - 定时只拉轻量的 presence（在线人数 + 城市分布，走索引），每 3 分钟一次；
//  - 页面从后台切回时也只拉 presence。
// 在线人数属于分钟级指标，3 分钟粒度足够；60 秒轮询会让 visitors 全表扫描翻 3 倍。
const REFRESH_MS = 180000;
let overviewTimer = null;
function startPolling() {
  if (overviewTimer) return;
  let tick = 0;
  overviewTimer = setInterval(() => {
    if (currentTab === 'overview' && !document.hidden) {
      loadPresence().catch(() => {});
    }
    // 已登录时大约每 6 分钟同步一次待处理数（不必等点开标签）
    if (token() && !document.hidden && ++tick % 2 === 0) refreshFeedbackBadge();
  }, REFRESH_MS);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && currentTab === 'overview') loadPresence().catch(() => {});
  if (!document.hidden && token()) refreshFeedbackBadge();
});

/* ---------- 管理员登录 / 退出（右下角淡入口，登录后放出两个专属标签） ---------- */
function openAdminModal() {
  const m = $('#adminModal'); if (!m) return;
  m.hidden = false;
  const st = $('#adminStatus'); if (st) { st.textContent = ''; st.className = 'admin-status'; }
  const inp = $('#adminPassword'); if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 0); }
}
function noteUnauthorized() { setToken(''); applyAdminState(false); }
async function doLogin(pw) {
  const st = $('#adminStatus');
  try {
    const d = await api('/api/admin/login', { method: 'POST', body: { password: pw } });
    setToken(d.token || '');
    applyAdminState(true);
    refreshFeedbackBadge();
    const m = $('#adminModal'); if (m) m.hidden = true;
    return true;
  } catch {
    if (st) { st.textContent = '密码错误，请重新输入'; st.className = 'admin-status err'; }
    return false;
  }
}
async function logout() {
  try { await api('/api/admin/logout', { method: 'POST' }); } catch {}
  setToken('');
  applyAdminState(false);
  setActiveTab('overview');
}
const adminBtn = $('#adminLoginBtn');
if (adminBtn) adminBtn.addEventListener('click', () => {
  if (token()) logout();
  else openAdminModal();
});
const adminForm = $('#adminForm');
if (adminForm) adminForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const inp = $('#adminPassword');
  if (inp) await doLogin(inp.value);
});
const adminCancel = $('#adminCancel');
if (adminCancel) adminCancel.addEventListener('click', () => { const m = $('#adminModal'); if (m) m.hidden = true; });
const adminModal = $('#adminModal');
if (adminModal) adminModal.addEventListener('mousedown', (e) => { if (e.target === adminModal) adminModal.hidden = true; });

(async function init() {
  // 恢复会话：有 token 就校验一次；无效则回到游客态
  if (token()) {
    try { await api('/api/admin/me'); applyAdminState(true); refreshFeedbackBadge(); }
    catch { noteUnauthorized(); }
  } else {
    applyAdminState(false);
  }
  await loadOverview().catch(() => {}); // 首屏完整加载一次
  startPolling();
})();

/* ============================================================
   实时多人光标：让所有在线的人互相看到对方的鼠标。
   - 线上：连 /api/live（WebSocket）→ Durable Object 房间，跨 isolate 广播
   - 本地 npm run dev（Node server.js）：WebSocket 失败时回退到 SSE
     （EventSource /api/live/stream + POST /api/live/cursor），保持预览可用
   坐标统一用窗口比例 0~1，渲染时换算成 px。
   ============================================================ */
(function initLive() {
  if (window.__liveInit) return;
  window.__liveInit = true;

  const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#f43f5e', '#6366f1'];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const safeColor = (c) => /^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : '#3b82f6';

  // 每个标签页一个独立身份（sessionStorage），同机两个标签页 = 两个“工程师”
  let myId = '';
  try { myId = sessionStorage.getItem('ai_live_id') || ''; } catch {}
  if (!myId) {
    myId = 'u' + Math.random().toString(36).slice(2, 8);
    try { sessionStorage.setItem('ai_live_id', myId); } catch {}
  }
  let myName = '工程师 #' + myId.slice(-4);
  let myColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];

  const layer = document.createElement('div');
  layer.className = 'cursor-layer';
  document.body.appendChild(layer);
  const cursors = new Map(); // id -> element

  let mode = null;   // 'ws' | 'sse'
  let ws = null;
  let es = null;
  let lastSend = 0;

  function ensureCursor(id, name, color) {
    let el = cursors.get(id);
    if (el) return el;
    const c = safeColor(color);
    el = document.createElement('div');
    el.className = 'remote-cursor';
    el.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M5 3l14 8-6 1.5L10 20 5 3z" fill="' + c + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>' +
      '</svg><span class="cursor-badge" style="background:' + c + '">' + esc(name || '读者') + '</span>';
    el.style.transform = 'translate(-120px,-120px)';
    layer.appendChild(el);
    cursors.set(id, el);
    return el;
  }

  function onLiveMessage(msg) {
    if (!msg || !msg.type) return;
    if (msg.type === 'init') {
      if (msg.myId) myId = msg.myId;
      if (msg.myName) myName = msg.myName;
      if (msg.myColor) myColor = msg.myColor;
      myColor = safeColor(myColor);
      updateOnlineCount(msg.onlineCount || 0);
    } else if (msg.type === 'user_join') {
      updateOnlineCount(msg.onlineCount || 0);
      if (msg.id && msg.id !== myId) ensureCursor(msg.id, msg.name, msg.color);
    } else if (msg.type === 'cursor') {
      if (!msg.id || msg.id === myId) return;
      const el = ensureCursor(msg.id, msg.name, msg.color);
      el.style.transform = 'translate(' + (msg.x * innerWidth).toFixed(1) + 'px,' + (msg.y * innerHeight).toFixed(1) + 'px)';
    } else if (msg.type === 'user_leave') {
      updateOnlineCount(msg.onlineCount || 0);
      const el = cursors.get(msg.id);
      if (el) { el.remove(); cursors.delete(msg.id); }
    }
  }

  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    let opened = false;
    try {
      ws = new WebSocket(proto + '//' + location.host + '/api/live');
    } catch (e) { startSSE(); return; }
    ws.onopen = () => {
      opened = true; mode = 'ws';
      ws.send(JSON.stringify({ type: 'register', id: myId, name: myName, color: myColor }));
    };
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } onLiveMessage(m); };
    ws.onerror = () => { if (!opened) startSSE(); try { ws.close(); } catch {} };
    ws.onclose = () => { if (opened) { mode = null; setTimeout(connectWS, 4000); } };
  }

  function startSSE() {
    if (mode === 'sse' || es) return;
    mode = 'sse';
    try {
      es = new EventSource('/api/live/stream?id=' + encodeURIComponent(myId) +
        '&name=' + encodeURIComponent(myName) + '&color=' + encodeURIComponent(myColor));
      ['init', 'user_join', 'user_leave', 'cursor'].forEach((ev) => {
        es.addEventListener(ev, (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } onLiveMessage(Object.assign({ type: ev }, m)); });
      });
    } catch {}
  }

  function sendCursor(x, y) {
    if (mode === 'ws' && ws && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'cursor', x, y }));
    } else if (mode === 'sse' && myId) {
      // 本地 Node 服务：一次一个 fetch，节流到 ~20 次/秒
      fetch('/api/live/cursor', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: myId, x, y, name: myName, color: myColor }),
      }).catch(() => {});
    }
  }

  connectWS();

  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSend < 50) return;
    lastSend = now;
    sendCursor(e.clientX / Math.max(1, innerWidth), e.clientY / Math.max(1, innerHeight));
  }, { passive: true });
})();
