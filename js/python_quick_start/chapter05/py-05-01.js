/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-01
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

export const py_05_01 =         lesson(
            "py-05-01",

            "字符串索引与切片",

            "理解字符串的基本结构，掌握索引、切片和反向访问。",

            [

                paragraph(
                    "字符串（string）是 Python 中最常见的数据类型之一。姓名、标题、文件名、URL、代码、新闻、聊天内容，本质上都可以表示成字符串。"
                ),

                code(
                    `name = "Python"

print(name)

print(type(name))`,
                    "创建字符串"
                ),

                paragraph(
                    "Python 字符串可以使用单引号或双引号创建。两者在大多数情况下没有本质区别。"
                ),

                code(
                    `name1 = "Python"
name2 = 'Python'

print(name1)
print(name2)`,
                    "单引号与双引号"
                ),

                paragraph(
                    "字符串中的每一个字符都有自己的位置，也就是索引。索引从 0 开始。"
                ),

                diagram(
                    "字符串索引",
                    `
<div class="ds-diagram string-index-diagram">

    <div class="ds-code-line">
        text = "Python"
    </div>

    <div class="ds-index-row">
        <span>索引</span>
        <b>0</b>
        <b>1</b>
        <b>2</b>
        <b>3</b>
        <b>4</b>
        <b>5</b>
    </div>

    <div class="ds-value-row">
        <span>字符</span>
        <strong>P</strong>
        <strong>y</strong>
        <strong>t</strong>
        <strong>h</strong>
        <strong>o</strong>
        <strong>n</strong>
    </div>

    <div class="ds-index-row negative">
        <span>负索引</span>
        <b>-6</b>
        <b>-5</b>
        <b>-4</b>
        <b>-3</b>
        <b>-2</b>
        <b>-1</b>
    </div>

</div>
                    `,
                    "字符串和 List 一样，也可以通过索引访问单个元素。"
                ),

                code(
                    `text = "Python"

print(text[0])
print(text[1])
print(text[2])

print(text[-1])
print(text[-2])`,
                    "字符串索引"
                ),

                paragraph(
                    "字符串也支持切片。切片的规则和 List 基本一致：start 包含，stop 不包含。"
                ),

                code(
                    `text = "Python"

print(text[0:2])
print(text[2:5])
print(text[:3])
print(text[3:])
print(text[::-1])`,
                    "字符串切片"
                ),

                paragraph(
                    "因此，前面学过的 List 切片规则，在字符串上同样适用。"
                ),

                code(
                    `text = "ABCDEFGHIJ"

print(text[0:5])
print(text[5:])
print(text[::2])
print(text[1::2])
print(text[::-1])`,
                    "更多切片"
                ),

                paragraph(
                    "字符串和 List 有一个非常重要的区别：字符串是不可变（immutable）的。也就是说，不能直接修改某一个字符。"
                ),

                code(
                    `text = "Python"

# 下面的代码会产生 TypeError
# text[0] = "J"`,
                    "字符串不可变"
                ),

                paragraph(
                    "如果希望修改字符串，通常需要创建一个新的字符串。"
                ),

                code(
                    `text = "Python"

text = "J" + text[1:]

print(text)`,
                    "创建新的字符串"
                ),

                paragraph(
                    "字符串可以使用 len() 获取长度。"
                ),

                code(
                    `text = "Python"

print(len(text))`,
                    "字符串长度"
                ),

                paragraph(
                    "Python 字符串支持 Unicode，因此可以直接处理中文等非 ASCII 文本。"
                ),

                code(
                    `text = "你好，Python"

print(text)
print(len(text))
print(text[0])
print(text[-1])`,
                    "中文字符串"
                ),

                concepts([
                    "字符串是一组有顺序的字符",
                    "索引从 0 开始",
                    "支持负索引",
                    "支持切片",
                    "字符串是不可变对象",
                    "len() 可以获取字符串长度",
                    "Python 字符串支持 Unicode"
                ]),

                practice(
                    "练习 40：反转字符串",
                    "给定一个字符串，输出它的反转结果。先尝试使用切片完成。",
                    `text = "Python"

# 在这里完成代码
`
                ),

                practice(
                    "练习 41：提取信息",
                    "给定一个固定格式的字符串，例如 user-2026-python，从中提取用户名、年份和语言。",
                    `text = "user-2026-python"

# 在这里完成代码
`
                ),

                practice(
                    "练习 42：获取文件扩展名",
                    "给定一个文件名，例如 report.pdf，提取文件的扩展名。",
                    `filename = "report.pdf"

# 在这里完成代码
`
                ),

                thinking(
                    "思考",
                    "为什么字符串不能直接修改某一个字符？如果字符串是可变的，会带来哪些潜在问题？"
                )
            ]
        );

py_05_01.outcomes = [
    "能使用正向索引和负向索引读取字符串中的指定字符",
    "能使用切片提取子串、设置步长并反转字符串",
    "能解释字符串不可变的含义，并通过创建新字符串完成内容修改",
    "能根据给定格式提取用户名、年份和文件扩展名"
];

export default py_05_01;
