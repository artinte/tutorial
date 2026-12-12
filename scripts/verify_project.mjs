import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import { ESLint } from "eslint";
import * as espree from "espree";

const ROOT = process.cwd();
const SKIP_DIRS = new Set([".git", "node_modules", ".husky", "dist", "coverage"]);
const SOURCE_EXTENSIONS = new Set([".js", ".mjs"]);
const ASSET_EXTENSIONS = new Set([
    ".html", ".htm", ".css", ".json", ".svg", ".png", ".jpg", ".jpeg",
    ".gif", ".webp", ".ico", ".woff", ".woff2", ".ttf", ".otf",
    ".mp3", ".wav", ".ogg", ".mp4", ".webm", ".pdf"
]);

const failures = [];
const stats = {
    js: 0,
    imports: 0,
    exports: 0,
    html: 0,
    css: 0,
    json: 0,
    assets: 0
};

const relative = file => path.relative(ROOT, file).split(path.sep).join("/");

function fail(file, line, message) {
    failures.push({
        file: file ? relative(file) : "project",
        line: line || 1,
        message
    });
}

function walk(dir) {
    const result = [];
    if (!fs.existsSync(dir)) return result;

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) result.push(...walk(full));
        else if (entry.isFile()) result.push(full);
    }
    return result;
}

const allFiles = walk(ROOT);
const fileSet = new Set(allFiles.map(file => path.resolve(file)));
const jsFiles = allFiles.filter(file => SOURCE_EXTENSIONS.has(path.extname(file)));
const htmlFiles = allFiles.filter(file => [".html", ".htm"].includes(path.extname(file)));
const cssFiles = allFiles.filter(file => path.extname(file) === ".css");
const jsonFiles = allFiles.filter(file => path.extname(file) === ".json");

function parseModule(file) {
    const source = fs.readFileSync(file, "utf8");
    try {
        return {
            source,
            ast: espree.parse(source, {
                ecmaVersion: "latest",
                sourceType: "module",
                loc: true,
                range: true,
                comment: true,
                hashbang: true
            })
        };
    } catch (error) {
        fail(file, error.lineNumber, `JavaScript 语法错误：${error.message}`);
        return { source, ast: null };
    }
}

const parsed = new Map();
const exportTable = new Map();

function addExport(set, name) {
    if (name) set.add(name);
}

function declarationNames(node, set) {
    if (!node) return;
    if (node.type === "FunctionDeclaration" || node.type === "ClassDeclaration") {
        addExport(set, node.id?.name);
    } else if (node.type === "VariableDeclaration") {
        for (const declaration of node.declarations) {
            collectPatternNames(declaration.id, set);
        }
    }
}

function collectPatternNames(node, set) {
    if (!node) return;
    if (node.type === "Identifier") set.add(node.name);
    else if (node.type === "RestElement") collectPatternNames(node.argument, set);
    else if (node.type === "AssignmentPattern") collectPatternNames(node.left, set);
    else if (node.type === "ArrayPattern") node.elements.forEach(item => collectPatternNames(item, set));
    else if (node.type === "ObjectPattern") {
        node.properties.forEach(item => collectPatternNames(item.value || item.argument, set));
    }
}

for (const file of jsFiles) {
    stats.js += 1;
    const result = parseModule(file);
    parsed.set(file, result);
    if (!result.ast) continue;

    const names = new Set();
    for (const node of result.ast.body) {
        if (node.type === "ExportDefaultDeclaration") names.add("default");
        if (node.type === "ExportNamedDeclaration") {
            declarationNames(node.declaration, names);
            for (const specifier of node.specifiers || []) {
                addExport(names, specifier.exported?.name || specifier.exported?.value);
            }
        }
    }
    exportTable.set(file, names);
    stats.exports += names.size;
}

function resolveModule(fromFile, specifier) {
    if (!specifier.startsWith(".")) return null;
    const base = path.resolve(path.dirname(fromFile), specifier);
    const candidates = path.extname(base)
        ? [base]
        : [base, ...[...SOURCE_EXTENSIONS].map(ext => base + ext),
            path.join(base, "index.js"), path.join(base, "index.mjs")];
    return candidates.find(candidate => fileSet.has(candidate)) || null;
}

function visit(node, callback) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
        node.forEach(item => visit(item, callback));
        return;
    }
    if (typeof node.type === "string") callback(node);
    for (const [key, value] of Object.entries(node)) {
        if (["parent", "loc", "range", "tokens", "comments"].includes(key)) continue;
        if (value && typeof value === "object") visit(value, callback);
    }
}

for (const [file, result] of parsed) {
    if (!result.ast) continue;

    visit(result.ast, node => {
        let specifier = null;
        let importedNames = [];

        if (node.type === "ImportDeclaration") {
            specifier = node.source.value;
            importedNames = node.specifiers
                .filter(item => item.type === "ImportSpecifier" || item.type === "ImportDefaultSpecifier")
                .map(item => item.type === "ImportDefaultSpecifier"
                    ? "default"
                    : item.imported.name || item.imported.value);
        } else if (node.type === "ExportNamedDeclaration" && node.source) {
            specifier = node.source.value;
            importedNames = node.specifiers
                .filter(item => item.type === "ExportSpecifier")
                .map(item => item.local.name || item.local.value);
        } else if (node.type === "ImportExpression" && node.source?.type === "Literal") {
            specifier = node.source.value;
        }

        if (typeof specifier !== "string" || !specifier.startsWith(".")) return;

        stats.imports += 1;
        const target = resolveModule(file, specifier);
        if (!target) {
            fail(file, node.loc?.start.line, `模块文件不存在：${specifier}`);
            return;
        }

        if (importedNames.length) {
            const targetExports = exportTable.get(target) || new Set();
            for (const name of importedNames) {
                if (!targetExports.has(name)) {
                    fail(file, node.loc?.start.line,
                        `模块 ${specifier} 没有导出“${name}”`);
                }
            }
        }
    });
}

/* ESLint no-undef：捕获 diagram is not defined 等未声明标识符。 */
try {
    const eslint = new ESLint();
    const results = await eslint.lintFiles(["js/**/*.js", "scripts/**/*.mjs", "*.js"]);
    for (const result of results) {
        for (const message of result.messages) {
            if (message.ruleId === "no-undef" || message.fatal) {
                fail(result.filePath, message.line,
                    `${message.ruleId || "解析错误"}：${message.message}`);
            }
        }
    }
} catch (error) {
    fail(null, 1, `ESLint 执行失败：${error.message}`);
}

/* 对所有 JS 文件再执行 Node 语法检查，确保文件本身可解析。 */
for (const file of jsFiles) {
    const checked = spawnSync(process.execPath, ["--check", file], {
        cwd: ROOT,
        encoding: "utf8"
    });
    if (checked.status !== 0) {
        fail(file, 1, `node --check 失败：${(checked.stderr || checked.stdout).trim()}`);
    }
}

/* 统一解析本地静态资源路径。 */
function resolveAsset(fromFile, rawValue, line, kind) {
    const value = String(rawValue || "").trim().replace(/^['"]|['"]$/g, "");
    if (!value || value.startsWith("//") || /^(?:https?:|data:|blob:|javascript:|mailto:|tel:|#)/i.test(value)) return;

    const clean = value.split(/[?#]/, 1)[0];
    if (!clean) return;

    const target = clean.startsWith("/")
        ? path.resolve(ROOT, "." + clean)
        : path.resolve(path.dirname(fromFile), decodeURIComponent(clean));

    stats.assets += 1;
    if (!fileSet.has(target)) {
        fail(fromFile, line, `${kind}引用的文件不存在：${value}`);
    }
}

for (const file of htmlFiles) {
    stats.html += 1;
    const source = fs.readFileSync(file, "utf8");
    const isUnifiedCourseContent = relative(file).startsWith("html/stock_quant/content/");

    const attributes = ["src", "href", "poster", "data-src"];
    const attrPattern = new RegExp(
        `\\b(?:${attributes.join("|")})\\s*=\\s*(["'])(.*?)\\1`,
        "gi"
    );

    for (const match of source.matchAll(attrPattern)) {
        const line = source.slice(0, match.index).split("\n").length;
        const value = match[2].trim();
        if (isUnifiedCourseContent && ["../../css/article.css", "../../js/article.js"].includes(value)) continue;
        resolveAsset(file, value, line, "HTML");
    }

    for (const match of source.matchAll(/\bsrcset\s*=\s*(["'])(.*?)\1/gi)) {
        const line = source.slice(0, match.index).split("\n").length;
        for (const candidate of match[2].split(",")) {
            resolveAsset(file, candidate.trim().split(/\s+/)[0], line, "HTML srcset");
        }
    }
}

for (const file of cssFiles) {
    stats.css += 1;
    const source = fs.readFileSync(file, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "");

    for (const match of source.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
        const line = source.slice(0, match.index).split("\n").length;
        resolveAsset(file, match[2], line, "CSS url()");
    }

    for (const match of source.matchAll(/@import\s+(?:url\()?\s*(['"])(.*?)\1\s*\)?/gi)) {
        const line = source.slice(0, match.index).split("\n").length;
        resolveAsset(file, match[2], line, "CSS @import");
    }
}

/* JSON 文件必须能被严格解析。 */
for (const file of jsonFiles) {
    stats.json += 1;
    try {
        JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
        fail(file, 1, `JSON 格式错误：${error.message}`);
    }
}

/* 检查 JS 中显式使用 new URL("./asset", import.meta.url) 的静态资源。 */
for (const [file, result] of parsed) {
    if (!result.ast) continue;
    visit(result.ast, node => {
        if (
            node.type === "NewExpression" &&
            node.callee?.name === "URL" &&
            node.arguments?.[0]?.type === "Literal" &&
            typeof node.arguments[0].value === "string" &&
            node.arguments[1]?.type === "MetaProperty" &&
            node.arguments[1].meta?.name === "import" &&
            node.arguments[1].property?.name === "meta"
        ) {
            resolveAsset(file, node.arguments[0].value,
                node.loc?.start.line, "JavaScript URL");
        }
    });
}

console.log("\n=== Tutorial 项目统一引用检查 ===");
console.log(`JavaScript：${stats.js} 个文件；本地模块引用：${stats.imports}；导出符号：${stats.exports}`);
console.log(`HTML：${stats.html} 个；CSS：${stats.css} 个；JSON：${stats.json} 个；静态资源引用：${stats.assets} 个`);

if (failures.length) {
    console.error(`\n发现 ${failures.length} 个问题：`);
    for (const item of failures) {
        console.error(`✗ ${item.file}:${item.line}  ${item.message}`);
    }
    console.error("\n请修复以上问题后再提交。");
    process.exitCode = 1;
} else {
    console.log("\n✓ 模块路径、导出符号、未定义变量、JS 语法、HTML/CSS/JSON 与静态资源引用全部通过。");
}
