/* =========================================================
   页面接线自检脚本
   ---------------------------------------------------------
   用法：

       node scripts/verify_pages.mjs

   检查：

   1. 每个页面引用的 CSS / JS 文件是否存在
   2. 页面脚本里 $("#id") 引用的 DOM 元素是否真实存在
   3. JS 模块的 import 路径是否存在
   4. 页面里是否还残留已废弃的元素引用
========================================================= */

import fs from "node:fs";
import path from "node:path";


const base = process.cwd();

let failures = 0;

function check(condition, message) {
    if (condition) {
        console.log(`✓ ${message}`);
    } else {
        console.error(`✗ ${message}`);
        failures += 1;
    }
}

function exists(relativePath) {
    return fs.existsSync(path.join(base, relativePath));
}

function read(relativePath) {
    return fs.readFileSync(
        path.join(base, relativePath),
        "utf8"
    );
}


/* =========================================================
   页面清单
========================================================= */

const pages = [
    {
        html: "index.html",
        script: "js/tutorial.js"
    },
    {
        html: "html/python_quick_start/index.html",
        script: "js/python_quick_start/python_quick_start.js"
    },
    {
        html: "html/deep_learning_fundamentals/index.html",
        script: "js/deep_learning_fundamentals/deep_learning_fundamentals.js"
    },
    {
        html: "html/stock_quant/index.html",
        script: "js/stock_quant/stock_quant.js"
    }
];


/* =========================================================
   1. 资源引用
========================================================= */

console.log("\n=== 资源引用 ===");

for (const page of pages) {

    const html = read(page.html);

    const baseDir = path.posix.dirname(page.html);

    const assets = [
        ...html.matchAll(/<link[^>]+href="([^"]+)"/g),
        ...html.matchAll(/<script[^>]+src="([^"]+)"/g)
    ]
        .map(match => match[1])
        .filter(href => !/^https?:|^\/\//.test(href) && !href.startsWith("/"))
        .map(href => href.split(/[?#]/, 1)[0]);

    let missing = 0;

    for (const asset of assets) {
        const resolved = path.posix.normalize(
            path.posix.join(baseDir, asset)
        );

        if (!exists(resolved)) {
            console.error(`  ${page.html} 引用了不存在的文件：${asset}`);
            missing += 1;
        }
    }

    check(
        missing === 0,
        `${page.html}：${assets.length} 个资源引用都有效`
    );


    /* -----------------------------------------------
       内联脚本里的动态 import
    ----------------------------------------------- */

    const dynamicImports = [
        ...html.matchAll(/import\(\s*"([^"]+)"\s*\)/g)
    ].map(match => match[1].split(/[?#]/, 1)[0]);

    let badImport = 0;

    for (const target of dynamicImports) {
        const resolved = path.posix.normalize(
            path.posix.join(baseDir, target)
        );

        if (!exists(resolved)) {
            console.error(
                `  ${page.html} 动态 import 不存在：${target}`
            );
            badImport += 1;
        }
    }

    if (dynamicImports.length) {
        check(
            badImport === 0,
            `${page.html}：${dynamicImports.length} 个动态 import 都有效`
        );
    }
}


/* =========================================================
   2. Stock Quant 教材与共享阅读器
========================================================= */

console.log("\n=== Stock Quant 教材与共享阅读器 ===");

const stockQuantHtml = read("html/stock_quant/index.html");
const stockQuantScript = read("js/stock_quant/stock_quant.js");
const stockQuantChapters = read("js/stock_quant/chapters.js");
const stockQuantCurriculum = read("js/stock_quant/curriculum.js");
const curriculumChapterCount = [...stockQuantCurriculum.matchAll(/"number": \d+,/g)].length;
const curriculumSectionCount = [...stockQuantCurriculum.matchAll(/"number": "\d+\.\d+",/g)].length;
const curriculumTopicCount = [...stockQuantCurriculum.matchAll(/"number": "\d+\.\d+\.\d+",/g)].length;

check(
    curriculumChapterCount === 35 &&
        curriculumSectionCount === 157 &&
        curriculumTopicCount >= 680 &&
        stockQuantChapters.includes('import { curriculum } from "./curriculum.js"'),
    `完整课程目录：${curriculumChapterCount} 章、${curriculumSectionCount} 节、${curriculumTopicCount} 个知识点`
);
const stockQuantChapterFiles = ["js/stock_quant/chapter01.js", "js/stock_quant/chapter04.js", "js/stock_quant/chapter05.js", "js/stock_quant/chapter06.js", "js/stock_quant/chapter07.js", "js/stock_quant/chapter08.js", "js/stock_quant/chapter09.js", "js/stock_quant/chapter11.js", "js/stock_quant/chapter12.js", "js/stock_quant/chapter13.js", "js/stock_quant/chapter15.js", "js/stock_quant/chapter18.js", "js/stock_quant/chapter19.js", "js/stock_quant/chapter26.js"];
const stockQuantSectionDirectories = ["js/stock_quant/chapter01", "js/stock_quant/chapter04", "js/stock_quant/chapter05", "js/stock_quant/chapter06", "js/stock_quant/chapter07", "js/stock_quant/chapter08", "js/stock_quant/chapter09", "js/stock_quant/chapter11", "js/stock_quant/chapter12", "js/stock_quant/chapter13", "js/stock_quant/chapter15", "js/stock_quant/chapter18", "js/stock_quant/chapter19", "js/stock_quant/chapter26"];
const stockQuantSectionModules = stockQuantSectionDirectories.flatMap(directory =>
    fs.readdirSync(path.join(base, directory))
        .filter(file => file.startsWith("sq-") && file.endsWith(".js"))
        .map(file => path.posix.join(directory, file))
);
const legacyMigrationFiles = [
    "js/stock_quant/migrated_articles.js",
    "js/stock_quant/migrated_articles_part1.js",
    "js/stock_quant/migrated_articles_part2.js",
    "js/stock_quant/migrated_articles_part3.js",
    "js/stock_quant/migrated_articles_part4.js"
];
check(
    stockQuantChapterFiles.every(exists) &&
        stockQuantChapters.includes('import { curriculum } from "./curriculum.js"') &&
        stockQuantSectionModules.length === 24 &&
        stockQuantSectionModules.every(exists) &&
        legacyMigrationFiles.every(file => !exists(file)) &&
        !exists("html/stock_quant/content") &&
        !exists("js/stock_quant/legacy_articles.js"),
    `股票量化正文已拆分为 ${stockQuantChapterFiles.length} 个章节文件和 ${stockQuantSectionModules.length} 个独立小节文件；旧批次文件已清理`
);


check(
    stockQuantHtml.includes('id="chapterNavigation"') &&
        stockQuantHtml.includes('id="lessonContent"') &&
        stockQuantHtml.includes('id="lessonActions"') &&
        stockQuantHtml.includes('id="overviewView"') &&
        stockQuantHtml.includes('id="lessonView"') &&
        stockQuantHtml.includes('css/shared/content_kit.css') &&
        stockQuantHtml.includes('css/shared/reader.css') &&
        stockQuantScript.includes("createCourseReader") &&
        stockQuantScript.includes("initContentInteractions") &&
        stockQuantScript.includes("courseChapters") &&
        !stockQuantScript.includes("loadCourseChapters"),
    "股票量化课程已接入共享阅读器、正文渲染器与课程视图"
);

check(
    stockQuantScript.includes("reader.getFlatSections()") &&
        stockQuantScript.includes("reader.isCompleted") &&
        stockQuantScript.includes('window.addEventListener("popstate", restoreRoute)') &&
        stockQuantChapters.includes('status: "planned"') &&
        read("js/shared/course_reader.js").includes('section.status !== "planned"'),
    "完整规划目录与已接入正文分离，待编写内容不计入学习进度"
);


/* =========================================================
   3. DOM id 接线
========================================================= */

console.log("\n=== DOM 接线 ===");

for (const page of pages) {

    const html = read(page.html);
    const script = read(page.script);

    const htmlIds = new Set(
        [...html.matchAll(/\bid="([^"]+)"/g)]
            .map(match => match[1])
    );

    const usedIds = new Set([
        ...[...script.matchAll(/\$\("#([A-Za-z0-9_-]+)"\)/g)]
            .map(match => match[1]),
        ...[...script.matchAll(/getElementById\(\s*"([A-Za-z0-9_-]+)"\s*\)/g)]
            .map(match => match[1])
    ]);

    const missing = [...usedIds]
        .filter(id => !htmlIds.has(id));

    if (missing.length) {
        missing.forEach(id => {
            console.error(
                `  ${page.script} 引用了页面不存在的元素：#${id}`
            );
        });
    }

    check(
        missing.length === 0,
        `${page.script}：${usedIds.size} 个 DOM 引用都存在`
    );
}


/* =========================================================
   4. 模块 import 路径
========================================================= */

console.log("\n=== 模块 import ===");

const jsFiles = [];

function collectJs(relativeDir) {
    for (const entry of fs.readdirSync(path.join(base, relativeDir), {
        withFileTypes: true
    })) {
        const relative = path.posix.join(relativeDir, entry.name);

        if (entry.isDirectory()) {
            collectJs(relative);
        } else if (entry.name.endsWith(".js")) {
            jsFiles.push(relative);
        }
    }
}

collectJs("js");

let badModules = 0;
let moduleCount = 0;

for (const file of jsFiles) {

    const source = read(file);

    const imports = [
        ...source.matchAll(
            /from\s+"(\.[^"]+)"/g
        )
    ].map(match => match[1]);

    for (const target of imports) {
        moduleCount += 1;

        const resolved = path.posix.normalize(
            path.posix.join(path.posix.dirname(file), target)
        );

        if (!exists(resolved)) {
            console.error(
                `  ${file} 的 import 不存在：${target}`
            );
            badModules += 1;
        }
    }
}

check(
    badModules === 0,
    `${moduleCount} 个模块 import 路径都有效`
);


/* =========================================================
   5. 废弃元素
========================================================= */

console.log("\n=== 废弃引用 ===");

const deprecated = [
    "asideChapterTitle",
    "sectionNavigation",
    "readerContent",
    "readerCompleteChapter",
    "tocList",
    "tocCount",
    "fontIncrease",
    "fontDecrease",
    "continueLearning",
    "markChapterComplete"
];

let stale = 0;

for (const page of pages) {

    const script = read(page.script);

    for (const id of deprecated) {
        if (script.includes(`#${id}`)) {
            console.error(
                `  ${page.script} 仍在引用废弃元素：#${id}`
            );
            stale += 1;
        }
    }
}

check(stale === 0, "没有残留的废弃元素引用");


console.log(
    failures === 0
        ? "\n全部检查通过。"
        : `\n${failures} 项检查失败。`
);

process.exitCode = failures === 0 ? 0 : 1;
