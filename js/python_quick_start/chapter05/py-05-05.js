/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-05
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

export const py_05_05 =         lesson(
            "py-05-05",

            "文本统计：把字符串变成数据",

            "使用 List、Dictionary 和 Set 对文本进行统计分析。",

            [

                paragraph(
                    "字符串本身只是文本，但经过统计以后，它就变成了可以分析的数据。"
                ),

                paragraph(
                    "最简单的统计是字符数量。"
                ),

                code(
                    `text = "Python"

print("字符数：", len(text))`,
                    "字符数量"
                ),

                paragraph(
                    "如果要统计多个字符出现的次数，可以使用 Dictionary。"
                ),

                code(
                    `text = "banana"

counter = {}

for char in text:

    if char not in counter:
        counter[char] = 0

    counter[char] += 1

print(counter)`,
                    "字符频率统计"
                ),

                diagram(
                    "字符频率统计",
                    `
<div class="ds-diagram frequency-diagram">

    <div class="frequency-source">
        banana
    </div>

    <div class="frequency-arrow">
        ↓
    </div>

    <div class="frequency-grid">

        <div>
            <strong>b</strong>
            <span>1</span>
        </div>

        <div>
            <strong>a</strong>
            <span>3</span>
        </div>

        <div>
            <strong>n</strong>
            <span>2</span>
        </div>

    </div>

</div>
                    `,
                    "Dictionary 可以把“字符”映射到“出现次数”。"
                ),

                paragraph(
                    "统计单词的思路完全一样。先 split 成单词，再使用 Dictionary 统计。"
                ),

                code(
                    `text = "python is easy and python is powerful"

words = text.lower().split()

counter = {}

for word in words:

    if word not in counter:
        counter[word] = 0

    counter[word] += 1

print(counter)`,
                    "单词频率统计"
                ),

                paragraph(
                    "我们还可以统计文本中的行数。"
                ),

                code(
                    `text = """Python
Java
Go
Rust"""

lines = text.splitlines()

print("行数：", len(lines))`,
                    "行数统计"
                ),

                paragraph(
                    "splitlines() 是处理多行文本时非常实用的方法。"
                ),

                paragraph(
                    "现在把前面学过的知识组合起来，我们可以做一个简单的文本分析器。"
                ),

                code(
                    `text = """
Python is easy to learn.
Python is powerful.
Python is popular.
"""

lines = text.strip().splitlines()

words = text.lower().split()

unique_words = set(words)

print("行数：", len(lines))
print("单词数：", len(words))
print("不同单词数：", len(unique_words))`,
                    "简单文本分析"
                ),

                practice(
                    "练习 50：字数统计",
                    "统计一段文本的字符数、单词数和行数。",
                    `text = """
Python is easy.
Python is powerful.
Python is popular.
"""

# 在这里完成代码
`
                ),

                practice(
                    "练习 51：关键词统计",
                    "统计指定关键词在文本中出现的次数，不区分大小写。",
                    `text = """
Python is easy.
Python is powerful.
Python is popular.
"""

keyword = "python"

# 在这里完成代码
`
                ),

                practice(
                    "练习 52：词频统计",
                    "统计文本中每个单词出现的次数。",
                    `text = """
python java python go
java python rust go
"""

# 在这里完成代码
`
                ),

                concepts([
                    "字符串可以转换成 List",
                    "List 可以转换成 Set",
                    "Dictionary 可以用于统计频率",
                    "splitlines() 可以处理多行文本",
                    "文本处理本质上经常是多个数据结构的组合"
                ])
            ]
        );

py_05_05.outcomes = [
    "能将文本拆分为单词列表并统计字符、单词和不同单词数量",
    "能使用字典统计词频并根据统计结果筛选信息",
    "能使用集合去重并识别文本中的不同元素"
];

export default py_05_05;
