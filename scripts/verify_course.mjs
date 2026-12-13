/* =========================================================
   课程数据 + 渲染自检脚本
   ---------------------------------------------------------
   用法：

       node scripts/verify_course.mjs

   检查内容：

   1. 课程数据能否被加载
   2. 每种 block 的数量
   3. 代码块是否有正文（content）
   4. 渲染器是否产生异常或 undefined
   5. 编号是否正确（1.1 / 1.1.1）
========================================================= */

import path from "node:path";
import { pathToFileURL } from "node:url";

import {
    renderSectionArticle
} from "../js/shared/content_renderer.js";


const base = process.cwd();


function fail(message) {
    console.error(`✗ ${message}`);
    process.exitCode = 1;
}


function ok(message) {
    console.log(`✓ ${message}`);
}


/* =========================================================
   载入课程
========================================================= */

async function loadCourse(modulePath, name) {
    const url = pathToFileURL(
        path.join(base, modulePath)
    ).href;

    const mod = await import(url);

    return {
        name,
        id: mod.COURSE_ID || mod.COURSE?.id,
        chapters: mod.chapters || mod.default
    };
}


/* =========================================================
   检查
========================================================= */

function inspectCourse(course) {

    const types = new Map();

    let sections = 0;
    let codeBlocks = 0;
    let emptyCode = 0;
    let unknownHeadings = 0;
    let outcomeSections = 0;
    let missingOutcomes = 0;
    let invalidOutcomes = 0;
    let duplicateSectionIds = 0;
    let invalidSections = 0;

    const seenSectionIds = new Set();

    for (const chapter of course.chapters) {
        for (const section of chapter.sections || []) {
            sections += 1;

            if (
                !section?.id ||
                !section?.title ||
                !Array.isArray(section.content)
            ) {
                invalidSections += 1;
                console.error(
                    `  小节结构不完整（需要 id、title 和 content 数组）：${chapter.id || "(无章节 ID)"} / ${section?.id || "(无小节 ID)"}`
                );
            }

            if (section?.id) {
                if (seenSectionIds.has(section.id)) {
                    duplicateSectionIds += 1;
                    console.error(`  小节 ID 重复：${section.id}`);
                }

                seenSectionIds.add(section.id);
            }

            // 已采用新模板的章节，必须明确学生学完后能够完成的任务。
            if (["python_quick_start", "stock_quant"].includes(course.id)) {
                const outcomes = Array.isArray(section.outcomes)
                    ? section.outcomes
                    : [];

                if (outcomes.length === 0) {
                    missingOutcomes += 1;
                    console.error(`  小节缺少学习成果：${chapter.id} / ${section.id}`);
                } else {
                    const actionablePattern =
                        /能(?:够)?|独立|完成|编写|使用|制作|创建|识别|修复|解释|说明|判断|分析|提取|输出|转换|运行|处理|设计|组织|遍历|统计|定位|区分|选择|掌握|理解|构建|实现|配置|比较|评估|验证|调用|绘制|导入|安装|查找|应用|重构|封装|拆分|读取|写入|调试|测试|部署|管理|计算|预测|训练|加载|保存|控制|描述|列举|展示|建立|定义|查询|排序|筛选|导出|复现|检查|推导|优化|监控|记录|匹配|校验|提出|开展|避免|关联|确认|映射|设置|放入|制定|补充|总结|规划|添加|扩展|说明|阅读|比较|判断|估算|追踪|归纳|复盘|选择|区分|对应/;

                    const invalid = outcomes.filter(outcome =>
                        typeof outcome !== "string" ||
                        outcome.trim().length < 8 ||
                        !actionablePattern.test(outcome)
                    );

                    if (invalid.length === 0) {
                        outcomeSections += 1;
                    } else {
                        invalidOutcomes += invalid.length;
                        console.error(
                            `  学习成果不够具体或不可验证：${chapter.id} / ${section.id}（${invalid.length} 项）`
                        );
                    }
                }
            }

            for (const block of section.content || []) {
                const type = block?.type || "paragraph";

                types.set(type, (types.get(type) || 0) + 1);

                if (type === "code") {
                    codeBlocks += 1;

                    const content =
                        block.content ?? block.code ?? "";

                    if (!String(content).trim()) {
                        emptyCode += 1;
                        console.error(
                            `  空代码块：${course.id} / ${section.id} / ${block.title || "(无标题)"}`
                        );
                    }
                }
            }
        }
    }

    if (emptyCode > 0) {
        fail(`${course.name}：${emptyCode} 个代码块没有正文`);
    } else {
        ok(`${course.name}：${codeBlocks} 个代码块都有正文`);
    }

    if (missingOutcomes > 0 || invalidOutcomes > 0) {
        fail(`${course.name}：${missingOutcomes} 个小节缺少学习成果，${invalidOutcomes} 项学习成果不够具体或不可验证`);
    } else if (outcomeSections > 0) {
        ok(`${course.name}：${outcomeSections} 个已模板化小节的学习成果均可验证`);
    }

    if (duplicateSectionIds > 0) {
        fail(`${course.name}：发现 ${duplicateSectionIds} 个重复的小节 ID`);
    } else {
        ok(`${course.name}：小节 ID 全部唯一`);
    }

    if (invalidSections > 0) {
        fail(`${course.name}：发现 ${invalidSections} 个结构不完整的小节`);
    } else {
        ok(`${course.name}：所有小节均包含 id、title 和 content 数组`);
    }

    return {
        sections,
        codeBlocks,
        types,
        unknownHeadings,
        outcomeSections,
        missingOutcomes,
        invalidOutcomes,
        duplicateSectionIds,
        invalidSections
    };
}


/* =========================================================
   渲染检查
========================================================= */

function renderCheck(course) {

    let rendered = 0;
    let problems = 0;

    for (const chapter of course.chapters) {
        (chapter.sections || []).forEach((section, index) => {

            const html = renderSectionArticle({
                chapter,
                section,
                chapterNumber: 1,
                sectionNumber: `1.${index + 1}`
            });

            rendered += 1;

            /*
             * 只检查「整段文本就是一个异常值」的情况。
             * 正文里出现 NaN 之类的术语是合法的，
             * 但渲染出 >undefined< 或属性值为 undefined 就是 bug。
             */

            if (
                />\s*(undefined|NaN)\s*</.test(html) ||
                /="\s*(undefined|NaN)\s*"/.test(html)
            ) {
                problems += 1;
                console.error(
                    `  渲染结果包含异常值：${section.id}`
                );
            }

            if (html.includes("未知内容类型")) {
                problems += 1;
            }
        });
    }

    if (problems > 0) {
        fail(`${course.name}：${problems} 个渲染问题`);
    } else {
        ok(`${course.name}：${rendered} 个小节渲染通过`);
    }
}


/* =========================================================
   编号检查
========================================================= */

function numberingCheck() {

    const sample = renderSectionArticle({
        chapter: { id: "c1", title: "示例章" },
        section: {
            id: "s1",
            title: "示例小节",
            description: "导语",
            content: [
                { type: "paragraph", text: "正文" },
                { type: "heading", text: "第一个课程层级标题" },
                { type: "paragraph", text: "正文" },
                { type: "heading", text: "正文内部小标题", numbering: false },
                { type: "paragraph", text: "正文" },
                { type: "heading", text: "第二个课程层级标题" }
            ]
        },
        chapterNumber: 2,
        sectionNumber: "2.3"
    });

    const numbers = [
        ...sample.matchAll(
            /class="ck-heading-number">([^<]+)</g
        )
    ].map(match => match[1]);

    const expected = ["2.3.1", "2.3.2"];

    if (JSON.stringify(numbers) !== JSON.stringify(expected)) {
        fail(`小标题编号不正确：${JSON.stringify(numbers)}`);
    } else {
        ok(`小标题自动编号：${numbers.join(" / ")}`);
    }

    if (!sample.includes("2.3")) {
        fail("小节编号没有出现在文章中");
    }

    if (
        !sample.includes('<h2 class="ck-heading ck-heading-major"') ||
        !sample.includes('<h3 class="ck-heading ck-heading-minor"')
    ) {
        fail("课程层级标题与正文内部小标题没有使用不同的语义和样式");
    } else {
        ok("标题层级：自动编号主标题使用 h2，未编号内部标题使用 h3");
    }
}


function stockQuantLessonCheck(courses) {
    const course = courses.find(item => item.id === "stock_quant");
    const lesson = course?.chapters?.[0]?.sections?.find(section => section.id === "merged-1-1");

    if (!lesson || lesson.status !== "published") {
        fail("股票量化第一章 1.1 没有接入正式正文");
        return;
    }

    const source = JSON.stringify(lesson.content);
    const requiredTopics = [
        "先区分股票、股份、股权和股东",
        "荷兰东印度公司与可转让股份的形成",
        "股票凭证、股东名册与所有权证明",
        "股权比例、公司所有权与剩余索取权",
        "有限责任意味着什么？",
        "股票投资与购买商品、债权投资的区别"
    ];
    const missing = requiredTopics.filter(topic => !source.includes(topic));

    if (missing.length) {
        fail("股票量化第一章 1.1 缺少核心内容：" + missing.join("、"));
    } else {
        ok("股票量化第一章 1.1：定义、历史、股份凭证、股权比例和工具边界均已覆盖");
    }

    const html = renderSectionArticle({
        chapter: course.chapters[0],
        section: lesson,
        chapterNumber: 1,
        sectionNumber: "1.1"
    });

    if (!html.includes("ck-heading-minor") || !html.includes("从贸易风险到股份制度")) {
        fail("股票量化第一章 1.1：正文内部小标题没有使用次级标题样式");
    } else {
        ok("股票量化第一章 1.1：历史内部标题与课程编号标题层级区分正确");
    }
}


/* =========================================================
   运行
========================================================= */

const courses = [
    await loadCourse("js/python_quick_start/chapters.js", "Python 快速入门"),
    await loadCourse("js/deep_learning_fundamentals/chapters.js", "深度学习基础"),
    await loadCourse("js/stock_quant/chapters.js", "股票量化分析")
];

stockQuantLessonCheck(courses);

for (const course of courses) {

    console.log(`\n=== ${course.name} ===`);

    if (!Array.isArray(course.chapters) || course.chapters.length === 0) {
        fail(`${course.name}：没有章节数据`);
        continue;
    }

    const info = inspectCourse(course);

    console.log(
        `   章节 ${course.chapters.length} 个 / 小节 ${info.sections} 个 / 代码块 ${info.codeBlocks} 个`
    );

    const summary = [...info.types.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([type, count]) => `${type}:${count}`)
        .join("  ");

    console.log(`   类型 ${summary}`);

    renderCheck(course);
}

console.log("\n=== 编号 ===");
numberingCheck();

console.log(
    process.exitCode ? "\n存在检查失败项。" : "\n全部检查通过。"
);
