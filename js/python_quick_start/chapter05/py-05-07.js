/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-07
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

export const py_05_07 =         lesson(
            "py-05-07",

            "综合项目：文本分析器",

            "把字符串、List、Dictionary、Set、循环和函数组合起来，完成一个小型文本分析程序。",

            [

                paragraph(
                    "现在我们把这一章学过的内容组合起来，做一个真正的小项目：文本分析器。"
                ),

                paragraph(
                    "我们的程序将完成以下任务："
                ),

                concepts([
                    "统计文本行数",
                    "统计字符数量",
                    "统计单词数量",
                    "统计不同单词数量",
                    "统计单词频率",
                    "寻找出现次数最多的单词",
                    "统计指定关键词",
                    "输出简单分析报告"
                ]),

                code(
                    `text = """
Python is easy to learn.
Python is powerful.
Python is popular.
Python is used in data science.
"""

print(text)`,
                    "准备文本"
                ),

                paragraph(
                    "第一步，先清理文本。"
                ),

                code(
                    `clean_text = text.strip()

print(clean_text)`,
                    "清理文本"
                ),

                paragraph(
                    "第二步，把文本拆成行。"
                ),

                code(
                    `lines = clean_text.splitlines()

print("行数：", len(lines))`,
                    "统计行数"
                ),

                paragraph(
                    "第三步，把文本拆成单词。"
                ),

                code(
                    `words = clean_text.lower().split()

print("单词数：", len(words))`,
                    "统计单词"
                ),

                paragraph(
                    "第四步，使用 Set 得到不同单词。"
                ),

                code(
                    `unique_words = set(words)

print("不同单词数：", len(unique_words))`,
                    "统计不同单词"
                ),

                paragraph(
                    "第五步，使用 Dictionary 统计词频。"
                ),

                code(
                    `counter = {}

for word in words:

    counter[word] = counter.get(word, 0) + 1

print(counter)`,
                    "统计词频"
                ),

                paragraph(
                    "然后可以找到出现次数最多的单词。"
                ),

                code(
                    `most_common_word = None
most_common_count = 0

for word, count in counter.items():

    if count > most_common_count:

        most_common_word = word
        most_common_count = count


print(
    "出现最多：",
    most_common_word,
    most_common_count
)`,
                    "寻找最高频单词"
                ),

                paragraph(
                    "最后，把这些结果组织成一个函数。"
                ),

                code(
                    `def analyze_text(text):

    text = text.strip()

    lines = text.splitlines()

    words = text.lower().split()

    unique_words = set(words)

    counter = {}

    for word in words:
        counter[word] = counter.get(word, 0) + 1

    most_common_word = None
    most_common_count = 0

    for word, count in counter.items():

        if count > most_common_count:
            most_common_word = word
            most_common_count = count

    return {
        "lines": len(lines),
        "words": len(words),
        "unique_words": len(unique_words),
        "counter": counter,
        "most_common_word": most_common_word,
        "most_common_count": most_common_count
    }


text = """
Python is easy to learn.
Python is powerful.
Python is popular.
Python is used in data science.
"""

result = analyze_text(text)

print("行数：", result["lines"])
print("单词数：", result["words"])
print("不同单词：", result["unique_words"])
print(
    "最高频单词：",
    result["most_common_word"]
)`,
                    "完整文本分析器"
                ),

                callout(
                    "这就是前四章开始产生的效果",
                    "这个小项目同时使用了变量、字符串、条件、循环、函数、List、Dictionary 和 Set。你已经不是在孤立地学习语法，而是在组合这些工具解决问题。"
                ),

                practice(
                    "综合练习：升级文本分析器",
                    "给文本分析器增加以下功能：统计指定关键词、忽略标点符号、显示最高频的 3 个单词。",
                    `def analyze_text(text):

    # 在这里继续完善
    pass


text = """
Python is easy to learn.
Python is powerful.
Python is popular.
Python is used in data science.
"""

result = analyze_text(text)

print(result)
`
                ),

                checklist([
                    "我理解字符串索引",
                    "我会使用字符串切片",
                    "我理解字符串不可变",
                    "我会使用 strip、split、join、replace",
                    "我会使用 find 和 count",
                    "我会使用 startswith 和 endswith",
                    "我会使用 lower 和 upper",
                    "我会使用 f-string",
                    "我能进行文本清洗",
                    "我能统计字符和单词",
                    "我会使用 Dictionary 做频率统计",
                    "我会使用 Set 做去重",
                    "我能解决基础字符串算法题",
                    "我理解两遍扫描的基本思路",
                    "我能完成一个简单文本分析器"
                ]),

                note(
                    "下一章",
                    "下一章将进入模块、Package 和 Python 环境。你会开始学习如何把越来越大的程序拆成多个文件，并理解 import、模块、第三方库以及虚拟环境。"
                )
            ]
        );

py_05_07.outcomes = [
    "能组合字符串、列表、字典、集合、循环和函数编写文本分析器",
    "能统计文本行数、单词数、不同单词数和单词频率",
    "能根据分析结果生成摘要，并独立扩展关键词统计与高频词报告"
];

export default py_05_07;
