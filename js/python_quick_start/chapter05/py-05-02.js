/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-02
========================================================= */

import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";

export const py_05_02 =         lesson(
            "py-05-02",

            "常用字符串方法",

            "掌握 split、join、strip、replace、find、count 等高频字符串操作。",

            [

                paragraph(
                    "字符串真正强大的地方，不只是索引和切片，而是 Python 提供的大量字符串方法。"
                ),

                paragraph(
                    "strip() 可以删除字符串两端的空白字符。它特别适合进行用户输入和文本数据清洗。"
                ),

                code(
                    `text = "   Python   "

print(text)
print(text.strip())`,
                    "strip()"
                ),

                paragraph(
                    "lstrip() 只删除左侧空白，rstrip() 只删除右侧空白。"
                ),

                code(
                    `text = "   Python   "

print(text.lstrip())
print(text.rstrip())`,
                    "lstrip / rstrip"
                ),

                paragraph(
                    "replace() 可以把字符串中的一部分内容替换成另一部分内容。"
                ),

                code(
                    `text = "I like Java"

text = text.replace("Java", "Python")

print(text)`,
                    "replace()"
                ),

                paragraph(
                    "replace() 不会修改原字符串，而是返回一个新的字符串。"
                ),

                code(
                    `text = "hello world"

result = text.replace("world", "Python")

print(text)
print(result)`,
                    "replace() 返回新字符串"
                ),

                paragraph(
                    "split() 可以把一个字符串按照指定分隔符拆成 List。"
                ),

                code(
                    `text = "Python,Java,Go"

languages = text.split(",")

print(languages)`,
                    "split()"
                ),

                paragraph(
                    "如果不指定参数，split() 默认按照空白字符进行分割。"
                ),

                code(
                    `text = "Python Java Go Rust"

languages = text.split()

print(languages)`,
                    "split() 默认行为"
                ),

                paragraph(
                    "join() 则正好相反。它可以把多个字符串连接成一个字符串。"
                ),

                code(
                    `languages = ["Python", "Java", "Go"]

result = " / ".join(languages)

print(result)`,
                    "join()"
                ),

                diagram(
                    "split 与 join",
                    `
<div class="ds-diagram split-join-diagram">

    <div class="split-box">
        Python,Java,Go
    </div>

    <div class="diagram-arrow">
        split(",") ↓
    </div>

    <div class="split-list">
        <span>Python</span>
        <span>Java</span>
        <span>Go</span>
    </div>

    <div class="diagram-arrow">
        join(" / ") ↑
    </div>

    <div class="split-box result">
        Python / Java / Go
    </div>

</div>
                    `,
                    "split 负责拆分，join 负责重新组合。"
                ),

                paragraph(
                    "find() 可以查找子字符串第一次出现的位置。如果找不到，则返回 -1。"
                ),

                code(
                    `text = "Python is powerful"

print(text.find("Python"))
print(text.find("power"))
print(text.find("Java"))`,
                    "find()"
                ),

                paragraph(
                    "index() 也可以查找位置，但如果找不到目标，会抛出异常。"
                ),

                code(
                    `text = "Python is powerful"

print(text.index("Python"))

# 下面会产生 ValueError
# print(text.index("Java"))`,
                    "find 与 index"
                ),

                paragraph(
                    "count() 可以统计某个子字符串出现的次数。"
                ),

                code(
                    `text = "banana"

print(text.count("a"))
print(text.count("na"))`,
                    "count()"
                ),

                paragraph(
                    "startswith() 和 endswith() 可以判断字符串是否以某个内容开始或结束。"
                ),

                code(
                    `filename = "report.pdf"

print(filename.startswith("report"))
print(filename.endswith(".pdf"))
print(filename.endswith(".png"))`,
                    "startswith / endswith"
                ),

                paragraph(
                    "字符串还有很多用于判断内容的方法，例如 isdigit()、isalpha()、isalnum()、isspace()。"
                ),

                code(
                    `print("123".isdigit())
print("Python".isalpha())
print("Python123".isalnum())
print("   ".isspace())`,
                    "字符串判断"
                ),

                concepts([
                    "strip()：删除两端空白",
                    "replace()：替换内容",
                    "split()：字符串 → List",
                    "join()：List → 字符串",
                    "find()：查找位置",
                    "count()：统计次数",
                    "startswith()：判断开头",
                    "endswith()：判断结尾",
                    "isdigit()：判断数字",
                    "isalpha()：判断字母"
                ]),

                practice(
                    "练习 43：文本清洗",
                    "清理一段包含多余空格和特殊字符的文本。",
                    `text = "   Hello, Python!!!   "

# 要求：
# 1. 去掉两端空格
# 2. 去掉 !!!
# 3. 输出最终结果
`
                ),

                practice(
                    "练习 44：CSV 数据拆分",
                    "将一行简单的 CSV 数据拆分成字段。",
                    `line = "Alice,18,Beijing,Python"

# 在这里完成代码
`
                ),

                practice(
                    "练习 45：文件类型判断",
                    "判断文件名是 PDF、PNG、JPG 还是其他类型。",
                    `filename = "report.pdf"

# 在这里完成代码
`
                ),

                note(
                    "实际开发",
                    "split、join、strip、replace 是 Python 文本处理里非常高频的四个方法。后面处理 CSV、日志、配置文件、用户输入时会反复使用。"
                )
            ]
        );

py_05_02.outcomes = [
    "能使用 strip、lstrip 和 rstrip 清理字符串两端的空白",
    "能使用 replace、split 和 join 完成文本替换、拆分与拼接",
    "能使用 find、count、startswith 和 endswith 完成查找与判断",
    "能区分 find 与 index 在目标不存在时的行为"
];

export default py_05_02;
