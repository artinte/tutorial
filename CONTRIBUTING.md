# 开发与提交前检查

本仓库使用统一质量门禁，覆盖两门课程的数据结构、页面接线、阅读器、运行时和共享内容样式，避免章节内容与页面实现脱节。

## 首次安装

```bash
npm install
```

安装依赖时会初始化 Husky。之后每次执行 `git commit`，都会自动运行 `npm run verify`；检查失败时 Git 会阻止提交。

## 手动运行

```bash
npm run verify
```

该命令与 GitHub Actions 使用同一入口，依次执行：

1. `verify_project.mjs`：JavaScript 语法、模块路径、导出符号、未定义变量、HTML/CSS/JSON 与静态资源引用。
2. `verify_course.mjs`：Python 快速入门和深度学习基础的课程结构、内容块、学习成果、唯一 ID 与渲染。
3. `verify_reader.mjs`：两门课程的目录编号、所有小节打开、正文编号、进度持久化、上下节导航和旧进度兼容。
4. `verify_pages.mjs`：页面资源、DOM 引用、模块 import 和废弃元素引用。
5. `verify_runtime.mjs`：使用 DOM 桩实际启动两门课程页面，验证首页、阅读器与页面切换。
6. `verify_diagrams.mjs`：课程图解使用的 CSS 类名是否都有样式。
7. `verify_syntax.mjs`：内容模块真实导入、可疑引号和空段落/标题。
8. `verify_kit.mjs`：共享内容块渲染、CSS 类名、练习按钮和输出框约定。
9. `verify_template.mjs`：第一章旧式对象模板的基准规范。它不是全课程统一格式检查；后续章节由课程结构检查覆盖。

## GitHub Actions

推送到 `develop` 或向 `develop` 提交 Pull Request 时，GitHub Actions 会运行 `npm run verify`。本地提交钩子与 CI 共用同一检查入口。

## Python 示例的额外验收

上述自动检查会验证课程代码块有内容、课程模块可导入、页面可渲染，但**不会执行正文中的 Python 代码**。涉及 NumPy、PyTorch、Matplotlib、文件读写或第三方依赖的示例，应在对应 Python 版本和依赖环境中运行；综合项目还应按章节说明完成端到端测试。
