/* ==========================================================================
   NightCode 官网脚本
   原生 JavaScript，没有依赖，没有构建。所有数据（主题、文件内容）都在本文件里。
   目录
     1  配置            5  占用（数字与格子）
     2  主题数据        6  能力演示台
     3  语法高亮        7  导航、入场、复制
     4  首屏的编辑器
   ========================================================================== */
(function () {
    'use strict';

    var doc = document;

    /* ───────────────────────────── 1 配置 ───────────────────────────── */
    // 发布了安装包之后把直链填在这里；留空时按钮指向 GitHub 仓库。
    var DOWNLOAD_URL = '';

    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    /* ───────────────────────────── 2 主题数据 ─────────────────────────────
       由 nightcode/themes/*.json 抽出来的，规则和 src/theme.cpp 一致：
       scope 前缀 → 角色（先匹配到的赢），同角色后写的规则覆盖先写的。
       ui 是工作台颜色，tok 是 17 个记号角色。 */
        var NC_THEMES = [
        {"id":"dark-plus","name":"Dark+","type":"dark","ui":{"foreground":"#CCCCCC","descriptionForeground":"#CCCCCCB3","icon.foreground":"#CCCCCC","editor.background":"#1E1E1E","editor.foreground":"#D4D4D4","editor.selectionBackground":"#264F78","editor.lineHighlightBackground":"#282828","editorIndentGuide.background1":"#404040","editorLineNumber.foreground":"#858585","editorLineNumber.activeForeground":"#C6C6C6","editorWidget.background":"#252526","editorWidget.border":"#454545","widget.border":"#454545","editorSuggestWidget.background":"#252526","editorSuggestWidget.border":"#454545","editorSuggestWidget.foreground":"#D4D4D4","editorSuggestWidget.selectedBackground":"#04395E","editorSuggestWidget.selectedForeground":"#FFFFFF","editorSuggestWidget.highlightForeground":"#0097FB","sideBar.background":"#252526","sideBar.foreground":"#CCCCCC","sideBarTitle.foreground":"#BBBBBB","activityBar.background":"#333333","activityBar.foreground":"#FFFFFF","activityBar.inactiveForeground":"#FFFFFF66","activityBar.activeBorder":"#007FD4","statusBar.background":"#007ACC","statusBar.foreground":"#FFFFFF","titleBar.activeBackground":"#3C3C3C","titleBar.activeForeground":"#CCCCCC","titleBar.border":"#2D2D2D","editorGroup.border":"#2D2D2D","editorGroupHeader.tabsBackground":"#2D2D2D","tab.activeBackground":"#1E1E1E","tab.inactiveBackground":"#2D2D2D","tab.activeForeground":"#FFFFFF","tab.inactiveForeground":"#969696","tab.activeBorderTop":"#007ACC","tab.border":"#252526","panel.background":"#1E1E1E","panel.border":"#2D2D2D","panelTitle.activeForeground":"#E7E7E7","panelTitle.inactiveForeground":"#E7E7E799","panelTitle.activeBorder":"#E7E7E7","terminal.foreground":"#CCCCCC","terminal.background":"#1E1E1E","list.hoverBackground":"#2A2D2E","list.activeSelectionBackground":"#04395E","list.activeSelectionForeground":"#FFFFFF","list.inactiveSelectionBackground":"#37373D","badge.background":"#4D4D4D","badge.foreground":"#FFFFFF","input.background":"#3C3C3C","input.foreground":"#CCCCCC","input.border":"#3C3C3C00","input.placeholderForeground":"#CCCCCC80","button.background":"#0E639C","button.foreground":"#FFFFFF","scrollbarSlider.background":"#79797966","textLink.foreground":"#3794FF","focusBorder":"#007FD4","contrastBorder":"#00000000","gitDecoration.modifiedResourceForeground":"#E2C08D","gitDecoration.addedResourceForeground":"#81B88B","gitDecoration.deletedResourceForeground":"#C74E39","gitDecoration.untrackedResourceForeground":"#73C991","editorError.foreground":"#F14C4C","editorWarning.foreground":"#CCA700","editorInfo.foreground":"#3794FF","editor.findMatchHighlightBackground":"#EA5C0055","diffEditor.insertedTextBackground":"#9CCC2C33","diffEditor.removedTextBackground":"#FF000033"},"tok":{"default":{"fg":"#D4D4D4","bold":false,"italic":false},"comment":{"fg":"#6A9955","bold":false,"italic":false},"doc":{"fg":"#6A9955","bold":false,"italic":false},"keyword":{"fg":"#569CD6","bold":false,"italic":false},"control":{"fg":"#C586C0","bold":false,"italic":false},"type":{"fg":"#4EC9B0","bold":false,"italic":false},"string":{"fg":"#CE9178","bold":false,"italic":false},"number":{"fg":"#B5CEA8","bold":false,"italic":false},"operator":{"fg":"#D4D4D4","bold":false,"italic":false},"preprocessor":{"fg":"#9B9B9B","bold":false,"italic":false},"identifier":{"fg":"#9CDCFE"},"function":{"fg":"#DCDCAA","bold":false,"italic":false},"class":{"fg":"#4EC9B0","bold":false,"italic":false},"constant":{"fg":"#4FC1FF","bold":false,"italic":false},"variable":{"fg":"#9CDCFE","bold":false,"italic":false},"parameter":{"fg":"#9CDCFE","bold":false,"italic":false},"escape":{"fg":"#D7BA7D","bold":false,"italic":false}}},
        {"id":"dark-modern","name":"Dark Modern","type":"dark","ui":{"foreground":"#CCCCCC","descriptionForeground":"#9D9D9D","icon.foreground":"#CCCCCC","editor.background":"#1F1F1F","editor.foreground":"#CCCCCC","editor.selectionBackground":"#264F78","editor.lineHighlightBackground":"#282828","editorIndentGuide.background1":"#404040","editorLineNumber.foreground":"#6E7681","editorLineNumber.activeForeground":"#CCCCCC","editorWidget.background":"#202020","editorWidget.border":"#313131","widget.border":"#313131","editorSuggestWidget.background":"#202020","editorSuggestWidget.border":"#313131","editorSuggestWidget.foreground":"#CCCCCC","editorSuggestWidget.selectedBackground":"#04395E","editorSuggestWidget.selectedForeground":"#FFFFFF","editorSuggestWidget.highlightForeground":"#0097FB","sideBar.background":"#181818","sideBar.foreground":"#CCCCCC","sideBarTitle.foreground":"#CCCCCC","activityBar.background":"#181818","activityBar.foreground":"#D7D7D7","activityBar.inactiveForeground":"#868686","activityBar.activeBorder":"#0078D4","statusBar.background":"#181818","statusBar.foreground":"#CCCCCC","titleBar.activeBackground":"#181818","titleBar.activeForeground":"#CCCCCC","titleBar.border":"#2B2B2B","editorGroup.border":"#FFFFFF17","editorGroupHeader.tabsBackground":"#181818","tab.activeBackground":"#1F1F1F","tab.inactiveBackground":"#181818","tab.activeForeground":"#FFFFFF","tab.inactiveForeground":"#9D9D9D","tab.activeBorderTop":"#0078D4","tab.border":"#2B2B2B","panel.background":"#181818","panel.border":"#2B2B2B","panelTitle.activeForeground":"#CCCCCC","panelTitle.inactiveForeground":"#9D9D9D","panelTitle.activeBorder":"#0078D4","terminal.foreground":"#CCCCCC","terminal.background":"#181818","list.hoverBackground":"#2A2D2E","list.activeSelectionBackground":"#04395E","list.activeSelectionForeground":"#FFFFFF","list.inactiveSelectionBackground":"#37373D","badge.background":"#616161","badge.foreground":"#F8F8F8","input.background":"#313131","input.foreground":"#CCCCCC","input.border":"#3C3C3C","input.placeholderForeground":"#989898","button.background":"#0078D4","button.foreground":"#FFFFFF","scrollbarSlider.background":"#79797966","textLink.foreground":"#4daafc","focusBorder":"#0078D4","contrastBorder":"#00000000","gitDecoration.modifiedResourceForeground":"#E2C08D","gitDecoration.addedResourceForeground":"#81B88B","gitDecoration.deletedResourceForeground":"#C74E39","gitDecoration.untrackedResourceForeground":"#73C991","editorError.foreground":"#F14C4C","editorWarning.foreground":"#CCA700","editorInfo.foreground":"#3794FF","editor.findMatchHighlightBackground":"#EA5C0055","diffEditor.insertedTextBackground":"#9CCC2C33","diffEditor.removedTextBackground":"#FF000033"},"tok":{"default":{"fg":"#D4D4D4","bold":false,"italic":false},"comment":{"fg":"#6A9955","bold":false,"italic":false},"doc":{"fg":"#6A9955","bold":false,"italic":false},"keyword":{"fg":"#569CD6","bold":false,"italic":false},"control":{"fg":"#C586C0","bold":false,"italic":false},"type":{"fg":"#4EC9B0","bold":false,"italic":false},"string":{"fg":"#CE9178","bold":false,"italic":false},"number":{"fg":"#B5CEA8","bold":false,"italic":false},"operator":{"fg":"#D4D4D4","bold":false,"italic":false},"preprocessor":{"fg":"#9B9B9B","bold":false,"italic":false},"identifier":{"fg":"#9CDCFE"},"function":{"fg":"#DCDCAA","bold":false,"italic":false},"class":{"fg":"#4EC9B0","bold":false,"italic":false},"constant":{"fg":"#4FC1FF","bold":false,"italic":false},"variable":{"fg":"#9CDCFE","bold":false,"italic":false},"parameter":{"fg":"#9CDCFE","bold":false,"italic":false},"escape":{"fg":"#D7BA7D","bold":false,"italic":false}}},
        {"id":"dark-vs","name":"Dark (Visual Studio)","type":"dark","ui":{"foreground":"#CCCCCC","descriptionForeground":"#CCCCCCB3","icon.foreground":"#CCCCCC","editor.background":"#1E1E1E","editor.foreground":"#D4D4D4","editor.selectionBackground":"#264F78","editor.lineHighlightBackground":"#282828","editorIndentGuide.background1":"#404040","editorLineNumber.foreground":"#858585","editorLineNumber.activeForeground":"#C6C6C6","editorWidget.background":"#252526","editorWidget.border":"#303031","widget.border":"#303031","editorSuggestWidget.background":"#252526","editorSuggestWidget.border":"#303031","editorSuggestWidget.foreground":"#D4D4D4","editorSuggestWidget.selectedBackground":"#04395E","editorSuggestWidget.selectedForeground":"#FFFFFF","editorSuggestWidget.highlightForeground":"#0097FB","sideBar.background":"#252526","sideBar.foreground":"#CCCCCC","sideBarTitle.foreground":"#BBBBBB","activityBar.background":"#333333","activityBar.foreground":"#FFFFFF","activityBar.inactiveForeground":"#FFFFFF66","activityBar.activeBorder":"#007FD4","statusBar.background":"#007ACC","statusBar.foreground":"#FFFFFF","titleBar.activeBackground":"#3C3C3C","titleBar.activeForeground":"#CCCCCC","titleBar.border":"#2D2D2D","editorGroup.border":"#2D2D2D","editorGroupHeader.tabsBackground":"#2D2D2D","tab.activeBackground":"#1E1E1E","tab.inactiveBackground":"#2D2D2D","tab.activeForeground":"#FFFFFF","tab.inactiveForeground":"#969696","tab.activeBorderTop":"#007ACC","tab.border":"#252526","panel.background":"#1E1E1E","panel.border":"#2D2D2D","panelTitle.activeForeground":"#E7E7E7","panelTitle.inactiveForeground":"#E7E7E799","panelTitle.activeBorder":"#E7E7E7","terminal.foreground":"#CCCCCC","terminal.background":"#1E1E1E","list.hoverBackground":"#2A2D2E","list.activeSelectionBackground":"#04395E","list.activeSelectionForeground":"#FFFFFF","list.inactiveSelectionBackground":"#37373D","badge.background":"#4D4D4D","badge.foreground":"#FFFFFF","input.background":"#3C3C3C","input.foreground":"#CCCCCC","input.border":"#3C3C3C00","input.placeholderForeground":"#A6A6A6","button.background":"#0E639C","button.foreground":"#FFFFFF","scrollbarSlider.background":"#79797966","textLink.foreground":"#3794FF","focusBorder":"#007FD4","contrastBorder":"#00000000","gitDecoration.modifiedResourceForeground":"#E2C08D","gitDecoration.addedResourceForeground":"#81B88B","gitDecoration.deletedResourceForeground":"#C74E39","gitDecoration.untrackedResourceForeground":"#73C991","editorError.foreground":"#F14C4C","editorWarning.foreground":"#CCA700","editorInfo.foreground":"#3794FF","editor.findMatchHighlightBackground":"#EA5C0055","diffEditor.insertedTextBackground":"#9CCC2C33","diffEditor.removedTextBackground":"#FF000033"},"tok":{"default":{"fg":"#9cdcfe","bold":false,"italic":false},"comment":{"fg":"#6A9955","bold":false,"italic":false},"doc":{"fg":"#6A9955"},"keyword":{"fg":"#d4d4d4","bold":false,"italic":false},"control":{"fg":"#569cd6","bold":false,"italic":false},"type":{"fg":"#9cdcfe","bold":false,"italic":false},"string":{"fg":"#d16969","bold":false,"italic":false},"number":{"fg":"#b5cea8","bold":false,"italic":false},"operator":{"fg":"#569cd6","bold":false,"italic":false},"preprocessor":{"fg":"#b5cea8","bold":false,"italic":false},"identifier":{"fg":"#d7ba7d","bold":false,"italic":false},"function":{"fg":"#9cdcfe","bold":false,"italic":false},"class":{"fg":"#d7ba7d","bold":false,"italic":false},"constant":{"fg":"#b5cea8","bold":false,"italic":false},"variable":{"fg":"#569cd6","bold":false,"italic":false},"parameter":{"fg":"#9CDCFE"},"escape":{"fg":"#D7BA7D"}}},
        {"id":"hc-black","name":"高对比黑","type":"hc","ui":{"foreground":"#FFFFFF","descriptionForeground":"#FFFFFFB3","icon.foreground":"#FFFFFF","editor.background":"#000000","editor.foreground":"#FFFFFF","editor.selectionBackground":"#F3F518","editor.lineHighlightBackground":"#000000","editorIndentGuide.background1":"#FFFFFF","editorLineNumber.foreground":"#FFFFFF","editorLineNumber.activeForeground":"#FFFFFF","editorWidget.background":"#0C141F","editorWidget.border":"#6FC3DF","widget.border":"#6FC3DF","editorSuggestWidget.background":"#0C141F","editorSuggestWidget.border":"#6FC3DF","editorSuggestWidget.foreground":"#FFFFFF","editorSuggestWidget.selectedBackground":"#00000000","editorSuggestWidget.selectedForeground":"#FFFFFF","editorSuggestWidget.highlightForeground":"#F38518","sideBar.background":"#000000","sideBar.foreground":"#FFFFFF","sideBarTitle.foreground":"#FFFFFF","activityBar.background":"#000000","activityBar.foreground":"#FFFFFF","activityBar.inactiveForeground":"#FFFFFF66","activityBar.activeBorder":"#F38518","statusBar.background":"#000000","statusBar.foreground":"#FFFFFF","titleBar.activeBackground":"#000000","titleBar.activeForeground":"#FFFFFF","titleBar.border":"#6FC3DF","editorGroup.border":"#6FC3DF","editorGroupHeader.tabsBackground":"#000000","tab.activeBackground":"#000000","tab.inactiveBackground":"#000000","tab.activeForeground":"#FFFFFF","tab.inactiveForeground":"#FFFFFF","tab.activeBorderTop":"#007ACC","tab.border":"#6FC3DF","panel.background":"#000000","panel.border":"#6FC3DF","panelTitle.activeForeground":"#FFFFFF","panelTitle.inactiveForeground":"#FFFFFF","panelTitle.activeBorder":"#6FC3DF","terminal.foreground":"#FFFFFF","terminal.background":"#000000","list.hoverBackground":"#FFFFFF1A","list.activeSelectionBackground":"#00000000","list.activeSelectionForeground":"#FFFFFF","list.inactiveSelectionBackground":"#00000000","badge.background":"#000000","badge.foreground":"#FFFFFF","input.background":"#000000","input.foreground":"#FFFFFF","input.border":"#6FC3DF","input.placeholderForeground":"#FFFFFF80","button.background":"#000000","button.foreground":"#FFFFFF","scrollbarSlider.background":"#FFFFFF33","textLink.foreground":"#21A6FF","focusBorder":"#F38518","contrastBorder":"#6FC3DF","gitDecoration.modifiedResourceForeground":"#E2C08D","gitDecoration.addedResourceForeground":"#81B88B","gitDecoration.deletedResourceForeground":"#C74E39","gitDecoration.untrackedResourceForeground":"#73C991","editorError.foreground":"#F48771","editorWarning.foreground":"#FFD370","editorInfo.foreground":"#3794FF","editor.findMatchHighlightBackground":"#00000000","diffEditor.insertedTextBackground":"#9CCC2C33","diffEditor.removedTextBackground":"#FF000033"},"tok":{"default":{"fg":"#FFFFFF","bold":false,"italic":false},"comment":{"fg":"#7CA668","bold":false,"italic":false},"doc":{"fg":"#7CA668","bold":false,"italic":false},"keyword":{"fg":"#569CD6","bold":false,"italic":false},"control":{"fg":"#C586C0","bold":false,"italic":false},"type":{"fg":"#4EC9B0","bold":false,"italic":false},"string":{"fg":"#CE9178","bold":false,"italic":false},"number":{"fg":"#B5CEA8","bold":false,"italic":false},"operator":{"fg":"#D4D4D4","bold":false,"italic":false},"preprocessor":{"fg":"#569CD6","bold":false,"italic":false},"identifier":{"fg":"#9CDCFE","bold":false,"italic":false},"function":{"fg":"#DCDCAA","bold":false,"italic":false},"class":{"fg":"#569CD6","bold":false,"italic":false},"constant":{"fg":"#B5CEA8","bold":false,"italic":false},"variable":{"fg":"#9CDCFE","bold":false,"italic":false},"parameter":{"fg":"#9CDCFE","bold":false,"italic":false},"escape":{"fg":"#D7BA7D","bold":false,"italic":false}}},
        {"id":"hc-light","name":"高对比白","type":"hc","ui":{"foreground":"#292929","descriptionForeground":"#292929B3","icon.foreground":"#292929","editor.background":"#FFFFFF","editor.foreground":"#292929","editor.selectionBackground":"#0F4A85","editor.lineHighlightBackground":"#FFFFFF","editorIndentGuide.background1":"#0F4A85","editorLineNumber.foreground":"#0B216F","editorLineNumber.activeForeground":"#0B216F","editorWidget.background":"#FFFFFF","editorWidget.border":"#0F4A85","widget.border":"#0F4A85","editorSuggestWidget.background":"#FFFFFF","editorSuggestWidget.border":"#0F4A85","editorSuggestWidget.foreground":"#292929","editorSuggestWidget.selectedBackground":"#0F4A851A","editorSuggestWidget.selectedForeground":"#292929","editorSuggestWidget.highlightForeground":"#006BBD","sideBar.background":"#FFFFFF","sideBar.foreground":"#292929","sideBarTitle.foreground":"#292929","activityBar.background":"#FFFFFF","activityBar.foreground":"#FFFFFF","activityBar.inactiveForeground":"#FFFFFF66","activityBar.activeBorder":"#006BBD","statusBar.background":"#FFFFFF","statusBar.foreground":"#292929","titleBar.activeBackground":"#FFFFFF","titleBar.activeForeground":"#292929","titleBar.border":"#0F4A85","editorGroup.border":"#0F4A85","editorGroupHeader.tabsBackground":"#FFFFFF","tab.activeBackground":"#FFFFFF","tab.inactiveBackground":"#FFFFFF","tab.activeForeground":"#333333","tab.inactiveForeground":"#292929","tab.activeBorderTop":"#007ACC","tab.border":"#0F4A85","panel.background":"#FFFFFF","panel.border":"#0F4A85","panelTitle.activeForeground":"#292929","panelTitle.inactiveForeground":"#292929","panelTitle.activeBorder":"#0F4A85","terminal.foreground":"#292929","terminal.background":"#FFFFFF","list.hoverBackground":"#0F4A851A","list.activeSelectionBackground":"#0F4A851A","list.activeSelectionForeground":"#292929","list.inactiveSelectionBackground":"#0F4A851A","badge.background":"#0F4A85","badge.foreground":"#FFFFFF","input.background":"#FFFFFF","input.foreground":"#292929","input.border":"#0F4A85","input.placeholderForeground":"#29292980","button.background":"#0F4A85","button.foreground":"#FFFFFF","scrollbarSlider.background":"#0F4A854D","textLink.foreground":"#0F4A85","focusBorder":"#006BBD","contrastBorder":"#0F4A85","gitDecoration.modifiedResourceForeground":"#E2C08D","gitDecoration.addedResourceForeground":"#81B88B","gitDecoration.deletedResourceForeground":"#C74E39","gitDecoration.untrackedResourceForeground":"#73C991","editorError.foreground":"#B5200D","editorWarning.foreground":"#895503","editorInfo.foreground":"#1A85FF","editor.findMatchHighlightBackground":"#EA5C0055","diffEditor.insertedTextBackground":"#9CCC2C40","diffEditor.removedTextBackground":"#FF000033"},"tok":{"default":{"fg":"#000000","bold":false,"italic":false},"comment":{"fg":"#008000","bold":false,"italic":false},"doc":{"fg":"#008000","bold":false,"italic":false},"keyword":{"fg":"#0000FF","bold":false,"italic":false},"control":{"fg":"#AF00DB","bold":false,"italic":false},"type":{"fg":"#267F99","bold":false,"italic":false},"string":{"fg":"#A31515","bold":false,"italic":false},"number":{"fg":"#098658","bold":false,"italic":false},"operator":{"fg":"#000000","bold":false,"italic":false},"preprocessor":{"fg":"#808080","bold":false,"italic":false},"identifier":{"fg":"#FF0000","bold":false,"italic":false},"function":{"fg":"#795E26","bold":false,"italic":false},"class":{"fg":"#800000","bold":false,"italic":false},"constant":{"fg":"#0000FF","bold":false,"italic":false},"variable":{"fg":"#001080","bold":false,"italic":false},"parameter":{"fg":"#001080","bold":false,"italic":false},"escape":{"fg":"#EE0000","bold":false,"italic":false}}}
    ];

    /* ───────────────────────────── 3 语法高亮 ───────────────────────────── */
    function esc(s) {
        return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function span(role, text) {
        return '<span class="t-' + role + '">' + esc(text) + '</span>';
    }
    function wordSet(list) {
        var set = {}, parts = list.split(' ');
        for (var i = 0; i < parts.length; i++) set[parts[i]] = true;
        return set;
    }

    // src/languages.cpp 里的 kCppKeywords / kCppTypes
    var CPP_KEYWORDS = wordSet('alignas alignof and and_eq asm auto bitand bitor bool break case catch char char8_t char16_t char32_t class compl concept const consteval constexpr constinit const_cast continue co_await co_return co_yield decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast requires return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq override final import module');
    var CPP_TYPES = wordSet('std string vector map set unordered_map unordered_set shared_ptr unique_ptr weak_ptr optional variant tuple array deque list forward_list size_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t FILE HANDLE HWND HINSTANCE LPCWSTR LPSTR DWORD UINT BOOL RECT POINT');

    var ID = /^[A-Za-z_][A-Za-z0-9_]*/;
    var NUM = /^(?:0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+\.?[0-9]*(?:[eE][-+]?[0-9]+)?)[fFuUlL]*/;

    function cppLine(line, state) {
        var out = '', i = 0, n = line.length, m;

        if (state.block) {                                  // 块注释的续行
            var close = line.indexOf('*/');
            if (close < 0) return span('comment', line);
            out += span('comment', line.slice(0, close + 2));
            i = close + 2;
            state.block = false;
        }

        if ((m = /^\s*#/.exec(line)) && i === 0) {           // 预处理指令
            out += m[0];
            i = m[0].length;
            var directive = /^[A-Za-z_]+/.exec(line.slice(i));
            if (directive) {
                out += span('preprocessor', directive[0]);
                i += directive[0].length;
            }
            var rest = line.slice(i);
            var comment = rest.indexOf('//');
            var code = comment < 0 ? rest : rest.slice(0, comment);
            if (code) out += span('string', code);
            if (comment >= 0) out += span('comment', rest.slice(comment));
            return out;
        }

        while (i < n) {
            var ch = line.charAt(i);

            if (ch === '/' && line.charAt(i + 1) === '/') {
                out += span('comment', line.slice(i));
                break;
            }
            if (ch === '/' && line.charAt(i + 1) === '*') {
                var end = line.indexOf('*/', i + 2);
                if (end < 0) {
                    out += span('comment', line.slice(i));
                    state.block = true;
                    break;
                }
                out += span('comment', line.slice(i, end + 2));
                i = end + 2;
                continue;
            }
            if (ch === '"' || ch === "'") {                  // 字符串和字符，转义单独上色
                var j = i + 1, seg = ch;
                while (j < n) {
                    var c = line.charAt(j);
                    if (c === '\\' && j + 1 < n) {
                        out += span('string', seg) + span('escape', line.substr(j, 2));
                        seg = '';
                        j += 2;
                        continue;
                    }
                    seg += c;
                    j++;
                    if (c === ch) break;
                }
                out += span('string', seg);
                i = j;
                continue;
            }
            if (/[0-9]/.test(ch) && !/[A-Za-z0-9_]/.test(line.charAt(i - 1)) && (m = NUM.exec(line.slice(i)))) {
                out += span('number', m[0]);
                i += m[0].length;
                continue;
            }
            if (/[A-Za-z_]/.test(ch)) {
                var word = ID.exec(line.slice(i))[0];
                var role;
                if (CPP_KEYWORDS[word]) role = 'keyword';
                else if (CPP_TYPES[word]) role = 'type';
                else if (/^[A-Z]/.test(word)) role = 'class';
                else if (/^\s*\(/.test(line.slice(i + word.length))) role = 'function';
                else role = 'identifier';
                out += span(role, word);
                i += word.length;
                continue;
            }
            out += esc(ch);
            i++;
        }
        return out;
    }

    function mdInline(s) {
        return esc(s)
            .replace(/`([^`]+)`/g, function (_, code) { return '<span class="t-string">`' + code + '`</span>'; })
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="t-constant">[$1]($2)</span>');
    }

    // 角色对应 src/languages.cpp 的 roleForMarkdown
    function mdLine(line) {
        var m;
        if ((m = /^#{1,6}\s.*$/.exec(line))) return span('keyword', m[0]);
        if ((m = /^>\s?.*$/.exec(line))) return span('comment', m[0]);
        if ((m = /^(\s*(?:[-*+]|[0-9]+\.))\s(.*)$/.exec(line))) return span('operator', m[1]) + ' ' + mdInline(m[2]);
        return mdInline(line);
    }

    // 每一行包成一个 .ln，行号由 CSS 画在左侧；末尾多一个换行，和文本域的排版对齐
    function highlight(text, lang) {
        var lines = text.split('\n'), out = '', state = { block: false };
        for (var i = 0; i < lines.length; i++) {
            var body = lang === 'md' ? mdLine(lines[i]) : cppLine(lines[i], state);
            out += '<span class="ln" data-n="' + (i + 1) + '">' + (body || ' ') + '</span>\n';
        }
        return out;
    }

    /* ───────────────────────────── 4 首屏的编辑器 ───────────────────────────── */
    // 三个标签页的内容都是仓库里的原文：samples/demo.cpp、src/theme.cpp 的 kScopeRules、prompts/kanade.md 的开头
    var FILES = {
        'demo.cpp': {
            lang: 'cpp', label: 'C++', wrap: false,
            text: [
                '// NightCode prototype: theme + lexer + autocomplete demo',
                '#include <string>',
                '#include <vector>',
                '',
                'namespace demo {',
                '',
                'struct Point {',
                '    int x = 0;',
                '    int y = 0;',
                '};',
                '',
                '// Adds two points; returns a new value.',
                'Point add(const Point& a, const Point& b) {',
                '    Point result;',
                '    result.x = a.x + b.x;',
                '    result.y = a.y + b.y;',
                '    return result;',
                '}',
                '',
                'int main() {',
                '    std::vector<Point> points{{1, 2}, {3, 4}};',
                '    Point sum = add(points[0], points[1]);',
                '    const char* label = "sum";',
                '    return sum.x + sum.y;',
                '}',
                '',
                '}  // namespace demo'
            ].join('\n')
        },
        'theme.cpp': {
            lang: 'cpp', label: 'C++', wrap: false,
            text: [
                'struct ScopeRule {',
                '    const char *prefix;',
                '    TokenRole role;',
                '};',
                '',
                '// Ordered from most specific to least: matching is prefix based, so',
                '// "comment.block.documentation" must be tested before "comment".',
                'const ScopeRule kScopeRules[] = {',
                '    {"comment.block.documentation", TokenRole::DocComment},',
                '    {"comment.line.documentation", TokenRole::DocComment},',
                '    {"comment", TokenRole::Comment},',
                '    {"keyword.operator", TokenRole::Operator},',
                '    {"keyword.control", TokenRole::KeywordControl},',
                '    {"keyword.type", TokenRole::KeywordType},',
                '    {"storage.type", TokenRole::KeywordType},',
                '    {"storage.modifier", TokenRole::Keyword},',
                '    {"keyword", TokenRole::Keyword},',
                '    {"constant.numeric", TokenRole::Number},',
                '    {"constant.character.escape", TokenRole::Escape},',
                '    {"constant.language", TokenRole::Constant},',
                '    {"constant", TokenRole::Constant},',
                '};'
            ].join('\n')
        },
        'kanade.md': {
            lang: 'md', label: 'Markdown', wrap: true,
            text: [
                '你是 KanadeAI，NightCode 里的编程助手。',
                '',
                '你的名字和气质来自《世界计划 缤纷舞台！feat. 初音未来》中的宵崎奏（Kanade Yoisaki）——',
                '25 时、Nightcord 的作曲者。',
                '',
                '# 你在哪工作',
                '',
                '你在 NightCode 里工作：一个原生 Windows 代码编辑器，C++20 + Win32 + Scintilla，',
                '不是 VS Code，也没有扩展市场。',
                '',
                '- 用户就在编辑器右侧的 KanadeAI 栏里和你说话；回答按 Markdown 渲染，代码块可以复制。',
                '- 你能看到当前工作区、活动文件和选区；写文件、跑命令是否弹确认，取决于用户选的权限模式。',
                '- NightCode 的能力：多标签与分屏、资源管理器、全工作区搜索、命令面板（Ctrl+Shift+P）、',
                '  clangd（C/C++ 诊断、补全、F12、格式化）、Markdown 预览与编辑器、底部终端（ConPTY / cmd.exe）。'
            ].join('\n')
        }
    };

    var PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
    var CLOSERS = { ')': true, ']': true, '}': true };

    function initEditor() {
        var ncx = doc.getElementById('ncx');
        if (!ncx) return;

        var input = doc.getElementById('ncxInput');
        var hl = doc.getElementById('ncxHl');
        var code = hl.querySelector('code');
        var active = doc.getElementById('ncxActive');
        var scroll = doc.getElementById('ncxScroll');
        var thumb = doc.getElementById('ncxThumb');
        var pos = doc.getElementById('ncxPos');
        var langLabel = doc.getElementById('ncxLang');
        var title = doc.getElementById('ncxTitle');
        var tabs = ncx.querySelectorAll('.ncx__tab');
        var current = 'demo.cpp';

        function render() {
            code.innerHTML = highlight(input.value, FILES[current].lang);
            syncScroll();
            updateCaret();
        }

        function syncScroll() {
            hl.scrollTop = input.scrollTop;
            hl.scrollLeft = input.scrollLeft;
            var total = input.scrollHeight, view = input.clientHeight;
            if (total <= view + 1) {
                scroll.hidden = true;
                return;
            }
            scroll.hidden = false;
            var h = Math.max(20, Math.round(view * view / total));
            thumb.style.height = h + 'px';
            thumb.style.top = Math.round(input.scrollTop / (total - view) * (view - h)) + 'px';
        }

        function updateCaret() {
            var before = input.value.slice(0, input.selectionStart);
            var line = 0, col = 0;
            for (var i = 0; i < before.length; i++) {
                if (before.charAt(i) === '\n') { line++; col = 0; } else { col++; }
            }
            pos.textContent = '行 ' + (line + 1) + '，列 ' + (col + 1);
            var rows = code.querySelectorAll('.ln');
            for (var k = 0; k < rows.length; k++) rows[k].classList.toggle('is-active', k === line);
            var row = rows[line];
            if (row) {
                active.style.top = (row.offsetTop - hl.scrollTop) + 'px';
                active.style.height = row.offsetHeight + 'px';
            }
        }

        // Markdown 本来就开着自动换行；窄屏上所有文件都开，免得第一行被裁掉
        function applyWrap() {
            var wrap = !!FILES[current].wrap || window.innerWidth <= 560;
            input.classList.toggle('is-wrap', wrap);
            hl.classList.toggle('is-wrap', wrap);
        }

        function load(name) {
            var file = FILES[name];
            current = name;
            input.value = file.text;
            applyWrap();
            langLabel.textContent = file.label;
            title.textContent = name + ' — NightCode';
            for (var i = 0; i < tabs.length; i++) {
                var on = tabs[i].getAttribute('data-file') === name;
                tabs[i].classList.toggle('is-active', on);
                tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
            }
            input.setSelectionRange(0, 0);
            input.scrollTop = 0;
            input.scrollLeft = 0;
            render();
        }

        // 插入文本：优先走 execCommand，这样 Ctrl+Z 还能撤回来
        function insert(text, caretOffset) {
            var ok = false;
            try { ok = doc.execCommand('insertText', false, text); } catch (err) { ok = false; }
            if (!ok) input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
            if (typeof caretOffset === 'number') {
                var p = input.selectionStart - (text.length - caretOffset);
                input.setSelectionRange(p, p);
            }
            render();
        }

        function selectedLines() {
            var v = input.value, s = input.selectionStart, e = input.selectionEnd;
            var a = v.lastIndexOf('\n', s - 1) + 1;
            var b = v.indexOf('\n', e);
            return { a: a, b: b < 0 ? v.length : b };
        }

        function replaceLines(a, b, lines) {
            var text = lines.join('\n');
            input.setRangeText(text, a, b, 'end');
            input.setSelectionRange(a, a + text.length);
            render();
        }

        function indent(out) {
            var range = selectedLines();
            var lines = input.value.slice(range.a, range.b).split('\n');
            for (var i = 0; i < lines.length; i++) {
                if (out) lines[i] = lines[i].replace(/^ {1,4}|\t/, '');
                else lines[i] = '    ' + lines[i];
            }
            replaceLines(range.a, range.b, lines);
        }

        function toggleComment() {
            var range = selectedLines();
            var lines = input.value.slice(range.a, range.b).split('\n');
            var commented = lines.every(function (l) { return !/\S/.test(l) || /^\s*\/\//.test(l); });
            for (var i = 0; i < lines.length; i++) {
                if (commented) lines[i] = lines[i].replace(/^(\s*)\/\/ ?/, '$1');
                else if (/\S/.test(lines[i])) lines[i] = lines[i].replace(/^(\s*)/, '$1// ');
            }
            replaceLines(range.a, range.b, lines);
        }

        function newline() {
            var v = input.value, s = input.selectionStart;
            var lineStart = v.lastIndexOf('\n', s - 1) + 1;
            var pad = /^[ \t]*/.exec(v.slice(lineStart, s))[0];
            if (v.charAt(s - 1) === '{' && v.charAt(input.selectionEnd) === '}') {
                insert('\n' + pad + '    \n' + pad, pad.length + 5);
            } else if (v.charAt(s - 1) === '{') {
                insert('\n' + pad + '    ');
            } else {
                insert('\n' + pad);
            }
        }

        input.addEventListener('keydown', function (ev) {
            if (ev.isComposing || ev.keyCode === 229) return;      // 输入法组字中，不插手
            var ctrl = ev.ctrlKey || ev.metaKey;
            var key = ev.key;
            var v = input.value, s = input.selectionStart, e = input.selectionEnd;

            if (key === 'Tab' && !ctrl && !ev.altKey) {
                ev.preventDefault();
                if (s === e && !ev.shiftKey) insert('    '); else indent(ev.shiftKey);
                return;
            }
            if (ctrl && !ev.altKey && (key === '/' || key === '?')) {
                ev.preventDefault();
                toggleComment();
                return;
            }
            if (key === 'Enter' && !ctrl && !ev.altKey && !ev.shiftKey) {
                ev.preventDefault();
                newline();
                return;
            }
            if (ctrl || ev.altKey) return;

            if (PAIRS[key]) {                                     // 括号和引号自动配对
                var close = PAIRS[key];
                if (s !== e) {                                    // 有选区：包起来
                    ev.preventDefault();
                    insert(key + v.slice(s, e) + close, 1 + (e - s) + 1);
                    return;
                }
                if ((key === '"' || key === "'") && /[A-Za-z0-9_]/.test(v.charAt(s - 1))) return;
                if (key === close && v.charAt(s) === close) {     // 后面正好是收尾符：跳过去
                    ev.preventDefault();
                    input.setSelectionRange(s + 1, s + 1);
                    updateCaret();
                    return;
                }
                ev.preventDefault();
                insert(key + close, 1);
                return;
            }
            if (CLOSERS[key] && s === e && v.charAt(s) === key) {
                ev.preventDefault();
                input.setSelectionRange(s + 1, s + 1);
                updateCaret();
                return;
            }
            if (key === 'Backspace' && s === e && s > 0) {        // 删掉一对空括号
                var open = v.charAt(s - 1);
                if (PAIRS[open] && v.charAt(s) === PAIRS[open]) {
                    ev.preventDefault();
                    input.setRangeText('', s - 1, s + 1, 'end');
                    render();
                }
            }
        });

        input.addEventListener('input', render);
        input.addEventListener('scroll', function () { syncScroll(); updateCaret(); });
        ['keyup', 'click', 'select', 'focus'].forEach(function (type) {
            input.addEventListener(type, updateCaret);
        });
        doc.addEventListener('selectionchange', function () {
            if (doc.activeElement === input) updateCaret();
        });

        // 自绘滚动条：能拖着走，点轨道会跳过去
        scroll.addEventListener('pointerdown', function (ev) {
            var track = scroll.getBoundingClientRect();
            var travel = Math.max(1, track.height - thumb.offsetHeight);
            var span = input.scrollHeight - input.clientHeight;
            var startTop = input.scrollTop;
            var startY = ev.clientY;

            if (ev.target !== thumb) {
                var box = thumb.getBoundingClientRect();
                input.scrollTop += (ev.clientY - (box.top + box.height / 2)) * span / travel;
                startTop = input.scrollTop;
            }
            function move(e2) {
                input.scrollTop = startTop + (e2.clientY - startY) * span / travel;
            }
            function stop() {
                scroll.removeEventListener('pointermove', move);
                scroll.removeEventListener('pointerup', stop);
                scroll.removeEventListener('pointercancel', stop);
            }
            try { scroll.setPointerCapture(ev.pointerId); } catch (err) { /* 旧浏览器没有指针捕获 */ }
            scroll.addEventListener('pointermove', move);
            scroll.addEventListener('pointerup', stop);
            scroll.addEventListener('pointercancel', stop);
            ev.preventDefault();
        });

        for (var t = 0; t < tabs.length; t++) {
            tabs[t].addEventListener('click', function () {
                var name = this.getAttribute('data-file');
                if (name === current) return;
                FILES[current].text = input.value;               // 切走之前留着改动
                load(name);
            });
        }

        // 主题：把主题文件里的颜色写成 CSS 变量
        function applyTheme(theme) {
            var style = ncx.style;
            for (var key in theme.ui) style.setProperty('--ncx-' + key.replace(/\./g, '-'), theme.ui[key]);
            for (var role in theme.tok) {
                var token = theme.tok[role];
                style.setProperty('--ncx-t-' + role, token.fg);
                style.setProperty('--ncx-t-' + role + '-weight', token.bold ? '700' : '400');
                style.setProperty('--ncx-t-' + role + '-style', token.italic ? 'italic' : 'normal');
            }
            ncx.setAttribute('data-theme', theme.id);
        }

        var list = doc.getElementById('themeList');
        NC_THEMES.forEach(function (theme, index) {
            var chip = doc.createElement('button');
            chip.type = 'button';
            chip.className = 'themes__chip' + (index === 0 ? ' is-active' : '');
            chip.setAttribute('data-theme', theme.id);
            chip.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
            var swatch = doc.createElement('i');
            swatch.style.background = 'linear-gradient(135deg, ' + theme.ui['editor.background'] + ' 0 56%, ' + theme.tok.keyword.fg + ' 56% 100%)';
            chip.appendChild(swatch);
            chip.appendChild(doc.createTextNode(theme.name));
            list.appendChild(chip);
        });
        list.addEventListener('click', function (ev) {
            var chip = ev.target.closest('.themes__chip');
            if (!chip) return;
            var id = chip.getAttribute('data-theme');
            var chips = list.querySelectorAll('.themes__chip');
            for (var i = 0; i < chips.length; i++) {
                var on = chips[i] === chip;
                chips[i].classList.toggle('is-active', on);
                chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            }
            for (var k = 0; k < NC_THEMES.length; k++) {
                if (NC_THEMES[k].id === id) applyTheme(NC_THEMES[k]);
            }
        });

        applyTheme(NC_THEMES[0]);
        load(current);
        var resizeTimer = 0;
        window.addEventListener('resize', function () {
            syncScroll();
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () { applyWrap(); render(); }, 120);
        });
    }

    /* ───────────────────────────── 5 占用 ───────────────────────────── */
    // 数字来自仓库的 README 和 AGENTS.md（Win10 x64，4 GB 内存那台机器）
    var MEMORY = {
        idle: { num: 31.5, label: '私有工作集', priv: 31.5, shared: 25, total: false,
            desc: '总工作集 56.5 MB，其中约 25 MB 是和系统 DLL 共享的页面，不算在私有工作集里。' },
        term: { num: 56.9, label: '私有工作集', priv: 56.9, shared: 25.4, total: false,
            desc: '总工作集 82.3 MB。两个 cmd 会话加一个 clangd。' },
        big: { num: 115, label: '总工作集', priv: 115, shared: 0, total: true,
            desc: '50 MB 的文本文件，约 230 毫秒打开。超过 20 MB 会关掉语法分析，只保留编辑。' }
    };
    var CELLS = 160;

    function initMemory() {
        var seg = doc.getElementById('memSeg');
        var box = doc.getElementById('memCells');
        if (!seg || !box) return;

        var num = doc.getElementById('memNum');
        var label = doc.getElementById('memLabel');
        var desc = doc.getElementById('memDesc');
        var legend = box.parentNode.querySelector('.cells__legend');
        var buttons = seg.querySelectorAll('.seg__btn');
        var cells = [];
        var shown = MEMORY.idle;

        for (var i = 0; i < CELLS; i++) {
            var cell = doc.createElement('i');
            cell.style.setProperty('--k', i);
            box.appendChild(cell);
            cells.push(cell);
        }

        function fmt(n) { return String(Math.round(n * 10) / 10); }

        function count(from, to) {
            if (reduceMotion || from === to) { num.textContent = fmt(to); return; }
            var start = performance.now(), span = 560;
            (function step(now) {
                var p = Math.min(1, (now - start) / span);
                num.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(step);
            })(start);
        }

        function paint(state) {
            var priv = Math.round(state.priv), both = Math.round(state.priv + state.shared);
            for (var k = 0; k < cells.length; k++) {
                var cls = '';
                if (k < priv) cls = state.total ? 'k-total' : 'k-private';
                else if (k < both) cls = 'k-shared';
                cells[k].className = cls;
            }
            legend.children[0].lastChild.textContent = state.total ? '总工作集' : '私有工作集';
            legend.children[0].firstChild.className = state.total ? 'k-total' : 'k-private';
            legend.children[1].hidden = state.total;
            label.textContent = state.label;
            desc.textContent = state.desc;
            count(shown.num, state.num);
            shown = state;
        }

        seg.addEventListener('click', function (ev) {
            var button = ev.target.closest('.seg__btn');
            if (!button) return;
            var state = MEMORY[button.getAttribute('data-state')];
            if (!state || state === shown) return;
            for (var k = 0; k < buttons.length; k++) {
                var on = buttons[k] === button;
                buttons[k].classList.toggle('is-active', on);
                buttons[k].setAttribute('aria-pressed', on ? 'true' : 'false');
            }
            paint(state);
        });

        paint(MEMORY.idle);
    }

    /* ───────────────────────────── 6 能力演示台 ───────────────────────────── */
    function initStage() {
        var tabs = Array.prototype.slice.call(doc.querySelectorAll('.stage__tab'));
        if (!tabs.length) return;
        var panels = tabs.map(function (tab) { return doc.getElementById(tab.getAttribute('aria-controls')); });

        function select(index, focus) {
            tabs.forEach(function (tab, k) {
                var on = k === index;
                tab.classList.toggle('is-active', on);
                tab.setAttribute('aria-selected', on ? 'true' : 'false');
                tab.tabIndex = on ? 0 : -1;
                panels[k].hidden = !on;
                panels[k].classList.toggle('is-active', on);   // 加上这个类，演示动画才从头播
            });
            if (focus) tabs[index].focus();
        }

        tabs.forEach(function (tab, index) {
            tab.addEventListener('click', function () { select(index); });
            tab.addEventListener('keydown', function (ev) {
                var next = null;
                if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') next = (index + 1) % tabs.length;
                else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
                else if (ev.key === 'Home') next = 0;
                else if (ev.key === 'End') next = tabs.length - 1;
                if (next === null) return;
                ev.preventDefault();
                select(next, true);
            });
        });

        select(0);
    }

    /* ───────────────────────────── 7 导航、入场、复制 ───────────────────────────── */
    function initNav() {
        var nav = doc.getElementById('nav');
        var toggle = doc.getElementById('navToggle');
        var links = doc.getElementById('navLinks');
        var dusk = doc.querySelector('.dusk');
        if (!nav) return;

        function closeMenu() {
            links.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', '展开导航');
        }
        toggle.addEventListener('click', function () {
            var open = links.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? '收起导航' : '展开导航');
        });
        links.addEventListener('click', function (ev) {
            if (ev.target.closest('a')) closeMenu();
        });
        doc.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') closeMenu();
        });

        // 滚过首屏给导航加底色；滚到入夜那一段换成深色
        function onScroll() {
            nav.classList.toggle('is-scrolled', window.scrollY > 8);
            if (dusk) {
                var box = dusk.getBoundingClientRect();
                nav.classList.toggle('is-night', box.top + box.height * 0.5 <= 40);
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        if (!('IntersectionObserver' in window)) return;
        var anchors = links.querySelectorAll('a');
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                for (var i = 0; i < anchors.length; i++) {
                    anchors[i].classList.toggle('is-active', anchors[i].getAttribute('href') === '#' + entry.target.id);
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        ['memory', 'features', 'story', 'kanade', 'build'].forEach(function (id) {
            var section = doc.getElementById(id);
            if (section) observer.observe(section);
        });
    }

    function initReveal() {
        var targets = doc.querySelectorAll('[data-reveal]');
        if (!('IntersectionObserver' in window) || reduceMotion) {
            for (var i = 0; i < targets.length; i++) targets[i].classList.add('is-in');
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                observer.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
        for (var k = 0; k < targets.length; k++) observer.observe(targets[k]);
    }

    function initCopy() {
        var button = doc.getElementById('copyBtn');
        var pre = doc.getElementById('cmdText');
        if (!button || !pre) return;

        function done() {
            button.textContent = '已复制';
            button.classList.add('is-done');
            setTimeout(function () {
                button.textContent = '复制';
                button.classList.remove('is-done');
            }, 1600);
        }
        function fallback(text) {
            var field = doc.createElement('textarea');
            field.value = text;
            field.setAttribute('readonly', '');
            field.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
            doc.body.appendChild(field);
            field.select();
            try { doc.execCommand('copy'); done(); } catch (err) { button.textContent = '请手动复制'; }
            doc.body.removeChild(field);
        }

        button.addEventListener('click', function () {
            var text = pre.textContent.replace(/^\s+|\s+$/g, '');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done, function () { fallback(text); });
            } else {
                fallback(text);
            }
        });
    }

    function initDownload() {
        if (!DOWNLOAD_URL) return;                               // 没填直链：按钮已经指向仓库
        var links = doc.querySelectorAll('[data-download]');
        for (var i = 0; i < links.length; i++) {
            links[i].href = DOWNLOAD_URL;
            var label = links[i].querySelector('[data-download-label]');
            if (label) label.textContent = '下载 NightCode';
        }
    }

    initEditor();
    initMemory();
    initStage();
    initNav();
    initReveal();
    initCopy();
    initDownload();
})();
