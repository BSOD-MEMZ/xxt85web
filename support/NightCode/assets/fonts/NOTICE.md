# 图标字体

两份字体都是从 VS Code 的字体裁剪出来的子集，只保留 `support/NightCode` 用到的字形：

- `codicon-subset.woff2`：源文件 `codicon.ttf`（VS Code 的 `@vscode/codicons`，MIT）。
  保留 30 个字形：`plus` EA60、`lightbulb` EA61、`source-control` EA68、`warning` EA6C、
  `search` EA6D、`edit` EA73、`close` EA76、`sync` EA77、`trash` EA81、`folder` EA83、
  `terminal` EA85、`error` EA87、`check` EAB2、`chevron-down` EAB4、`chevron-right` EAB6、
  `caption-close` EAB8、`caption-maximize` EAB9、`caption-minimize` EABA、`files` EAF0、
  `folder-opened` EAF7、`play` EB2C、`plug` EB2D、`screen-full` EB4C、`settings` EB51、
  `debug-console` EB9B、`output` EB9D、`terminal-cmd` EBC4、`chat-sparkle` EC4F、
  `cursor` EC5C、`git-branch` EC6F。
- `seti-subset.woff2`：源文件 `seti.ttf`（VS Code 的 `extensions/theme-seti`，MIT）。
  保留 5 个字形：`cpp` E01A、`html` E048、`json` E055、`markdown` E060、`windows` E0A2。

页面用 `style.css` 里的 `.ci-*` 类引用这些码点；颜色对 codicon 走主题令牌，对 seti 取
`vs-seti-icon-theme.json` 的 `fontColor`。加图标时先在源字体里确认码点，重新做子集后再改
CSS，不要改回 PNG。

## 许可

来源：<https://github.com/microsoft/vscode>（`@vscode/codicons` 与 `extensions/theme-seti`）

```
Copyright (c) Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
