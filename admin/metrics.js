// pageviews.ts 是 UTC ISO 字符串。按北京时间划日，过滤仍用原始时间戳。
const DAY = 86400000;
const OFFSET = 8 * 3600000;
export function windows(now = Date.now()) {
  const midnight = Math.floor((now + OFFSET) / DAY) * DAY - OFFSET;
  const start = n => new Date(midnight - n * DAY).toISOString();
  return { today: start(0), week: start(6), month: start(29), midnight };
}

// 一次扫描计算全站及近期浏览量和独立访客数。
export const overviewSql = `
  SELECT COUNT(*) AS totalPv, COUNT(DISTINCT vid) AS totalUv,
    COUNT(CASE WHEN ts >= ?1 THEN 1 END) AS today,
    COUNT(DISTINCT CASE WHEN ts >= ?1 THEN vid END) AS todayUv,
    COUNT(CASE WHEN ts >= ?2 THEN 1 END) AS weekPv,
    COUNT(DISTINCT CASE WHEN ts >= ?2 THEN vid END) AS weekUv,
    COALESCE(SUM(MIN(dwell,5400)),0) AS totalDwell
  FROM pageviews`;

export const visitorSql = `SELECT COUNT(*) AS totalVisitors,
  COUNT(CASE WHEN visit_count > 1 THEN 1 END) AS returningVisitors,
  COUNT(CASE WHEN first_seen >= ? THEN 1 END) AS newVisitors FROM visitors`;

export const trendSql = `SELECT date(ts,'+8 hours') AS d, COUNT(*) AS pv,
  COUNT(DISTINCT vid) AS uv, SUM(MIN(dwell,5400)) AS dw,
  ROUND(AVG(MIN(dwell,5400)),1) AS avgD FROM pageviews WHERE ts >= ? GROUP BY d ORDER BY d`;

export function summarize(w, pages, visitors, trend, newFeedback) {
  const { totalVisitors, returningVisitors } = visitors;
  const rows = new Map(trend.map(row => [row.d, row]));
  const series = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(w.midnight + OFFSET - (29 - i) * DAY).toISOString().slice(0,10);
    return rows.get(d) ?? { d, pv: 0, uv: 0, dw: 0, avgD: 0 };
  });
  return { series, kpi: {
    ...pages, ...visitors, newFeedback,
    avgDwell: pages.totalPv ? pages.totalDwell / pages.totalPv : 0,
    returnRate: totalVisitors ? Math.round(returningVisitors * 1000 / totalVisitors) / 10 : 0,
  }};
}
