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
            "py-04-03",

            "Tuple：不可变的数据序列",

            "理解 tuple 与 list 的区别，并掌握元组解包。",

            [

                paragraph(
                    "Tuple（元组）和 List 很像，同样可以保存多个有顺序的数据。但是 Tuple 创建之后不能修改其中的元素。"
                ),

                code(
`point = (100, 200)

print(point)
print(point[0])
print(point[1])`,
                    "创建 Tuple"
                ),

                paragraph(
                    "如果尝试修改 Tuple，会产生 TypeError。"
                ),

                code(
`point = (100, 200)

# 取消注释后会报错
# point[0] = 300`,
                    "Tuple 不可修改"
                ),

                diagram(
                    "List 与 Tuple",
                    `
<div class="ds-diagram compare-diagram">

    <div class="compare-card">
        <div class="compare-title">List</div>
        <div class="compare-symbol">[ ]</div>
        <div class="compare-feature">有序</div>
        <div class="compare-feature">可以修改</div>
        <div class="compare-feature">适合动态数据</div>
    </div>

    <div class="compare-vs">VS</div>

    <div class="compare-card">
        <div class="compare-title">Tuple</div>
        <div class="compare-symbol">( )</div>
        <div class="compare-feature">有序</div>
        <div class="compare-feature">不能修改</div>
        <div class="compare-feature">适合固定数据</div>
    </div>

</div>
                    `,
                    "两者都保存有序数据，但可变性不同。"
                ),

                paragraph(
                    "例如一个二维坐标点，通常可以表示为 (x, y)。坐标属于一个整体，而且创建之后通常不希望被随意修改，这种场景就非常适合 Tuple。"
                ),

                code(
`point = (120, 80)

x = point[0]
y = point[1]

print("x =", x)
print("y =", y)`,
                    "坐标示例"
                ),

                paragraph(
                    "Tuple 最方便的特性之一是解包（unpacking）。可以直接把 Tuple 中的数据分别赋值给多个变量。"
                ),

                code(
`point = (120, 80)

x, y = point

print(x)
print(y)`,
                    "Tuple 解包"
                ),

                paragraph(
                    "实际上，解包并不只适用于 Tuple。只要一个对象包含多个可以依次取得的值，就经常可以使用这种方式。"
                ),

                code(
`user = ("Alice", 18, "Python")

name, age, skill = user

print(name)
print(age)
print(skill)`,
                    "多个变量解包"
                ),

                paragraph(
                    "交换两个变量时，Python 也可以利用这种特性。"
                ),

                code(
`a = 10
b = 20

a, b = b, a

print(a)
print(b)`,
                    "变量交换"
                ),

                paragraph(
                    "函数也可以返回多个值。Python 实际上会把这些返回值组合成一个 Tuple。"
                ),

                code(
`def get_user():
    return "Alice", 18, "Beijing"


name, age, city = get_user()

print(name)
print(age)
print(city)`,
                    "函数返回多个值"
                ),

                concepts([
                    "Tuple 使用圆括号表示",
                    "Tuple 有顺序",
                    "Tuple 不可以修改",
                    "Tuple 支持索引和切片",
                    "Tuple 可以进行解包",
                    "函数可以返回多个值"
                ]),

                practice(
                    "练习 5：坐标",
                    "创建一个包含 x、y、z 三个坐标的 Tuple，然后通过解包得到三个变量。",
`point = (100, 200, 300)

# 在这里完成代码
`
                ),

                thinking(
                    "什么时候使用 Tuple？",
                    "如果一组数据代表一个固定结构，并且不希望代码中的其他部分随意修改它，那么 Tuple 往往比 List 更合适。"
                )
            ]
        );

section.outcomes = [
    "能够创建空元组、单元素元组并进行解包",
    "能够解释元组不可变的含义，并判断元组与列表的适用场景"
];

section.content.push(
        heading("创建只有一个元素的元组"),

        paragraph("创建单元素元组时，逗号不能省略。括号通常用于分组，但真正让它成为元组的是逗号。空元组可以写成 ()。"),

        code(`one = ("Python",)
not_a_tuple = ("Python")
empty = ()

print(type(one))
print(type(not_a_tuple))
print(type(empty))`, "单元素元组与空元组"),

        heading("元组解包与星号接收"),

        paragraph("元组可以一次性把多个元素赋值给多个变量，这叫解包。变量数量必须与元素数量对应；使用带星号的变量可以接收剩余元素，并将它们收集为列表。"),

        code(`person = ("Alice", 20, "Shanghai")
name, age, city = person

print(name, age, city)

numbers = (10, 20, 30, 40, 50)
first, *middle, last = numbers

print(first)
print(middle)
print(last)`, "元组解包"),

        heading("不可变不等于内部对象绝对不能变化"),

        paragraph("元组不能重新绑定某个位置上的元素，但如果元组内部保存的是列表等可变对象，该对象自身仍然可以修改。这是“容器不可变”和“对象可变”之间的区别。"),

        code(`profile = ("Alice", ["Python", "SQL"])

# 元组中的列表仍然可以修改
profile[1].append("HTML")

print(profile)

# 下面的赋值不允许：
# profile[0] = "Bob"`, "元组中包含可变对象"),

        note("元组适合什么场景？", "当一组数据的结构固定、希望表达一个不可重新赋值的记录时，可以考虑元组。例如二维坐标 (x, y)、RGB 颜色 (r, g, b)。如果需要频繁增删元素，列表通常更合适。"),

        practice("练习 15：坐标解包", "使用元组保存三个点的坐标，分别解包 x、y，并计算两个点之间的水平和垂直距离。", `point_a = (3, 5)
point_b = (8, 2)

# 解包坐标
# 计算水平和垂直距离
`)
);

export const py_04_03 = section;
export default section;
