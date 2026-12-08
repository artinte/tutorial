/* =========================================================
   语法与内容校验
   ---------------------------------------------------------
   用法：

       node scripts/verify_syntax.mjs

   为什么需要它：

   `node --check` 对 ESM 文件并不可靠。曾真实发生过：
   一段中文里混进了半角双引号，导致中文被当成标识符，
   模块根本无法加载，但 node --check 依然报告"语法通过"。
   只有真正 import() 才会暴露问题。

   检查内容：

   1. 每个内容模块能否被真实导入
   2. 中文字符串里是否混入了半角双引号（最常见的破坏方式）
   3. 是否有空的段落 / 标题文本
========================================================= */

import fs from "node:fs";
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
   1. 收集需要导入的模块
========================================================= */

const pythonDir = path.join(base, "js/python_quick_start");
const dlDir = path.join(base, "js/deep_learning_fundamentals");
const stockQuantDir = path.join(base, "js/stock_quant");

const modules = [];

function collect(dir) {
    if (!fs.existsSync(dir)) return;

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {

        const full = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            collect(full);
            continue;
        }

        if (!entry.name.endsWith(".js")) continue;

        /* 依赖浏览器 DOM 的入口文件不参与导入检查 */

        if (/_visual\.js$/.test(entry.name)) continue;
        if (entry.name === "python_quick_start.js") continue;
        if (entry.name === "deep_learning_fundamentals.js") continue;
        if (entry.name === "stock_quant.js") continue;

        modules.push(full);
    }
}

collect(path.join(pythonDir, "chapter01"));
collect(pythonDir);
collect(dlDir);
collect(stockQuantDir);


/* =========================================================
   2. 真实导入
========================================================= */

const failures = [];

for (const file of modules) {
    try {
        await import(pathToFileURL(file).href);
    } catch (error) {
        failures.push(
            `${path.relative(base, file).replace(/\\/g, "/")}  →  ${error.message}`
        );
    }
}

check(
    failures.length === 0,
    failures.length === 0
        ? `${modules.length} 个内容模块全部可以正常导入`
        : `有 ${failures.length} 个模块无法导入:\n      ${failures.join("\n      ")}`
);


/* =========================================================
   3. 中文字符串里混入半角双引号
   ---------------------------------------------------------
   形如   "这里是中文"引号"继续中文"
   会让引号后的中文变成标识符。
========================================================= */

const suspicious = [];

for (const file of modules) {

    const source = fs.readFileSync(file, "utf8");
    const lines = source.split("\n");

    /* 跟踪是否处在模板字符串（反引号）内部：
       模板字符串里可能是 Python 代码，含 """ 是正常的 */

    let inTemplate = false;

    lines.forEach((line, index) => {

        /* 统计本行反引号数量（忽略转义的 \`） */

        const backticks = (line.match(/(?<!\\)`/g) || []).length;

        const wasInTemplate = inTemplate;

        if (backticks % 2 === 1) {
            inTemplate = !inTemplate;
        }

        /* 位于模板字符串内部的行不检查 */

        if (wasInTemplate || inTemplate) return;

        const trimmed = line.trim();

        /*
         * 只检查对象属性中的双引号字符串值。
         * 现代课程模块常用 "text": "..." 结构，不能把字段名的引号
         * 也当成字符串正文中的冲突引号。
         */

        const property = trimmed.match(/^"[^"]+"\\s*:\\s*"(.*)"[,]?$/);

        if (!property) return;

        /* 转义引号 \\" 是合法的，先移除再做判断 */

        const cleaned = property[1].replace(/\\\"/g, "");

        if (cleaned.includes('"')) {
            suspicious.push(
                `${path.relative(base, file).replace(/\\/g, "/")}:${index + 1}`
            );
        }
    });
}

check(
    suspicious.length === 0,
    suspicious.length === 0
        ? "没有在中文文本里混入半角双引号"
        : `发现 ${suspicious.length} 行引号冲突:\n      ${suspicious.slice(0, 10).join("\n      ")}`
);


/* =========================================================
   4. 内容完整性：空段落 / 空标题
========================================================= */

const empties = [];

for (const [label, modulePath] of [
    ["Python", "js/python_quick_start/chapters.js"],
    ["深度学习", "js/deep_learning_fundamentals/chapters.js"],
    ["股票量化", "js/stock_quant/course_data.js"]
]) {

    const mod = await import(
        pathToFileURL(path.join(base, modulePath)).href
    );

    const chapters = mod.chapters || mod.default || [];

    for (const chapter of chapters) {
        for (const section of chapter.sections || []) {
            for (const block of section.content || []) {

                if (!["paragraph", "heading"].includes(block.type)) continue;

                const text = String(block.text || "").trim();

                if (!text) {
                    empties.push(`${label} ${section.id} ${block.type}`);
                }
            }
        }
    }
}

check(
    empties.length === 0,
    empties.length === 0
        ? "没有空的段落或标题"
        : `发现 ${empties.length} 个空块:\n      ${empties.slice(0, 10).join("\n      ")}`
);


console.log(
    problems === 0 ? "\n全部检查通过。" : `\n${problems} 项检查失败。`
);

process.exitCode = problems === 0 ? 0 : 1;
