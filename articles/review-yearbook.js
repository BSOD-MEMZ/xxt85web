/* 把 review-data.js 里烘好的 GitHub 公开贡献日历画出来，并给每一天加上可查看的提示。 */
(() => {
  'use strict';

  function mount() {
    const data = window.REVIEW_GITHUB;
    const calendar = document.getElementById('github-calendar');
    const monthsHost = document.getElementById('github-months');
    const weekdaysHost = document.getElementById('github-weekdays');
    const weeksHost = document.getElementById('github-weeks');
    const status = document.getElementById('github-status');
    const tooltip = document.getElementById('github-tooltip');
    if (!data || !Array.isArray(data.days) || !data.days.length || !calendar || !monthsHost || !weekdaysHost || !weeksHost || !tooltip) return;

    const card = calendar.closest('.dev-chart');
    const scroller = calendar.querySelector('.dev-calendar-scroll');
    const canvas = calendar.querySelector('.dev-calendar-canvas');
    if (!card || !scroller || !canvas) return;

    const DAY = 86400000;
    const year = data.year;
    const start = new Date(Date.UTC(year, 0, 1));
    const daysInYear = Math.round((Date.UTC(year + 1, 0, 1) - start.getTime()) / DAY);
    const leading = start.getUTCDay();
    const weeks = Math.ceil((leading + daysInYear) / 7);
    const available = Math.min(data.days.length, daysInYear);
    const lastIndex = available - 1;

    const dayAt = index => new Date(start.getTime() + index * DAY);
    const iso = date => date.toISOString().slice(0, 10);
    const formatNumber = value => Number(value).toLocaleString('en-US');

    let total = 0;
    let active = 0;
    let streak = 0;
    let longest = 0;
    let busiest = { count: -1, index: 0 };

    for (let i = 0; i < available; i += 1) {
      const count = Number(data.days[i] && data.days[i][0]) || 0;
      total += count;
      if (count > 0) {
        active += 1;
        streak += 1;
        if (streak > longest) longest = streak;
      } else {
        streak = 0;
      }
      if (count > busiest.count) busiest = { count, index: i };
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    const shortDate = date => String(date.getUTCMonth() + 1).padStart(2, '0') + '.' + String(date.getUTCDate()).padStart(2, '0');
    const throughDate = dayAt(lastIndex);
    const throughLabel = (throughDate.getUTCMonth() + 1) + ' 月 ' + throughDate.getUTCDate() + ' 日';

    setText('github-total', formatNumber(total));
    setText('github-active', active + ' 天');
    setText('github-streak', longest + ' 天');
    setText('github-best', shortDate(dayAt(busiest.index)) + ' · ' + formatNumber(busiest.count) + ' 次');
    calendar.setAttribute('aria-label', year + ' 年 GitHub 贡献日历，截至 ' + throughLabel + '，共 ' + formatNumber(total) + ' 次贡献，' + active + ' 天有记录，最长连续 ' + longest + ' 天。');

    // Month labels are positioned by the week in which each month starts.
    canvas.style.setProperty('--weeks', String(weeks));
    const monthFragment = document.createDocumentFragment();
    for (let month = 0; month < 12; month += 1) {
      const first = new Date(Date.UTC(year, month, 1));
      const offset = Math.round((first.getTime() - start.getTime()) / DAY);
      const column = Math.floor((leading + offset) / 7);
      const next = month === 11 ? new Date(Date.UTC(year + 1, 0, 1)) : new Date(Date.UTC(year, month + 1, 1));
      const nextOffset = Math.round((next.getTime() - start.getTime()) / DAY);
      const nextColumn = Math.floor((leading + nextOffset) / 7);
      const span = Math.max(1, month === 11 ? weeks - column : nextColumn - column);
      const label = document.createElement('span');
      label.className = 'dev-month';
      label.style.gridColumn = (column + 1) + ' / span ' + span;
      label.textContent = (month + 1) + '月';
      monthFragment.append(label);
    }
    monthsHost.replaceChildren(monthFragment);

    const weekdayFragment = document.createDocumentFragment();
    ['', 'Mon', '', 'Wed', '', 'Fri', ''].forEach(text => {
      const label = document.createElement('span');
      label.textContent = text;
      weekdayFragment.append(label);
    });
    weekdaysHost.replaceChildren(weekdayFragment);

    const cellFragment = document.createDocumentFragment();
    const cellsByIndex = new Map();
    for (let slot = 0; slot < weeks * 7; slot += 1) {
      const index = slot - leading;
      const cell = document.createElement('span');
      cell.className = 'dev-cell';
      if (index < 0 || index >= daysInYear) {
        cell.classList.add('is-blank');
      } else {
        const date = dayAt(index);
        cell.dataset.date = iso(date);
        if (index < available) {
          const entry = data.days[index];
          cell.dataset.index = String(index);
          cell.dataset.count = String(Number(entry && entry[0]) || 0);
          cell.dataset.level = String(Number(entry && entry[1]) || 0);
          cellsByIndex.set(index, cell);
        } else {
          cell.classList.add('is-future');
        }
      }
      cellFragment.append(cell);
    }
    weeksHost.replaceChildren(cellFragment);

    let activeIndex = lastIndex;
    let activeCell = null;

    const dateParts = cell => cell.dataset.date.split('-').map(Number);
    const tooltipText = cell => {
      const [, month, day] = dateParts(cell);
      if (cell.dataset.count === undefined) return month + ' 月 ' + day + ' 日 · 还没到';
      const count = Number(cell.dataset.count);
      return month + ' 月 ' + day + ' 日 · ' + (count === 0 ? '没有贡献' : count + ' 次贡献');
    };
    const announcement = cell => {
      const [y, month, day] = dateParts(cell);
      const count = Number(cell.dataset.count);
      return y + ' 年 ' + month + ' 月 ' + day + ' 日，' + (count === 0 ? '没有贡献。' : count + ' 次贡献。');
    };

    function hideTooltip() {
      tooltip.hidden = true;
      tooltip.classList.remove('is-below');
    }

    function placeTooltip(cell) {
      tooltip.textContent = tooltipText(cell);
      tooltip.hidden = false;
      const cardRect = card.getBoundingClientRect();
      const cellRect = cell.getBoundingClientRect();
      const width = tooltip.offsetWidth;
      const height = tooltip.offsetHeight;
      const half = width / 2;
      let x = cellRect.left + cellRect.width / 2 - cardRect.left;
      x = Math.max(half + 12, Math.min(x, cardRect.width - half - 12));
      const above = cellRect.top - cardRect.top - 10;
      const below = above - height < 8;
      tooltip.classList.toggle('is-below', below);
      tooltip.style.left = x + 'px';
      tooltip.style.top = (below ? cellRect.bottom - cardRect.top + 10 : above) + 'px';
    }

    function showCell(cell, announce) {
      if (!cell || cell.classList.contains('is-blank')) {
        hideTooltip();
        return;
      }
      placeTooltip(cell);
      if (announce && status) status.textContent = cell.dataset.count === undefined ? '这一天还没到。' : announcement(cell);
    }

    function keepInView(cell) {
      const view = scroller.getBoundingClientRect();
      const rect = cell.getBoundingClientRect();
      if (rect.left < view.left + 8) scroller.scrollLeft -= view.left + 8 - rect.left;
      else if (rect.right > view.right - 8) scroller.scrollLeft += rect.right - (view.right - 8);
    }

    function setActive(index) {
      const clamped = Math.max(0, Math.min(lastIndex, index));
      if (activeCell) activeCell.classList.remove('is-active');
      activeIndex = clamped;
      activeCell = cellsByIndex.get(clamped) || null;
      if (activeCell) activeCell.classList.add('is-active');
    }

    function visit(index, announce) {
      setActive(index);
      if (!activeCell) return;
      keepInView(activeCell);
      showCell(activeCell, announce);
    }

    calendar.addEventListener('pointerover', event => {
      const cell = event.target.closest('.dev-cell');
      if (!cell || !weeksHost.contains(cell)) return;
      showCell(cell, false);
    });

    calendar.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') hideTooltip();
    });

    calendar.addEventListener('click', event => {
      const cell = event.target.closest('.dev-cell');
      if (!cell || !weeksHost.contains(cell)) {
        hideTooltip();
        return;
      }
      if (cell.dataset.index !== undefined) {
        setActive(Number(cell.dataset.index));
        calendar.focus({ preventScroll: true });
      }
      showCell(cell, false);
    });

    calendar.addEventListener('focus', () => {
      setActive(activeIndex);
      if (!activeCell) return;
      keepInView(activeCell);
      showCell(activeCell, true);
    });

    calendar.addEventListener('blur', () => {
      hideTooltip();
      if (activeCell) activeCell.classList.remove('is-active');
    });

    calendar.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      let next = null;
      if (event.key === 'ArrowLeft') next = activeIndex - 1;
      else if (event.key === 'ArrowRight') next = activeIndex + 1;
      else if (event.key === 'ArrowUp') next = activeIndex - 7;
      else if (event.key === 'ArrowDown') next = activeIndex + 7;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = lastIndex;
      if (next === null) return;
      event.preventDefault();
      visit(next, true);
    });

    document.addEventListener('pointerdown', event => {
      if (tooltip.hidden) return;
      if (!calendar.contains(event.target) && !tooltip.contains(event.target)) hideTooltip();
    }, { passive: true });

    // Touch drags and wheel-scrolls move the cells underneath the tooltip.
    scroller.addEventListener('touchmove', hideTooltip, { passive: true });
    scroller.addEventListener('wheel', event => {
      if (event.deltaX || event.shiftKey) hideTooltip();
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (document.activeElement !== calendar) hideTooltip();
    }, { passive: true });
    window.addEventListener('resize', hideTooltip);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
