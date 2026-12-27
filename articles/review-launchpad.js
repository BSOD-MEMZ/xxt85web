/* Launchpad 的搜索：按名称和项目关键词过滤，Esc 清空。 */
(() => {
  'use strict';
  const input = document.getElementById('lp-search');
  const list = document.getElementById('lp-apps');
  const empty = document.getElementById('lp-empty');
  const status = document.getElementById('lp-status');
  if (!input || !list) return;

  const apps = Array.from(list.querySelectorAll('.lp-app')).filter(app => !app.hasAttribute('data-fixed'));
  const keys = apps.map(app => {
    const name = app.querySelector('.lp-name');
    return fold((app.dataset.search || '') + ' ' + (name ? name.textContent : ''));
  });

  function fold(value) {
    return String(value || '').toLowerCase().normalize('NFKC').replace(/\s+/g, '');
  }

  function apply() {
    const query = fold(input.value);
    let visible = 0;
    apps.forEach((app, index) => {
      const match = !query || keys[index].includes(query);
      app.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.hidden = !query || visible > 0;
    if (status) status.textContent = query ? (visible ? '找到 ' + visible + ' 个应用' : '没有找到应用') : '';
  }

  input.addEventListener('input', apply);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      input.value = '';
      apply();
    }
  });
  apply();
})();
