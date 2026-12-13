// CppSekai 站点 —— 下载入口总开关（2026-12-13 止损措施）
//
//   CPSEKAI_DOWNLOADS_LOCKED = true   → 页面上所有下载按钮置灰禁用
//   CPSEKAI_DOWNLOADS_LOCKED = false  → 全部恢复原样（改这一行就行，别的都不用动）
//
// 由 index.html / download.html 末尾的 <script src="download-lock.js"></script> 引入。
// 想彻底拆掉这套机制：把开关改成 false，或删掉两个 HTML 里的那行 <script>。
// 本脚本只往页面里加 class / 监听器，不改 HTML 结构，关掉后无残留。

var CPSEKAI_DOWNLOADS_LOCKED = false;

(function () {
    'use strict';
    if (!CPSEKAI_DOWNLOADS_LOCKED) return;

    // ---- 置灰样式：随脚本注入，不动 css 文件 --------------------------------
    var css = document.createElement('style');
    css.textContent =
        '.cpsekai-dl-locked{filter:grayscale(1);opacity:.45;cursor:not-allowed;pointer-events:none;}';
    document.head.appendChild(css);

    // ---- 下载入口选择器 ------------------------------------------------------
    //   a[href="download.html"]                 站内下载页入口（首页 hero / 下载横幅 / 页脚）
    //   a[href*="BSOD-MEMZ/CppSekai/releases"]  GitHub Releases（全部发行版 / 全部历史版本）
    //   #dlPrimary                              「下载便携版」主按钮
    //   #dlCopy                                 复制直链
    //   #mirrorList a.mirror                    镜像中转线路（download.js 异步生成，见下方 observer）
    var SELECTORS = [
        'a[href="download.html"]',
        'a[href*="BSOD-MEMZ/CppSekai/releases"]',
        '#dlPrimary',
        '#dlCopy',
        '#mirrorList a.mirror'
    ];

    function lock(el) {
        if (!el || el.classList.contains('cpsekai-dl-locked')) return;
        el.classList.add('cpsekai-dl-locked');
        el.setAttribute('aria-disabled', 'true');
        if (el.tagName === 'BUTTON') {
            el.disabled = true;
        } else {
            el.setAttribute('tabindex', '-1');
        }
    }

    function lockWithin(root) {
        for (var i = 0; i < SELECTORS.length; i++) {
            var els = root.querySelectorAll(SELECTORS[i]);
            for (var j = 0; j < els.length; j++) lock(els[j]);
        }
    }

    lockWithin(document);

    // download.js 要等 GitHub 发行版信息回来才渲染镜像链接（异步），
    // 盯着 #mirrorList，新插入的节点补锁。
    var mirrorList = document.getElementById('mirrorList');
    if (mirrorList && window.MutationObserver) {
        new MutationObserver(function (muts) {
            for (var i = 0; i < muts.length; i++) {
                var added = muts[i].addedNodes;
                for (var j = 0; j < added.length; j++) {
                    if (added[j].nodeType === 1) lockWithin(added[j]);
                }
            }
        }).observe(mirrorList, { childList: true, subtree: true });
    }

    // ---- 兜底：绕过置灰的点击（键盘 Enter / 脚本合成）一律拦下 ----------------
    document.addEventListener('click', function (e) {
        var t = e.target;
        var el = (t && t.closest) ? t.closest('.cpsekai-dl-locked') : null;
        if (el) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);
})();