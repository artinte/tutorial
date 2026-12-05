# 开发与提交前检查

本仓库使用统一质量门禁，避免章节代码、共享模块和静态资源引用错误进入主分支。

## 首次安装

```bash
npm install
```

安装依赖时会初始化 Husky。之后每次执行 `git commit`，都会自动运行完整检查；检查失败时 Git 会阻止提交。

## 手动运行

```bash
npm run verify
```

## 检查范围

- JavaScript 语法：扫描仓库全部 JS / MJS 文件。
- 模块路径：检查相对 import、动态 import 和 re-export 的目标文件。
- 导出符号：检查命名导入和默认导入是否由目标模块真实导出。
- 未定义变量：使用 ESLint `no-undef` 检查 JS 源码。
- 静态资源：检查 HTML 的 src / href / poster / srcset、CSS 的 url() / @import，以及 JS 中 `new URL(..., import.meta.url)` 的本地资源。
- JSON：解析仓库内全部 JSON 文件，检查格式错误。
- 课程渲染：继续运行既有课程结构、内容块和渲染检查。

错误会输出文件路径、行号和具体原因。

## GitHub Actions

推送到 `develop` 或向 `develop` 提交 Pull Request 时，GitHub Actions 会运行同一套 `npm run verify`。本地钩子和 CI 共用检查入口，避免两套规则产生偏差。
