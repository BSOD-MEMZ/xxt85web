/* 正片里的 GitHub 热力图。数据仍来自 review-data.js，和页面里那张同源。 */
(() => {
  'use strict';

  const data = window.REVIEW_GITHUB;
  const host = document.getElementById('film-data-heatmap');
  if (!data || !Array.isArray(data.days) || !data.days.length || !host) return;

  const NS = 'http://www.w3.org/2000/svg';
  const DAY = 86400000;
  const CELL = 10;
  const GAP = 3;
  const STEP = CELL + GAP;
  const LABEL = 22;
  const TOP = 20;
  const COLORS = ['#1c455b', '#2f7389', '#4eb6bf', '#8ee8e2', '#e5fffb'];
  const year = data.year;
  const start = Date.UTC(year, 0, 1);
  const daysInYear = Math.round((Date.UTC(year + 1, 0, 1) - start) / DAY);
  const leading = new Date(start).getUTCDay();
  const weeks = Math.ceil((leading + daysInYear) / 7);
  const available = Math.min(data.days.length, daysInYear);
  const formatNumber = value => Number(value).toLocaleString('en-US');
  const dayDate = index => new Date(start + index * DAY);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  let total = 0;
  let active = 0;
  let run = 0;
  let longest = 0;
  let busiest = { count: -1, index: 0 };
  for (let i = 0; i < available; i += 1) {
    const count = Number(data.days[i] && data.days[i][0]) || 0;
    total += count;
    if (count > 0) {
      active += 1;
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
    if (count > busiest.count) busiest = { count, index: i };
  }

  const gridWidth = weeks * STEP - GAP;
  const width = LABEL + gridWidth;
  const height = TOP + 7 * STEP - GAP + 2;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  svg.setAttribute('role', 'img');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('aria-label', year + ' 年 GitHub 贡献热力图，共 ' + formatNumber(total) + ' 次贡献，' + active + ' 天有记录，最长连续 ' + longest + ' 天。');
  host.replaceChildren(svg);

  function text(x, y, value, size, fill) {
    const node = document.createElementNS(NS, 'text');
    node.setAttribute('x', x);
    node.setAttribute('y', y);
    node.setAttribute('fill', fill);
    node.setAttribute('font-size', size);
    node.setAttribute('font-family', 'Consolas, monospace');
    node.textContent = value;
    svg.append(node);
    return node;
  }

  for (let month = 0; month < 12; month += 1) {
    const first = new Date(Date.UTC(year, month, 1));
    const offset = Math.round((first - start) / DAY);
    const column = Math.floor((leading + offset) / 7);
    text(LABEL + column * STEP, 9, (month + 1) + '月', 8, '#8fbdcd');
  }
  [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']].forEach(([day, label]) => {
    text(0, TOP + day * STEP + 8, label, 7.5, '#78aebe');
  });

  const reveal = [];
  const dayLabel = (month, day) => month + ' 月 ' + day + ' 日';
  for (let week = 0; week < weeks; week += 1) {
    for (let day = 0; day < 7; day += 1) {
      const index = week * 7 + day - leading;
      if (index < 0 || index >= daysInYear) continue;
      const date = dayDate(index);
      const month = date.getUTCMonth() + 1;
      const dayOfMonth = date.getUTCDate();
      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', LABEL + week * STEP);
      rect.setAttribute('y', TOP + day * STEP);
      rect.setAttribute('width', CELL);
      rect.setAttribute('height', CELL);
      rect.setAttribute('rx', 2);
      const title = document.createElementNS(NS, 'title');
      let count = 0;
      if (index < available) {
        count = Number(data.days[index] && data.days[index][0]) || 0;
        const level = Math.max(0, Math.min(4, Number(data.days[index] && data.days[index][1]) || 0));
        rect.setAttribute('fill', COLORS[level]);
        title.textContent = dayLabel(month, dayOfMonth) + ' · ' + (count ? count + ' 次贡献' : '没有贡献');
      } else {
        rect.setAttribute('fill', 'none');
        rect.setAttribute('stroke', '#ffffff30');
        rect.setAttribute('stroke-width', 1);
        title.textContent = dayLabel(month, dayOfMonth) + ' · 还没到';
      }
      rect.append(title);
      svg.append(rect);
      reveal.push({ node: rect, count });
    }
  }

  const prefix = [0];
  reveal.forEach(cell => prefix.push(prefix[prefix.length - 1] + cell.count));

  const totalNode = document.getElementById('film-data-total');
  const metaNode = document.getElementById('film-data-meta');
  if (metaNode) {
    const busy = dayDate(busiest.index);
    const shortDate = String(busy.getUTCMonth() + 1).padStart(2, '0') + '.' + String(busy.getUTCDate()).padStart(2, '0');
    metaNode.textContent = active + ' 天有记录 · 最长连续 ' + longest + ' 天 · ' + shortDate + ' 最忙（' + formatNumber(busiest.count) + ' 次）';
  }

  const REVEAL_START = 0.35;
  const REVEAL_DURATION = 5.6;
  let shown = 0;
  let lastCount = -1;

  function showCells(count) {
    if (count === shown) return;
    if (count < shown) {
      for (let i = count; i < shown; i += 1) reveal[i].node.classList.remove('is-on');
    } else {
      for (let i = shown; i < count; i += 1) reveal[i].node.classList.add('is-on');
    }
    shown = count;
  }

  function setCount(value) {
    if (value === lastCount) return;
    lastCount = value;
    if (totalNode) totalNode.textContent = formatNumber(value);
  }

  function reset() {
    showCells(0);
    setCount(0);
  }

  function update(elapsed) {
    if (reduce.matches) {
      showCells(reveal.length);
      setCount(total);
      return;
    }
    if (elapsed <= REVEAL_START) return reset();
    if (elapsed >= REVEAL_START + REVEAL_DURATION) {
      showCells(reveal.length);
      setCount(total);
      return;
    }
    const visible = Math.floor(((elapsed - REVEAL_START) / REVEAL_DURATION) * reveal.length);
    showCells(Math.min(reveal.length, Math.max(0, visible)));
    setCount(prefix[shown]);
  }

  reset();
  window.REVIEW_FILM_DATA = { update, reset };
})();
