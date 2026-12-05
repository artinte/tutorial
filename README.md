# Tutorial Studio 教程中心

## 在线访问

- [教程中心](https://artinte.github.io/tutorial/)
- [Python 快速入门](https://makevideowithhtml.top/tutorial/html/python_quick_start/index.html)
- [深度学习基础](https://makevideowithhtml.top/tutorial/html/deep_learning_fundamentals/index.html)
- [在线编辑器](https://makevideowithhtml.top)


## 目录结构

```
index.html                     教程中心首页
css/tutorial.css               首页样式
js/tutorial.js                 首页课程数据与筛选

css/shared/                    ★ 共享样式
    content_kit.css            正文样式（代码块、练习、提示、结构图……）
    reader.css                 目录 / 进度 / 上下节导航

js/shared/                     ★ 共享模块
    content_blocks.js          内容构造器（课程的「词汇表」）
    content_renderer.js        正文渲染与交互（复制、运行、动画、编号）
    course_reader.js           目录、编号、进度、上下节、路由回调

js/utils/html_escape.js        统一转义

js/python_quick_start/         Python 课程
    chapters.js                课程元数据 + 15 章汇总 + 统计
    chapter01.js               第 01 章：元数据 + 汇总 16 个小节
    chapter01/                 第 01 章的分节文件
    chapter02.js … chapter15.js 各章元数据与小节汇总入口
    chapter02/ … chapter15/    各章分节内容（每节一个文件）
    chapter13/index.js         第 13 章分节导出索引
    chapter14/index.js         第 14 章分节导出索引
    chapter15/index.js         第 15 章分节导出索引
    introduction.js            课程前言
    python_quick_start.js      页面引擎（运行环境、AI 助手、首页）

js/deep_learning_fundamentals/ 深度学习课程
    chapters.js                13 章内容（使用同一套构造器）
    deep_learning_fundamentals.js  页面引擎
    neural_training_visual.js  首页主视觉动画

html/                          两个课程页面
scripts/                       自检脚本（见文末）
```


## 共享模块：内容只写数据，不写 HTML / CSS

两门课使用同一套内容定义与同一套样式。新增内容时只写数据：

```js
import {
    lesson, paragraph, heading, code, practice,
    thinking, note, callout, concepts, checklist, image
} from "../shared/content_blocks.js";

export const chapter16 = {
    id: "chapter-16",
    number: "16",
    title: "……",
    description: "……",
    sections: [
        lesson(
            "py-16-01",
            "小节标题",
            "小节导语",
            [
                paragraph("正文段落。"),
                heading("小标题（编号由渲染器自动生成）"),
                code(`print("hi")`, "代码标题", "python"),
                practice("练习标题", "练习说明", `print("起点")`),
                note("注意", "提示内容"),
                concepts(["概念 A", "概念 B"])
            ]
        )
    ]
};
```

要点：

- `code(content, title, language)` 的代码正文统一使用 `content` 字段。
- 只有 `language === "python"` 且课程接入了运行环境时才显示「运行代码」。
- 正文里的普通内容（段落、练习、提示、概念）只写数据，不写 HTML。
- 练习是一张卡片，`starterCode` 直接渲染成卡片内部的代码区（不再套一层代码卡片）。
  传 `answer` 就会出现「显示答案」按钮，答案默认隐藏：

```js
practice(
    "练习 1：第一次运行 Python",
    "修改下面的程序，让它输出你的姓名……",
    `print("姓名：")`,
    { answer: `print("姓名：Alice")` }
)
```


## 章节内容规范

第一章保留了较早整理的对象式小节格式，可作为内容组织与视觉密度的参考；后续章节逐步采用共享 `lesson()` 构造器和独立分节文件。新增内容优先使用当前共享构造器，不要为了复刻旧格式而绕开内容组件。

### 1. 新小节的基本结构

```js
import {
    lesson, paragraph, heading, code, practice,
    thinking, note, callout, concepts, checklist
} from "../../shared/content_blocks.js";

export const py_16_01 = lesson(
    "py-16-01",
    "小节标题",
    "一句话说明本节学什么。",
    [
        paragraph("先说明问题与使用场景。"),
        heading("核心概念"),
        code('print("Hello, Python")', "运行示例", "python"),
        practice("练习标题", "练习说明", 'print("从这里开始")')
    ]
);

py_16_01.outcomes = [
    "编写并运行一个完成指定任务的程序",
    "解释关键语法或 API 在本例中的作用"
];
```

新小节应包含稳定的 `id`、清晰的 `title`、具体的 `description`、正文 `content` 和可验证的 `outcomes`。旧章节中的 `objectives` 格式仍由阅读器兼容，不要求为统一字段而机械改写历史内容。

### 2. 每种内容块只有一个字段名

| 块类型 | 正文用 | 说明用 |
| --- | --- | --- |
| `paragraph` / `heading` | `text` | — |
| `code` | `content` | `title` + `language` |
| `callout` / `note` / `attention` | `content` | `title` |
| `thinking` | `description` | `title` |
| `practice` | `starterCode` + `answer` | `description` |
| `image` | `html` + `css` | `title` / `caption` |

渲染器能兼容旧写法（`text` / `description` 混用），但**新内容请按上表写**。

### 3. 练习标题清晰、编号不冲突

正式练习使用 `练习 N：xxxx` 的标题格式。编号应在对应章节内保持清晰、连续，不要把多个课程或不同章节的练习合并成同一个编号序列。「小练习」「最终挑战」「挑战升级」等非编号任务可使用描述性标题。

### 4. 起始代码不能把答案给出去

`starterCode` 只放**数据**和**分步提示**，把真正的逻辑留给学习者：

```js
starterCode: `text = "level"

# 一、用切片 [::-1] 把 text 反转，存进 reversed_text
# 二、输出原字符串和反转后的字符串
`,
answer: `text = "level"
reversed_text = text[::-1]
print("原字符串：", text)
print("反转后的字符串：", reversed_text)`
```

例外：「加注释」和「观察并判断」这两类练习，起始代码本来就是被处理／被观察的对象，可以一致。

### 5. heading 不要写 level

小标题编号由渲染器按出现顺序生成（1.1.1、1.1.2…），`level` 字段不参与任何逻辑，
写了只会让人误以为有层级。统一不写。

### 6. 动画的样式跟着内容走，不抽到共享样式

动画写成 `html` / `css` / `js` 三个内联字段，放在内容文件里：

```js
animation({
    title: "17 ÷ 5 到底发生了什么？",
    duration: 2200,
    html: `<div class="division-animation">...</div>`,
    css: `.division-animation { ... }`,
    js: `const root = animationRoot; ...`
});
```

动画几乎都是一次性的，抽到 `css/shared/` 只会越堆越多，改一个动画还得跨文件对照。

判断标准：

- **会被多个章节复用** → 抽到 `css/shared/`
- **只在一个地方出现** → 跟着内容走（动画、一次性图形）

### 7. 自检

```bash
node scripts/verify_template.mjs          # 只检查第一章（模板基准）
# verify_template 仅检查第一章的旧式模板基准；全课程由 npm run verify 检查
```

- **图形（图片 / 结构图）用 HTML + CSS 写**：`image(title, html, caption)` 的第二个参数就是图形本身，
  渲染器只负责加统一外框（标题、留白、圆角），图形内部的类名与布局完全由内容决定。
  样式可以写在 `css/shared/diagram/` 下（推荐，按图解主题分文件），
  也可以直接放在 block 的 `css` 字段里（少量一次性图形）：

```js
image("Python 的三层工具世界", `
    <div class="stdlib-layer-diagram">
        <div class="stdlib-layer">你的程序</div>
        <div class="stdlib-arrow">↓</div>
        <div class="stdlib-layer stdlib-highlight">Python 标准库</div>
    </div>
`);
```

> 只有 `image` 这一种类型，没有 `diagram`。
> `css/shared/diagram/` 目录放的是图解的**样式**，和内容类型无关。

`css/shared/diagram/base.css` 里已经有一套通用图元可以直接用：
`.diagram-row` `.diagram-flow` `.diagram-column` `.diagram-stack` `.diagram-grid`
`.diagram-box` `.diagram-node` `.diagram-arrow` `.diagram-table` `.diagram-tags` `.highlight`，
以及主题变量 `--dg-accent` `--dg-surface` `--dg-border` `--dg-text` `--dg-mono` 等。

图解样式按**图解主题**拆分（不是按章节号），新增时补在对应主题的文件里，
写完跑一次覆盖检查（见文末自检脚本）：

```
css/shared/diagram.css                  索引（@import 汇总，页面只引用这一个）
css/shared/diagram/base.css             设计变量 + 通用图元
css/shared/diagram/data-structures.css  数据结构：索引、切片、字典、集合、树、对照表
css/shared/diagram/text-and-strings.css 文本：字符串索引、split/join、词频、两遍扫描
css/shared/diagram/modules-and-packages.css  模块、包、namespace、虚拟环境、项目结构
css/shared/diagram/standard-library.css      标准库：分层、地图、文件树、抽象层级
css/shared/diagram/files-and-data.css        文件与数据：编码、JSON、CSV、MNIST
css/shared/diagram/errors-and-debugging.css  异常、traceback、调试器、日志、冰山
```

图解的类名是各图自带的（`.tree-node`、`.stdlib-layer`、`.mnist-pixel-grid`……），
所以按"图解讲什么"归类，而不是按它出现在哪一章。

动画**不抽到共享样式**：`animation` block 的 `html` / `css` / `js` 直接内联在内容文件里，
就是动画自己的舞台，不参与页面样式。

这条是刻意的决定，不是偷懒。动画几乎都是一次性的（每张图只在一个小节出现），
抽到共享目录只会让 `css/shared/` 越堆越多，而且改一个动画要跨文件对照。
放在内容旁边，改的时候一眼能看全。同理，少数一次性的图形也用 `image` 的 `css` 字段内联。

判断标准很简单：

- **会被多个章节复用** → 抽到 `css/shared/`（正文样式、图解图元）
- **只在一个地方出现** → 跟着内容走（动画、一次性图形）

所有章节文件都直接从 `js/shared/content_blocks.js` 导入构造器，没有中间转发层。


## 编号规则

目录与正文的编号都由共享模块生成，内容里不手写编号：

| 层级 | 编号 | 出现位置 |
| --- | --- | --- |
| 章节 | `1` | 左侧目录 |
| 小节 | `1.1` | 左侧目录 + 正文标题 |
| 正文小标题 | `1.1.1` | 右侧正文 |

因此调整章节顺序或增删小节后，编号会自动跟着变。


## 页面分工

- 首页（`index.html`）：课程筛选与入口。
- 课程首页：每个课程保留自己的视觉风格（深色渐变主视觉 / Python 蓝），
  只复用正文与目录模块。
- 阅读界面：左侧目录（章节 1 → 小节 1.1），右侧正文（小标题 1.1.1），
  底部上下节导航与完成标记。

深度学习课程的小节直接由共享阅读器渲染，不再依赖逐节手写的静态 HTML。


## 运行

在仓库根目录启动静态服务器：

```bash
python -m http.server 8000
```

Windows PowerShell：

```powershell
py -m http.server 8000
```

然后打开 <http://localhost:8000/>。

不要直接双击 `index.html` 用 `file://` 打开，页面使用 JavaScript 模块，必须通过 HTTP 访问。

### 关于在线运行与 AI 助手

`js/python_quick_start/python_quick_start.js` 会请求两个接口：

- `POST /api/python/run` —— 运行 Python 代码
- `POST /api/ai/chat` —— AI 学习助手

这两个接口不在本仓库中。只用 `python -m http.server` 启动时，页面本身可以正常浏览，
但「运行代码」和「学习助手」会提示无法连接服务器。部署时需要由后端提供这两个接口。


## 自检脚本

修改内容或样式后，可以运行以下脚本检查（需要 Node.js 18+）：

```bash
npm run verify                   # 一次运行全部质量门禁（CI 与本地相同）
node scripts/verify_course.mjs    # 课程数据：代码块正文、渲染、学习成果、编号
node scripts/verify_reader.mjs    # 阅读器：目录编号、全部小节打开、进度、上下节、旧进度兼容
node scripts/verify_pages.mjs     # 页面接线：资源路径、DOM id、模块 import、废弃引用
node scripts/verify_runtime.mjs   # 运行时冒烟：用 DOM 桩执行两门课的页面引擎
node scripts/verify_diagrams.mjs  # 图解样式覆盖：内容里用到的每个类名是否都有 CSS
node scripts/verify_syntax.mjs    # 内容模块真实导入、引号与空段落检查
node scripts/verify_kit.mjs       # 内容组件：块类名样式、练习与输出框约定
node scripts/verify_template.mjs  # 第一章旧式模板基准检查
```

`verify_diagrams.mjs` 加 `--detail` 会列出每章缺哪些类名，
加 `--css=<文件>` 可以只检查某个样式表（分章编写时自检用）。

`verify_syntax.mjs` 专门盯一类很难发现的问题：**`node --check`
对 ESM 文件并不可靠**。曾经发生过中文段落里混进半角双引号，
中文被当成标识符，模块根本无法加载，但 `node --check` 依然显示通过。
只有真正 `import()` 才会暴露。这个脚本还会顺带检查内容里是否有空段落。

`npm run verify` 已串联上述检查，并由 GitHub Actions 在每次推送时执行。它验证 JavaScript 模块、页面运行时与课程内容结构，但不会执行课程代码块里的 Python 程序；涉及 NumPy、PyTorch、文件系统或第三方依赖的示例，仍需在相应 Python 环境中单独运行验收。

全部脚本通过后再提交，可以避免出现「链接指向不存在的页面」
「代码块渲染为空」「图解没有样式」「DOM 元素改名导致脚本失效」
「内容写坏导致整章无法加载」这类问题。
