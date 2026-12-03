/* =========================================================
   模板一致性检查
   ---------------------------------------------------------
   用法：

       node scripts/verify_template.mjs

   第一章被当作后续章节的模板，所以这里把「模板约定」
   变成可执行的检查，避免新章节写着写着就偏离。

   检查项：

   1. 每个小节都有 objectives（3 条）和 description
   2. 同类内容块只用一种字段名
   3. 练习标题的编号全章连续、不重复
   4. 练习的 starterCode 不能等于 answer（不能把答案直接给出去）
   5. 代码块都有 title / language
   6. heading 不写 level 字段（渲染器不使用）
========================================================= */

import path from "node:path";
import { pathToFileURL } from "node:url";


const base = process.cwd();

let problems = 0;

function check(condition, message) {
    if (condition) {
        console.log(`✓ ${message}`);
    } else {
        console.error(`✗ ${message}`);
        problems += 1;
    }
}


/* =========================================================
   载入课程
   ---------------------------------------------------------
   默认只检查第一章（模板基准），加 --all 检查全部章节。
========================================================= */

const checkAll = process.argv.includes("--all");

const chapters = [];

for (const [label, modulePath] of [
    ["Python", "js/python_quick_start/chapters.js"],
    ["深度学习", "js/deep_learning_fundamentals/chapters.js"]
]) {
    const mod = await import(pathToFileURL(path.join(base, modulePath)).href);
    const list = mod.chapters || mod.default || [];

    for (const chapter of list) {
        /* 默认只看 Python 第一章（模板本身） */
        if (!checkAll) {
            if (label !== "Python") continue;
            if (chapter.id !== "chapter-01") continue;
        }
        chapters.push({ label, chapter });
    }
}

console.log(
    checkAll
        ? "检查范围: 全部章节\n"
        : "检查范围: Python 第一章（模板基准），加 --all 可检查全部\n"
);


/* =========================================================
   1. 小节元数据
========================================================= */

const missingObjectives = [];
const oddObjectives = [];
const missingDescription = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {

        const objectives = Array.isArray(section.objectives)
            ? section.objectives
            : [];

        if (!objectives.length) {
            missingObjectives.push(`${label} ${section.id}`);
        } else if (objectives.length !== 3) {
            oddObjectives.push(`${label} ${section.id}（${objectives.length} 条）`);
        }

        if (!String(section.description || "").trim()) {
            missingDescription.push(`${label} ${section.id}`);
        }
    }
}

check(
    missingObjectives.length === 0,
    missingObjectives.length === 0
        ? "每个小节都有 objectives"
        : `缺少 objectives: ${missingObjectives.slice(0, 6).join(", ")}`
);

check(
    oddObjectives.length === 0,
    oddObjectives.length === 0
        ? "objectives 都是 3 条"
        : `objectives 条数不一致: ${oddObjectives.slice(0, 6).join(", ")}`
);

check(
    missingDescription.length === 0,
    missingDescription.length === 0
        ? "每个小节都有 description"
        : `缺少 description: ${missingDescription.slice(0, 6).join(", ")}`
);


/* =========================================================
   2. 同类块的字段名统一
========================================================= */

const CANONICAL = {
    callout: "content",
    attention: "content",
    note: "content",
    thinking: "description",
    paragraph: "text",
    heading: "text",
    code: "content"
};

const fieldProblems = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {

            const want = CANONICAL[block.type];
            if (!want) continue;

            const alts = ["text", "content", "description"].filter(f => f !== want);

            for (const alt of alts) {
                if (Object.prototype.hasOwnProperty.call(block, alt) && alt !== undefined) {
                    /* practice 用 description 作说明，这是规范写法，跳过 */
                    if (block.type === "practice" && alt === "description") continue;

                    fieldProblems.push(
                        `${label} ${section.id} ${block.type} 用了 ${alt}（应为 ${want}）`
                    );
                }
            }
        }
    }
}

check(
    fieldProblems.length === 0,
    fieldProblems.length === 0
        ? "同类内容块只用一种字段名"
        : `字段不统一:\n      ${fieldProblems.slice(0, 8).join("\n      ")}`
);


/* =========================================================
   3. 练习编号连续
========================================================= */

const numbers = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {
            if (block.type !== "practice") continue;
            const match = String(block.title || "").match(/^练习\s*(\d+)：/);
            if (match) numbers.push(Number(match[1]));
        }
    }
}

const sorted = [...numbers].sort((a, b) => a - b);
const duplicated = sorted.filter((n, i) => i > 0 && n === sorted[i - 1]);

const gaps = [];

if (sorted.length) {
    for (let i = 1; i <= Math.max(...sorted); i += 1) {
        if (!sorted.includes(i)) gaps.push(i);
    }
}

check(
    duplicated.length === 0,
    duplicated.length === 0
        ? "练习编号没有重复"
        : `练习编号重复: ${[...new Set(duplicated)].join(", ")}`
);

check(
    gaps.length === 0,
    gaps.length === 0
        ? "练习编号没有缺失"
        : `练习编号缺失: ${gaps.join(", ")}`
);


/* =========================================================
   4. 练习的起始代码不能等于答案
========================================================= */

function normalizeCode(text) {
    return String(text || "")
        .split("\n")
        .map(line => line.trimEnd())
        .filter(line => line.trim() && !line.trim().startsWith("#"));
}

const leaked = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {

            if (block.type !== "practice") continue;

            const starter = normalizeCode(block.starterCode);
            const answer = normalizeCode(block.answer);

            if (!answer.length || !starter.length) continue;

            /*
             * 特例：
             * 1. 「加注释」练习 —— 起始代码本来就不带注释
             * 2. 「观察并判断」练习 —— 起始代码本来就是被观察的对象
             */

            const description = String(block.description || "");

            const isCommentTask =
                /注释/.test(description) &&
                /增加|添加|加|写|判断|观察|区分/.test(description);

            const isObserveTask = /观察/.test(description) && /判断/.test(description);

            if (isCommentTask || isObserveTask) continue;

            const set = new Set(starter);
            const covered = answer.filter(line => set.has(line)).length / answer.length;

            if (covered >= 0.9) {
                leaked.push(`${label} ${section.id} ${block.title}（${Math.round(covered * 100)}%）`);
            }
        }
    }
}

check(
    leaked.length === 0,
    leaked.length === 0
        ? "练习的起始代码没有直接给出答案"
        : `起始代码约等于答案:\n      ${leaked.slice(0, 8).join("\n      ")}`
);


/* =========================================================
   5. 代码块完整性
========================================================= */

const badCode = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {
            if (block.type !== "code") continue;
            if (!String(block.title || "").trim()) badCode.push(`${section.id} 缺 title`);
            if (!String(block.language || "").trim()) badCode.push(`${section.id} 缺 language`);
        }
    }
}

check(
    badCode.length === 0,
    badCode.length === 0
        ? "代码块都有 title 和 language"
        : `代码块缺字段: ${badCode.slice(0, 6).join(", ")}`
);


/* =========================================================
   6. heading 不写 level
========================================================= */

const withLevel = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {
            if (block.type !== "heading") continue;
            if (block.level !== undefined) {
                withLevel.push(`${label} ${section.id}`);
            }
        }
    }
}

check(
    withLevel.length === 0,
    withLevel.length === 0
        ? "heading 没有多余的 level 字段"
        : `heading 还带着 level: ${withLevel.slice(0, 6).join(", ")}`
);


/* =========================================================
   7. 图形必须有 caption
   ---------------------------------------------------------
   caption 是图下方的说明，同时也是 aria-label 的来源，
   所以每个图形都必须写。
========================================================= */

const missingCaption = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {
            if (block.type !== "image") continue;
            if (!String(block.caption || block.description || "").trim()) {
                missingCaption.push(`${label} ${section.id}`);
            }
        }
    }
}

check(
    missingCaption.length === 0,
    missingCaption.length === 0
        ? "每个图形都有 caption"
        : `${missingCaption.length} 个图形缺 caption: ${missingCaption.slice(0, 6).join(", ")}`
);


/* =========================================================
   8. 清单必须有 title
========================================================= */

const missingTitle = [];

for (const { label, chapter } of chapters) {
    for (const section of chapter.sections || []) {
        for (const block of section.content || []) {
            if (block.type !== "checklist") continue;
            if (!String(block.title || "").trim()) {
                missingTitle.push(`${label} ${section.id}`);
            }
        }
    }
}

check(
    missingTitle.length === 0,
    missingTitle.length === 0
        ? "每个清单都有标题"
        : `${missingTitle.length} 个清单缺标题: ${missingTitle.slice(0, 6).join(", ")}`
);


console.log(
    problems === 0 ? "\n全部检查通过。" : `\n${problems} 项检查失败。`
);

process.exitCode = problems === 0 ? 0 : 1;
