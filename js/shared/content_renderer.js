/* =========================================================
   SHARED · 教程内容渲染器
   content_renderer.js
   ---------------------------------------------------------
   输入：content block 数组
   输出：HTML 字符串

   设计原则：

   1. 正文只写数据；只有图形（image）和动画（animation）
      需要内容自己提供 HTML / CSS。
   2. 渲染结果只使用 ck- 前缀的类名，
      因此两门课可以共用样式，互不污染。
   3. 旧字段（code / text / description）在这里统一归一化，
      旧内容不需要改一行就能正确显示。

   编号规则：

       chapter   1
       section   1.1
       heading   1.1.1、1.1.2 ……

   编号由这里生成，不写死在课程内容里。
========================================================= */

import {
    escapeHTML
} from "../utils/html_escape.js";


/* =========================================================
   动画注册表
   ---------------------------------------------------------
   动画的 js 需要被执行，因此渲染时把原始 block 存起来，
   播放时按 id 取回。每次渲染新小节前调用
   resetAnimationRegistry() 清空，避免跨小节残留。
========================================================= */

const animationRegistry = new Map();


export function resetAnimationRegistry() {
    animationRegistry.clear();
}


/* =========================================================
   类型归一化
   ---------------------------------------------------------
   把历史上出现过的写法统一成一种：

       think            → thinking
       "code" + code:   → content:
       无 type + text   → paragraph
========================================================= */

const TYPE_ALIASES = {
    think: "thinking",
    quote: "paragraph",
    text: "paragraph",
    tip: "note",
    figure: "image"
};


function normalizeType(type) {
    return TYPE_ALIASES[type] || type || "paragraph";
}


function pickContent(block) {
    return (
        block.content ??
        block.code ??
        block.text ??
        block.description ??
        ""
    );
}


function normalizeBlock(block) {
    if (block === null || block === undefined) {
        return null;
    }

    if (typeof block === "string") {
        return {
            type: "paragraph",
            text: block
        };
    }

    if (typeof block !== "object") {
        return null;
    }

    const type = normalizeType(block.type);

    const normalized = {
        ...block,
        type
    };

    switch (type) {
        case "code":
            normalized.content = pickContent(block);
            normalized.language = block.language || "python";
            break;

        case "note":
        case "callout":
        case "attention":
            normalized.content = pickContent(block);
            break;

        case "practice":
            normalized.description = pickContent(block);
            normalized.starterCode = block.starterCode || "";
            break;

        case "paragraph":
        case "heading":
            normalized.text = block.text ?? block.content ?? "";
            break;

        case "formula":
            // 新版公式块使用 latex；兼容旧内容中的 text / content 字段。
            normalized.text = block.latex ?? block.text ?? block.content ?? "";
            normalized.explanation = block.explanation ?? "";
            break;

        case "thinking":
            normalized.description =
                block.description ?? block.text ?? "";
            break;

        case "image":
        case "figure":
            /*
             * 图片和结构图已经合并成同一个模块，
             * 旧字段名在这里兜住，内容不必改。
             */

            normalized.caption =
                block.caption ?? block.description ?? "";
            normalized.title = block.title || "";
            break;

        default:
            break;
    }

    return normalized;
}


/* =========================================================
   基础工具
========================================================= */

function attr(value) {
    return escapeHTML(value);
}


function renderListItems(items, ordered = false) {
    if (!Array.isArray(items) || items.length === 0) {
        return "";
    }

    const tag = ordered ? "ol" : "ul";

    return `
        <${tag} class="ck-list">
            ${items.map(item => {

        /*
         * item 可以是字符串，
         * 也可以是 { title, text }。
         */

        if (item && typeof item === "object") {
            const title = item.title || "";
            const text = item.text || item.detail || "";

            return `
                        <li>
                            ${title
                    ? `<strong>${attr(title)}</strong>`
                    : ""
                }
                            ${text
                    ? `<span>${inlineText(text)}</span>`
                    : ""
                }
                        </li>
                    `;
        }

        return `<li>${inlineText(item)}</li>`;

    }).join("")}
        </${tag}>
    `;
}


/* =========================================================
   Paragraph
========================================================= */

function renderParagraph(block) {
    return `
        <p class="ck-para">
            ${inlineText(block.text)}
        </p>
    `;
}


/* =========================================================
   行内内容
   ---------------------------------------------------------
   正文里有两类东西需要特殊处理：

   1. 链接：  [Python 官方文档](https://docs.python.org/)
   2. 代码：
      反引号显式标记   `name`
      函数调用         print()、print("10")、str(age)
      赋值语句         name = "Alice"、step = 2

   代码识别只认 ASCII 片段，遇到中文标点会自动停下，
   不会把后面的叙述文字一起吞掉。
========================================================= */

const INLINE_PATTERN = new RegExp(
    [
        /* 1. 链接（必须 http/https，避免误伤普通方括号） */
        "\\[([^\\]\\n]+)\\]\\((https?://[^)\\s]+)\\)",

        /* 2. 反引号：任意内容 */
        "`([^`]+)`",

        /* 3. 函数调用：允许括号里有参数，但不跨行、不嵌套 */
        "\\b([A-Za-z_][A-Za-z0-9_]*\\([^()\\n]{0,60}\\))",

        /* 4. 赋值：右边是引号字符串、数字或简单运算 */
        "\\b([A-Za-z_][A-Za-z0-9_]*\\s*=\\s*" +
        "(?:\"[^\"\\n]*\"|'[^'\\n]*'" +
        "|[A-Za-z0-9_.]+(?:\\s*[+\\-*/]\\s*[A-Za-z0-9_.]+)*" +
        "(?:\\s*,\\s*[A-Za-z0-9_.]+)*))"
    ].join("|"),
    "g"
);


export function inlineText(value) {

    const raw = String(value ?? "");

    let html = "";
    let lastIndex = 0;

    for (const match of raw.matchAll(INLINE_PATTERN)) {

        html += escapeHTML(raw.slice(lastIndex, match.index));

        if (match[1] && match[2]) {

            /* 链接 */

            html +=
                `<a class="ck-link" href="${escapeHTML(match[2])}"` +
                ` target="_blank" rel="noopener noreferrer">` +
                `${escapeHTML(match[1])}</a>`;

        } else {

            /* 其余三个分组都是代码 */

            const token = match[3] ?? match[4] ?? match[5] ?? "";

            html += `<code class="ck-inline">${escapeHTML(token)}</code>`;
        }

        lastIndex = match.index + match[0].length;
    }

    html += escapeHTML(raw.slice(lastIndex));

    return html;
}


/* =========================================================
   Heading（自动编号）
========================================================= */

function renderHeading(block, ctx) {
    const numbered = block.numbering !== false;
    if (numbered) ctx.headingIndex += 1;

    const number = numbered
        ? (ctx.sectionNumber ? `${ctx.sectionNumber}.${ctx.headingIndex}` : String(ctx.headingIndex))
        : "";
    const id = numbered ? `ck-h-${ctx.chapterNumber}-${ctx.sectionNumber}-${ctx.headingIndex}` : "";

    const tag = numbered ? "h2" : "h3";
    const hierarchyClass = numbered ? "ck-heading-major" : "ck-heading-minor";

    // 正文标题由阅读器统一自动编号；清理内容中遗留的中文手工序号，避免出现“1.5.2.2 二、……”。
    const headingText = numbered
        ? String(block.text ?? "").replace(/^(?:[一二三四五六七八九十百]+、|（[一二三四五六七八九十百]+）)\s*/, "")
        : String(block.text ?? "");

    return `
        <${tag} class="ck-heading ${hierarchyClass}" ${id ? `id="${attr(id)}"` : ""} ${numbered ? `data-ck-heading-number="${attr(number)}"` : ""}>
            ${numbered ? `<span class="ck-heading-number">${attr(number)}</span>` : ""}
            <span class="ck-heading-text">${attr(headingText)}</span>
        </${tag}>
    `;
}


/* =========================================================
   Code
========================================================= */

function isRunnableCode(block, ctx) {
    if (ctx.runCode === false) {
        return false;
    }

    if (block.runnable === false) {
        return false;
    }

    return (block.language || "python") === "python";
}


function renderCode(block, ctx) {
    const runnable = isRunnableCode(block, ctx);

    const language =
        block.language || "python";

    const title =
        block.title || "示例代码";

    return `
        <div class="ck-block ck-code" data-ck-code>

            <div class="ck-code-head">

                <span class="ck-code-title">
                    ${attr(title)}
                </span>

                <span class="ck-code-lang">
                    ${attr(language)}
                </span>

            </div>


            <div class="ck-code-body">

                <div
                    class="ck-code-gutter"
                    data-ck-gutter
                    aria-hidden="true"
                >${lineNumbers(block.content)}</div>

                <textarea
                    class="ck-code-editor"
                    spellcheck="false"
                    autocomplete="off"
                    autocapitalize="off"
                    autocorrect="off"
                    aria-label="${attr(title)}"
                >${attr(block.content)}</textarea>

            </div>


            <div class="ck-code-tools">

                ${runnable
            ? `
                        <button
                            type="button"
                            class="ck-btn ck-btn-primary"
                            data-ck-run
                        >
                            ▶ 运行代码
                        </button>
                    `
            : ""
        }

                <span class="ck-code-status" data-ck-status>
                    ${runnable ? "就绪" : "命令示例"}
                </span>

            </div>


            <pre
                class="ck-code-output"
                data-ck-output
                ${runnable ? "" : "hidden"}
            ></pre>

        </div>
    `;
}


/* =========================================================
   Practice
========================================================= */

/* =========================================================
   行号
   ---------------------------------------------------------
   给可编辑的代码区生成行号文本，配合 white-space: pre 显示。
========================================================= */

function lineNumbers(text) {

    const count = String(text || "").split("\n").length;

    return Array.from(
        { length: count },
        (_, index) => index + 1
    ).join("\n");
}


function renderPractice(block, ctx) {

    /*
     * 练习卡片的版式：
     *
     *   PRACTICE
     *   标题 / 说明 / 任务
     *   ── 代码编辑区（有 starterCode 时）
     *   [▶ 运行] [显示答案]        ← 按钮同一排，靠左
     *   ── 输出框（运行结果和参考答案共用）
     *
     * 答案存在 data-ck-answer 上，
     * 由 initContentInteractions 写进共用输出框。
     */

    const hasCode = Boolean(block.starterCode);

    const runnable = hasCode && ctx.runCode !== false;

    const hasAnswer = Boolean(block.answer);

    const editor = hasCode
        ? `
            <div class="ck-practice-code" data-ck-code>

                <div
                    class="ck-code-gutter"
                    data-ck-gutter
                    aria-hidden="true"
                >${lineNumbers(block.starterCode)}</div>

                <textarea
                    class="ck-code-editor ck-practice-editor"
                    spellcheck="false"
                    autocomplete="off"
                    autocapitalize="off"
                    autocorrect="off"
                    aria-label="${attr(block.title || "练习代码")}"
                >${attr(block.starterCode)}</textarea>

            </div>
          `
        : "";

    const actions = runnable || hasAnswer
        ? `
            <div class="ck-practice-actions">

                ${runnable
            ? `
                        <button
                            type="button"
                            class="ck-btn ck-btn-primary"
                            data-ck-run
                        >
                            ▶ 运行
                        </button>
                    `
            : ""
        }

                ${hasAnswer
            ? `
                        <button
                            type="button"
                            class="ck-btn ck-btn-ghost"
                            data-ck-reveal
                            aria-expanded="false"
                        >
                            显示答案
                        </button>
                    `
            : ""
        }

            </div>
          `
        : "";

    const output = runnable || hasAnswer
        ? `
            <pre
                class="ck-practice-output"
                data-ck-output
                hidden
            ></pre>
          `
        : "";

    return `
        <section
            class="ck-block ck-practice"
            data-ck-answer="${attr(block.answer || "")}"
        >

            <div class="ck-label">
                PRACTICE
            </div>

            <h3 class="ck-block-title">
                ${attr(block.title || "练习")}
            </h3>

            ${block.description
            ? `
                        <p class="ck-block-text">
                            ${inlineText(block.description)}
                        </p>
                    `
            : ""
        }

            ${renderListItems(block.tasks, true)}

            ${editor}

            ${block.hint
            ? `
                        <p class="ck-hint">
                            提示：${attr(block.hint)}
                        </p>
                    `
            : ""
        }

            ${actions}

            ${output}

        </section>
    `;
}
/* =========================================================
   Thinking
========================================================= */

function renderThinking(block, ctx) {
    const items =
        Array.isArray(block.items) && block.items.length
            ? renderListItems(block.items, true)
            : "";

    const description =
        Array.isArray(block.description)
            ? renderListItems(block.description, true)
            : block.description
                ? `
                    <p class="ck-block-text">
                        ${inlineText(block.description)}
                    </p>
                  `
                : "";

    return `
        <section class="ck-block ck-thinking">

            <div class="ck-label">
                THINK ABOUT IT
            </div>

            <h3 class="ck-block-title">
                ${attr(block.title || "想一想")}
            </h3>

            ${description}
            ${items}

        </section>
    `;
}


/* =========================================================
   Note / Callout / Attention
========================================================= */

function renderNote(block) {
    return `
        <aside class="ck-block ck-note">

            <div class="ck-label">
                NOTE
            </div>

            <h3 class="ck-block-title">
                ${attr(block.title || "注意")}
            </h3>

            <p class="ck-block-text">
                ${inlineText(block.content)}
            </p>

        </aside>
    `;
}


function renderCallout(block) {
    const variant =
        block.variant === "orange" || block.variant === "green"
            ? `ck-callout-${block.variant}`
            : "";

    return `
        <aside class="ck-block ck-callout ${variant}">

            <h3 class="ck-block-title">
                ${attr(block.title || "重点")}
            </h3>

            <p class="ck-block-text">
                ${inlineText(block.content)}
            </p>

            ${block.link?.url
            ? `
                        <a
                            class="ck-link"
                            href="${attr(block.link.url)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            ${attr(block.link.content || block.link.url)}
                            ↗
                        </a>
                    `
            : ""
        }

        </aside>
    `;
}


function renderAttention(block) {
    return `
        <aside class="ck-block ck-attention">

            <div class="ck-label">
                ATTENTION
            </div>

            <h3 class="ck-block-title">
                ${attr(block.title || "注意")}
            </h3>

            <p class="ck-block-text">
                ${inlineText(block.content)}
            </p>

        </aside>
    `;
}


/* =========================================================
   Concepts
========================================================= */

function renderConcepts(block) {
    const items = Array.isArray(block.items)
        ? block.items
        : [];

    if (items.length === 0) {
        return "";
    }

    return `
        <div class="ck-block ck-concepts">

            ${items.map(item => {

        if (item && typeof item === "object") {
            return `
                        <div class="ck-concept">

                            <strong>
                                ${attr(item.title || item.term || "")}
                            </strong>

                            <span>
                                ${inlineText(item.text || item.description || "")}
                            </span>

                        </div>
                    `;
        }

        return `
                    <div class="ck-concept">
                        <span>${inlineText(item)}</span>
                    </div>
                `;

    }).join("")}

        </div>
    `;
}


/* =========================================================
   Checklist
========================================================= */

function renderChecklist(block) {
    return `
        <div class="ck-block ck-checklist">

            <div class="ck-checklist-title">
                ${attr(block.title || "检查一下")}
            </div>

            ${(block.items || [])
            .map(item => `
                    <div class="ck-checklist-item">
                        <span class="ck-checklist-mark" aria-hidden="true">✓</span>
                        <span>${attr(item)}</span>
                    </div>
                `)
            .join("")}

        </div>
    `;
}


/* =========================================================
   Formula
========================================================= */

function renderFormula(block) {
    const formula = String(block.text ?? "").trim();
    const latex = `\\[ ${formula} \\]`;

    if (!formula) {
        return "";
    }

    return `
        <div class="ck-block ck-formula-block">
            <div
                class="ck-formula highlight-math"
                style="text-align: center; overflow-x: auto;"
                role="math"
                aria-label="数学公式"
            >
                ${attr(latex)}
            </div>
            ${block.explanation ? `<p class="ck-formula-explanation">${inlineText(block.explanation)}</p>` : ""}
        </div>
    `;
}

/* =========================================================
   List
========================================================= */

function renderListBlock(block) {
    return `
        <div class="ck-block ck-list-block">
            ${renderListItems(block.items, block.ordered)}
        </div>
    `;
}


function renderTableBlock(block) {
    const headers = Array.isArray(block.headers) ? block.headers : [];
    const rows = Array.isArray(block.rows) ? block.rows : [];
    const columnCount = Math.max(
        headers.length,
        ...rows.map(row => Array.isArray(row) ? row.length : 0),
        0
    );

    if (columnCount === 0) {
        return "";
    }

    const headerCells = Array.from({ length: columnCount }, (_, index) =>
        `<th scope="col">${inlineText(headers[index] ?? "")}</th>`
    ).join("");

    const bodyRows = rows.map(row => {
        const cells = Array.from({ length: columnCount }, (_, index) =>
            `<td>${inlineText(Array.isArray(row) ? row[index] ?? "" : "")}</td>`
        ).join("");
        return `<tr>${cells}</tr>`;
    }).join("");

    return `
        <div
            class="ck-block ck-table-wrap"
            role="region"
            aria-label="${attr(block.title || "数据表格")}"
            tabindex="0"
        >
            ${block.title ? `<div class="ck-table-title">${inlineText(block.title)}</div>` : ""}
            <table class="ck-table">
                <thead><tr>${headerCells}</tr></thead>
                <tbody>${bodyRows}</tbody>
            </table>
        </div>
    `;
}


/* =========================================================
   Figure（图片 / 图形）
   ---------------------------------------------------------
   一段自带 HTML + CSS 的静态图形，具体图形写在内容里。

   渲染器只负责统一外框：

       标题（可选，在上方）
       图形（自带 html + css）
       说明 / 图注（可选，在下方）

   .ck-diagram-raw 这个类名必须保留：
   css/shared/diagram/*.css 里的 517 条规则全部以它为作用域前缀。
========================================================= */

function renderFigure(block) {

    const title = block.title || "";

    /* diagram 用 description，image 用 caption，统一当作下方说明 */

    const caption = block.caption || block.description || "";

    const ariaLabel = block.alt || title || caption || "示意图";

    return `
        <figure class="ck-block ck-figure">

            ${title
            ? `
                        <figcaption class="ck-figure-title">
                            ${inlineText(title)}
                        </figcaption>
                    `
            : ""
        }

            <div
                class="ck-figure-visual ck-diagram-raw"
                role="img"
                aria-label="${attr(ariaLabel)}"
            >
                <style>${block.css || ""}</style>
                ${block.html || ""}
            </div>

            ${caption
            ? `
                        <figcaption class="ck-figure-caption">
                            ${inlineText(caption)}
                        </figcaption>
                    `
            : ""
        }

        </figure>
    `;
}


/* =========================================================
   Animation
========================================================= */

function renderAnimation(block) {
    const id =
        `ck-anim-${Math.random().toString(36).slice(2, 9)}`;

    animationRegistry.set(id, block);

    return `
        <div
            class="ck-block ck-animation"
            data-ck-animation="${attr(id)}"
        >

            ${block.title
            ? `
                        <div class="ck-animation-head">
                            <div class="ck-label">ANIMATION</div>
                            <h3 class="ck-block-title">
                                ${attr(block.title)}
                            </h3>
                        </div>
                    `
            : ""
        }

            <div class="ck-animation-stage">
                <style>${block.css || ""}</style>
                <div class="ck-animation-content">
                    ${block.html || ""}
                </div>
            </div>

            <div class="ck-animation-tools">
                <button
                    type="button"
                    class="ck-btn"
                    data-ck-play="${attr(id)}"
                >
                    ▶ 播放动画
                </button>
            </div>

        </div>
    `;
}


/* =========================================================
   单个 block 渲染
========================================================= */

export function renderBlock(rawBlock, ctx) {
    const block = normalizeBlock(rawBlock);

    if (!block) {
        return "";
    }

    switch (block.type) {
        case "html":
            return `<div class="ck-legacy-html">${block.html || ""}</div>`;

        case "paragraph":
            return renderParagraph(block);

        case "heading":
            return renderHeading(block, ctx);

        case "code":
            return renderCode(block, ctx);

        case "practice":
            return renderPractice(block, ctx);

        case "thinking":
            return renderThinking(block, ctx);

        case "note":
            return renderNote(block);

        case "callout":
            return renderCallout(block);

        case "attention":
            return renderAttention(block);

        case "concepts":
            return renderConcepts(block);

        case "checklist":
            return renderChecklist(block);

        case "formula":
            return renderFormula(block);

        case "list":
            return renderListBlock(block);

        case "table":
            return renderTableBlock(block);

        case "image":
        case "figure":
            return renderFigure(block);

        case "animation":
            return renderAnimation(block);

        default:
            /*
             * 未知类型不静默丢弃，
             * 在页面里保留一个可见提示，方便发现内容问题。
             */

            console.warn("[Content] 未知 block 类型：", block.type);

            return `
                <div class="ck-block ck-unknown">
                    未知内容类型：${attr(block.type)}
                </div>
            `;
    }
}


/* =========================================================
   渲染整篇内容
========================================================= */

export function createRenderContext(options = {}) {
    return {
        chapterNumber: options.chapterNumber || 1,
        sectionNumber: options.sectionNumber || "1",
        headingIndex: 0,
        runCode: options.runCode !== false
    };
}


export function renderBlocks(blocks, options = {}) {
    const ctx = createRenderContext(options);

    return (blocks || [])
        .map(block => renderBlock(block, ctx))
        .join("");
}


/* =========================================================
   小节文章
   ---------------------------------------------------------
   统一的小节版式：

       CHAPTER 1 · 1.1
       1.1  标题
       导语
       正文
========================================================= */

export function renderSectionArticle({
    chapter,
    section,
    chapterNumber,
    sectionNumber,
    runCode = true,
    objectives = []
}) {
    resetAnimationRegistry();

    const content = renderBlocks(
        section.content || [],
        {
            chapterNumber,
            sectionNumber,
            runCode
        }
    );

    return `
        <article class="ck-article" data-section-id="${attr(section.id)}">

            <header class="ck-article-head">

                <div class="ck-article-kicker">
                    CHAPTER ${attr(chapterNumber)}
                    <span>·</span>
                    ${attr(chapter.title || "")}
                </div>

                <h1 class="ck-article-title">
                    <span class="ck-article-number">
                        ${attr(sectionNumber)}
                    </span>
                    ${attr(section.title)}
                </h1>

                ${section.description || section.intro
            ? `
                            <p class="ck-article-intro">
                                ${attr(section.description || section.intro)}
                            </p>
                        `
            : ""
        }

                ${objectives.length
            ? `
                        <div class="ck-objectives">

                            <div class="ck-label">
                                LEARNING OBJECTIVES
                            </div>

                            ${renderListItems(objectives)}

                        </div>
                    `
            : ""
        }

            </header>

            <div class="ck-content">
                ${content}
            </div>

        </article>
    `;
}


/* =========================================================
   交互绑定
   ---------------------------------------------------------
   一次绑定，之后依赖事件委托，
   因此重新渲染内容不需要重新绑定。

   onRunCode(code, { output, status, button, block })
========================================================= */

export function initContentInteractions(root, options = {}) {

    if (!root || root.dataset.ckBound === "true") {
        return;
    }

    root.dataset.ckBound = "true";


    root.addEventListener("click", event => {

        /* -----------------------------------------------
           运行代码
        ----------------------------------------------- */

        const runButton =
            event.target.closest("[data-ck-run]");

        if (runButton) {

            /*
             * 练习卡片里，输出框在代码区之后、按钮所在的那一层，
             * 所以以 .ck-practice 为范围查找；
             * 普通代码块则回退到 [data-ck-code]。
             */

            const practice =
                runButton.closest(".ck-practice");

            const scope =
                practice || runButton.closest("[data-ck-code]");

            const editor =
                scope?.querySelector(".ck-code-editor");

            const output =
                scope?.querySelector("[data-ck-output]");

            const status =
                scope?.querySelector("[data-ck-status]");

            if (!editor || !output) {
                return;
            }

            /*
             * 输出框被参考答案占用时，运行结果要顶掉它，
             * 顺便把按钮文字复原。
             */

            const reveal =
                practice?.querySelector("[data-ck-reveal]");

            if (reveal) {
                reveal.textContent = "显示答案";
                reveal.dataset.revealState = "";
                reveal.setAttribute("aria-expanded", "false");
            }

            output.hidden = false;

            if (typeof options.onRunCode === "function") {
                options.onRunCode(editor.value, {
                    output,
                    status,
                    button: runButton,
                    block: practice || runButton.closest("[data-ck-code]")
                });
            } else if (status) {
                status.textContent = "当前课程未接入运行环境";
            }

            return;
        }


        /* -----------------------------------------------
           显示 / 隐藏答案（写入共用输出框）
        ----------------------------------------------- */

        const revealButton =
            event.target.closest("[data-ck-reveal]");

        if (revealButton) {

            const practice =
                revealButton.closest(".ck-practice");

            const output =
                practice?.querySelector("[data-ck-output]");

            const answer =
                practice?.dataset.ckAnswer || "";

            if (!output || !answer) {
                return;
            }

            const showing =
                revealButton.dataset.revealState === "answer";

            if (showing) {

                output.hidden = true;
                output.textContent = "";

                revealButton.textContent = "显示答案";
                revealButton.dataset.revealState = "";
                revealButton.setAttribute("aria-expanded", "false");

            } else {

                output.hidden = false;
                output.textContent = answer;

                revealButton.textContent = "隐藏答案";
                revealButton.dataset.revealState = "answer";
                revealButton.setAttribute("aria-expanded", "true");
            }

            return;
        }


        /* -----------------------------------------------
           播放动画
        ----------------------------------------------- */

        const playButton =
            event.target.closest("[data-ck-play]");

        if (playButton) {
            playAnimation(playButton.dataset.ckPlay, playButton);
        }

    });


    /* 输入时重新计算行号 */

    root.addEventListener("input", event => {

        const editor =
            event.target?.closest?.(".ck-code-editor");

        if (!editor) {
            return;
        }

        const gutter = editor
            .closest(".ck-practice-code, .ck-code-body")
            ?.querySelector("[data-ck-gutter]");

        if (gutter) {
            gutter.textContent = lineNumbers(editor.value);
        }
    });


    /* 滚动时让行号跟着走（scroll 不冒泡，用捕获） */

    root.addEventListener("scroll", event => {

        const editor = event.target;

        if (!editor?.classList?.contains("ck-code-editor")) {
            return;
        }

        const gutter = editor
            .closest(".ck-practice-code, .ck-code-body")
            ?.querySelector("[data-ck-gutter]");

        if (gutter) {
            gutter.scrollTop = editor.scrollTop;
        }
    }, true);
}


/* =========================================================
   动画播放
========================================================= */

function playAnimation(animationId, button) {

    const block = animationRegistry.get(animationId);

    if (!block || !String(block.js || "").trim()) {
        return;
    }

    const container =
        button.closest("[data-ck-animation]");

    const stage =
        container?.querySelector(".ck-animation-stage");

    if (!stage) {
        return;
    }

    button.disabled = true;
    button.textContent = "播放中…";

    try {
        /*
         * 重建舞台，清除上一次播放在元素上留下的
         * inline style（opacity / transform / transition）。
         */

        stage.innerHTML = `
            <style>${block.css || ""}</style>
            <div class="ck-animation-content">
                ${block.html || ""}
            </div>
        `;

        const run = new Function("animationRoot", block.js);

        run(container);

    } catch (error) {
        console.error("[Content] 动画执行失败：", error);
    }

    setTimeout(() => {
        button.disabled = false;
        button.textContent = "↻ 重新播放";
    }, Number(block.duration) || 1200);
}
