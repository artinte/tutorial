import fs from "node:fs";
import path from "node:path";
import { curriculum } from "../js/stock_quant/curriculum.js";
import { chapters, curriculumStats } from "../js/stock_quant/chapters.js";

let failures = 0;
function check(condition, message) {
    if (condition) console.log(`✓ ${message}`);
    else { console.error(`✗ ${message}`); failures += 1; }
}

const expectedChapterNumbers = curriculum.map(chapter => String(chapter.number).padStart(2, "0"));
const actualChapterNumbers = chapters.map(chapter => String(chapter.number).padStart(2, "0"));
check(new Set(expectedChapterNumbers).size === expectedChapterNumbers.length, "目录章节编号唯一");
check(new Set(actualChapterNumbers).size === actualChapterNumbers.length, "章节模块编号唯一");
check(JSON.stringify(actualChapterNumbers) === JSON.stringify(expectedChapterNumbers), "章节按显式编号与目录顺序匹配");

let expectedSections = 0;
let actualSections = 0;
let plannedCount = 0;
let publishedCount = 0;
const sectionIds = new Set();
const expectedModulePaths = [];

for (const definition of curriculum) {
    const chapterNumber = String(definition.number).padStart(2, "0");
    const chapter = chapters.find(item => String(item.number).padStart(2, "0") === chapterNumber);
    check(Boolean(chapter), `第 ${chapterNumber} 章模块存在`);
    if (!chapter) continue;

    const expectedNumbers = definition.sections.map(section => String(section.number));
    const actualNumbers = chapter.sections.map(section => String(section.number));
    expectedSections += expectedNumbers.length;
    actualSections += actualNumbers.length;

    check(new Set(actualNumbers).size === actualNumbers.length, `第 ${chapterNumber} 章节次编号唯一`);
    check(
        JSON.stringify(actualNumbers) === JSON.stringify(expectedNumbers),
        `第 ${chapterNumber} 章小节按显式节次编号及目录顺序一一匹配`
    );

    const chapterFile = path.join("js", "stock_quant", `chapter${chapterNumber}.js`);
    const chapterSource = fs.readFileSync(chapterFile, "utf8");
    const sectionArray = chapterSource.match(/sections\s*:\s*\[([\s\S]*?)\]/);
    check(Boolean(sectionArray), `第 ${chapterNumber} 章存在独立小节注册数组`);
    if (sectionArray) {
        const registrationBody = sectionArray[1];
        const registrationPattern = /\{\s*number:\s*"([0-9]+\.[0-9]+)"\s*,\s*\.\.\.(sq_\d{2}_\d{1,2})\s*\}/g;
        const registrations = [...registrationBody.matchAll(registrationPattern)];
        const residue = registrationBody.replace(registrationPattern, "").replace(/[\s,]/g, "");
        const imports = new Map(
            [...chapterSource.matchAll(/import\s+\{\s*(sq_\d{2}_\d{1,2})\s*\}\s+from\s+"(\.\/chapter\d{2}\/sq-\d{2}-\d{2}\.js)"/g)]
                .map(match => [match[1], match[2]])
        );
        check(registrations.length === expectedNumbers.length, `第 ${chapterNumber} 章注册数量与目录一致`);
        check(residue.length === 0 && !/\b(status|content)\s*:/.test(registrationBody), `第 ${chapterNumber} 章只注册模块引用、不内联小节正文`);
        for (const registration of registrations) {
            const registeredNumber = registration[1];
            const alias = registration[2];
            const aliasParts = alias.match(/^sq_(\d{2})_(\d{1,2})$/);
            const expectedImport = aliasParts
                ? `./chapter${chapterNumber}/sq-${chapterNumber}-${aliasParts[2].padStart(2, "0")}.js`
                : null;
            check(
                Boolean(aliasParts) &&
                registeredNumber === `${Number(aliasParts[1])}.${Number(aliasParts[2])}` &&
                imports.get(alias) === expectedImport,
                `第 ${chapterNumber} 章注册编号、导出符号与文件路径一致：${registeredNumber}`
            );
        }
    }

    for (const sectionDefinition of definition.sections) {
        const number = String(sectionDefinition.number);
        const section = chapter.sections.find(item => String(item.number) === number);
        const suffix = number.split(".")[1].padStart(2, "0");
        expectedModulePaths.push(path.join("js", "stock_quant", `chapter${chapterNumber}`, `sq-${chapterNumber}-${suffix}.js`));
        if (!section) continue;

        check(section.title === sectionDefinition.title, `小节 ${number} 标题来自目录`);
        check(
            JSON.stringify(section.topics || []) === JSON.stringify(sectionDefinition.topics || []),
            `小节 ${number} 知识点与目录一致`
        );

        if (!section.id || sectionIds.has(section.id)) {
            check(false, `小节 ${number} ID 存在且唯一`);
        } else {
            sectionIds.add(section.id);
        }

        if (section.status === "planned") {
            plannedCount += 1;
            check(Array.isArray(section.content) && section.content.length === 0, `小节 ${number} 保持待编写空正文`);
        } else if (section.status === "published") {
            publishedCount += 1;
            check(Array.isArray(section.content) && section.content.length > 0, `小节 ${number} 已发布且有实际正文`);
        } else {
            check(false, `小节 ${number} 状态明确（当前：${section.status || "缺失"}）`);
        }
    }
}

const moduleFiles = [];
for (let chapter = 1; chapter <= 35; chapter += 1) {
    const directory = path.join("js", "stock_quant", `chapter${String(chapter).padStart(2, "0")}`);
    if (!fs.existsSync(directory)) continue;
    for (const file of fs.readdirSync(directory)) {
        if (/^sq-\d{2}-\d{2}\.js$/.test(file)) moduleFiles.push(path.join(directory, file));
    }
}
const expectedPaths = new Set(expectedModulePaths.map(file => path.normalize(file)));
const actualPaths = new Set(moduleFiles.map(file => path.normalize(file)));
const missingPaths = [...expectedPaths].filter(file => !actualPaths.has(file));
const extraPaths = [...actualPaths].filter(file => !expectedPaths.has(file));
check(missingPaths.length === 0, `小节模块文件无缺失（${missingPaths.length}）`);
check(extraPaths.length === 0, `小节模块文件无多余（${extraPaths.length}）`);
check(moduleFiles.length === expectedModulePaths.length, `小节模块文件总数一致（${moduleFiles.length}）`);
check(actualSections === expectedSections, `目录与正文小节总数一致（${actualSections}）`);
check(
    curriculumStats.chapterCount === curriculum.length &&
    curriculumStats.sectionCount === expectedSections,
    "课程统计值与目录一致"
);

console.log(`\nStock Quant：${chapters.length} 章 / ${actualSections} 节 / ${curriculumStats.topicCount} 个知识点；已发布 ${publishedCount} 节，待编写 ${plannedCount} 节。`);
if (failures) {
    console.error(`\n${failures} 项检查失败。`);
    process.exitCode = 1;
} else {
    console.log("\nStock Quant 显式编号匹配与结构校验通过。");
}
