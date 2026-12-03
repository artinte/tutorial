/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-04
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

export const py_05_04 =         lesson(
            "py-05-04",

            "文本清洗与标准化",

            "学习如何把现实世界中混乱的文本转换成统一的数据。",

            [

                paragraph(
                    "现实世界的数据往往并不干净。用户可能输入多余空格、大小写不一致、不同格式的电话号码，或者把同一个词写成不同形式。"
                ),

                code(
                    `names = [
    " Alice ",
    "alice",
    " ALICE",
    "Bob ",
    " bob"
]

for name in names:
    print(name)`,
                    "原始数据"
                ),

                paragraph(
                    "处理文本时，一个常见思路是先 strip，再统一大小写。"
                ),

                code(
                    `names = [
    " Alice ",
    "alice",
    " ALICE",
    "Bob ",
    " bob"
]

cleaned = []

for name in names:

    name = name.strip()
    name = name.lower()

    cleaned.append(name)

print(cleaned)`,
                    "标准化文本"
                ),

                paragraph(
                    "lower() 可以转换成小写，upper() 可以转换成大写，title() 可以把单词首字母转换成大写。"
                ),

                code(
                    `text = "Hello Python World"

print(text.lower())
print(text.upper())
print(text.title())`,
                    "大小写转换"
                ),

                paragraph(
                    "如果我们想消除大小写造成的差异，可以统一使用 lower()。"
                ),

                code(
                    `keyword = "Python"

texts = [
    "I like Python",
    "PYTHON is powerful",
    "python is easy"
]

for text in texts:

    if keyword.lower() in text.lower():
        print("找到 Python：", text)`,
                    "忽略大小写搜索"
                ),

                paragraph(
                    "文本标准化通常不是一步完成，而是多个步骤组合起来。"
                ),

                code(
                    `text = "   Hello, PYTHON!!!   "

text = text.strip()
text = text.lower()
text = text.replace("!!!", "")

print(text)`,
                    "多步骤清洗"
                ),

                paragraph(
                    "还可以把一段文本拆成单词，然后过滤掉不需要的内容。"
                ),

                code(
                    `text = "Python is powerful and Python is easy"

words = text.lower().split()

print(words)`,
                    "文本拆词"
                ),

                paragraph(
                    "结合 Set，可以快速得到不重复的单词。"
                ),

                code(
                    `text = "Python is powerful and Python is easy"

words = text.lower().split()

unique_words = set(words)

print(unique_words)`,
                    "提取唯一单词"
                ),

                practice(
                    "练习 48：用户名标准化",
                    "将下面的用户名全部转换成统一的小写格式，并删除两端空格。",
                    `users = [
    " Alice ",
    "BOB",
    " Charlie",
    "alice "
]

# 在这里完成代码
`
                ),

                practice(
                    "练习 49：关键词搜索",
                    "不区分大小写，判断一组文章中哪些文章包含 Python。",
                    `articles = [
    "Python is easy to learn.",
    "Java is also popular.",
    "PYTHON is widely used.",
    "Rust is fast."
]

# 在这里完成代码
`
                ),

                thinking(
                    "数据清洗为什么重要？",
                    "如果同一个用户可能写成 Alice、alice、 ALICE，那么程序会不会把他们当成三个不同的人？文本标准化就是在解决这类问题。"
                )
            ]
        );

py_05_04.outcomes = [
    "能将大小写、空白和格式不一致的文本规范化",
    "能组合字符串方法清理用户输入并处理空字符串",
    "能把原始文本转换为适合后续比较和统计的标准形式"
];

export default py_05_04;
