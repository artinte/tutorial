/* 第四章独立小节：统一使用共享内容构造器。 */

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

const section = lesson(
            "py-04-01",

            "List：最常用的数据容器",

            "理解列表、索引、切片、遍历和修改。",

            [

                paragraph(
                    "程序经常需要同时保存很多数据。例如一组学生成绩、一组商品、一组城市名称，或者一周每天的温度。如果每个数据都使用一个变量保存，程序很快就会变得难以维护。"
                ),

                code(
`score1 = 88
score2 = 92
score3 = 76
score4 = 95

print(score1)
print(score2)
print(score3)
print(score4)`,
                    "没有数据结构时"
                ),

                paragraph(
                    "Python 最常用的数据容器之一就是 list（列表）。列表可以把多个值放到同一个变量中，而且列表中的元素可以按照位置访问，也可以增加、删除和修改。"
                ),

                code(
`scores = [88, 92, 76, 95]

print(scores)

print(scores[0])
print(scores[1])
print(scores[2])
print(scores[3])`,
                    "创建 List"
                ),

                paragraph(
                    "列表中的每一个元素都有一个位置编号，这个编号叫做索引（index）。Python 的索引从 0 开始，而不是从 1 开始。"
                ),

                diagram(
                    "List 的索引结构",
                    `
<div class="ds-diagram list-index-diagram">

    <div class="ds-code-line">
        numbers = [10, 20, 30, 40]
    </div>

    <div class="ds-index-row">
        <span>索引</span>
        <b>0</b>
        <b>1</b>
        <b>2</b>
        <b>3</b>
    </div>

    <div class="ds-value-row">
        <span>值</span>
        <strong>10</strong>
        <strong>20</strong>
        <strong>30</strong>
        <strong>40</strong>
    </div>

    <div class="ds-index-row negative">
        <span>负索引</span>
        <b>-4</b>
        <b>-3</b>
        <b>-2</b>
        <b>-1</b>
    </div>

</div>
                    `,
                    "正索引从 0 开始；负索引从 -1 开始。"
                ),

                code(
`numbers = [10, 20, 30, 40]

print(numbers[0])
print(numbers[1])

print(numbers[-1])
print(numbers[-2])`,
                    "正索引与负索引"
                ),

                paragraph(
                    "负索引非常方便。-1 表示最后一个元素，-2 表示倒数第二个元素。"
                ),

                code(
`names = ["Alice", "Bob", "Charlie", "David"]

print(names[-1])
print(names[-2])`,
                    "访问最后几个元素"
                ),

                paragraph(
                    "除了访问元素，还可以直接修改列表中的元素。"
                ),

                code(
`names = ["Alice", "Bob", "Charlie"]

names[1] = "Ben"

print(names)`,
                    "修改 List"
                ),

                paragraph(
                    "List 是可变（mutable）的数据结构。这意味着创建之后仍然可以修改它。"
                ),

                callout(
                    "重要概念",
                    "List 的核心特点可以概括为：有顺序、有索引、可以重复、可以修改。"
                ),

                paragraph(
                    "列表还支持切片（slice）。切片可以一次取得列表中的一部分数据。基本形式是 start:stop:step，其中 stop 不包含在结果中。"
                ),

                diagram(
                    "List 切片",
                    `
<div class="ds-diagram slice-diagram">

    <div class="slice-expression">
        numbers[1:4]
    </div>

    <div class="slice-boxes">
        <span>10</span>
        <span class="selected">20</span>
        <span class="selected">30</span>
        <span class="selected">40</span>
        <span>50</span>
    </div>

    <div class="slice-index">
        <span>0</span>
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
    </div>

    <div class="slice-arrow">
        取索引 1、2、3，不包含 4
    </div>

</div>
                    `,
                    "切片的 stop 位置永远不包含在结果中。"
                ),

                code(
`numbers = [10, 20, 30, 40, 50]

print(numbers[1:4])
print(numbers[:3])
print(numbers[2:])
print(numbers[::2])
print(numbers[::-1])`,
                    "List 切片"
                ),

                paragraph(
                    "切片不仅可以取中间一段，还可以通过省略 start 或 stop 来表示从开头取到某个位置，或者从某个位置取到结尾。step 则控制步长。"
                ),

                code(
`numbers = [0, 1, 2, 3, 4, 5, 6, 7]

print(numbers[:4])
print(numbers[4:])
print(numbers[::2])
print(numbers[1::2])
print(numbers[::-1])`,
                    "不同切片方式"
                ),

                paragraph(
                    "列表最常见的操作之一就是遍历。for 循环可以依次访问列表中的每个元素。"
                ),

                code(
`names = ["Alice", "Bob", "Charlie"]

for name in names:
    print(name)`,
                    "遍历 List"
                ),

                paragraph(
                    "可以把列表理解成一个有顺序的“盒子集合”。索引负责告诉 Python：我要取第几个盒子；切片负责告诉 Python：我要取哪一段盒子；for 循环则负责依次打开这些盒子。"
                ),

                concepts([
                    "List：有序的数据集合",
                    "索引从 0 开始",
                    "负索引从 -1 开始",
                    "List 可以修改",
                    "切片可以获取一部分数据",
                    "for 可以遍历 List"
                ]),

                practice(
                    "练习 1：访问列表元素",
                    "创建一个包含 5 个城市名称的列表，分别打印第一个城市、最后一个城市和中间的城市。",
`cities = ["Beijing", "Shanghai", "Shenzhen", "Hangzhou", "Chengdu"]

# 在这里完成代码
`
                ),

                practice(
                    "练习 2：列表切片",
                    "创建一个 1 到 10 的列表，分别打印前 3 个数字、后 3 个数字以及所有偶数。",
`numbers = list(range(1, 11))

# 在这里完成代码
`
                ),

                thinking(
                    "思考",
                    "为什么 Python 的列表索引从 0 开始，而不是从 1 开始？这种设计对于切片有什么好处？"
                )
            ]
        );

section.outcomes = [
    "能够创建列表并使用正索引、负索引和切片访问元素",
    "能够遍历列表、修改元素，并使用列表推导式筛选或生成新列表"
];

section.content.push(
        heading("列表常用操作与边界情况"),

        paragraph("列表的长度可以通过 len() 获取。访问索引前可以先判断列表是否为空，避免空列表访问下标时出现 IndexError。索引越界也会产生 IndexError；切片则通常会自动截取可用范围，不会因为 stop 超出长度而报错。"),

        code(`scores = [88, 92, 76, 95]

print("数量：", len(scores))
print("第一个：", scores[0] if scores else "暂无成绩")

if scores:
    print("最后一个：", scores[-1])

print("前 20 个：", scores[:20])`, "列表长度、空列表与安全访问"),

        heading("列表推导式"),

        paragraph("列表推导式可以把“遍历一个序列并生成新列表”的常见操作写得更紧凑。基本形式是 [表达式 for 变量 in 可迭代对象]，也可以增加 if 条件筛选。初学时先保证读得懂，再考虑是否使用简写。"),

        code(`numbers = [1, 2, 3, 4, 5, 6]

squares = [number ** 2 for number in numbers]
evens = [number for number in numbers if number % 2 == 0]

print(squares)
print(evens)`, "生成新列表与条件筛选"),

        note("不要在遍历时随意修改原列表", "如果一边遍历列表一边删除元素，可能跳过后续元素或造成难以理解的结果。需要筛选时，通常创建一个新列表更稳妥，例如 [x for x in numbers if 条件]。"),

        practice("练习 13：温度筛选", "给定一组每日温度，创建一个新列表，只保留高于 25 度的温度，并计算这些温度的平均值。", `temperatures = [21, 27, 30, 24, 29, 22, 31]

# 创建筛选后的列表
# 计算平均值
`)
);

export const py_04_01 = section;
export default section;
