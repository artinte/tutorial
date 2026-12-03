import {
    paragraph,
    code,
    practice,
    thinking,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";


export const py_11_01 = lesson(
            "py-11-01",
            "什么是 Pythonic？",
            "理解 Pythonic 数据处理背后的思想，而不只是记住几种写法。",
            [

                paragraph(
                    "Pythonic 并不是简单地把代码写得更短。更重要的是使用符合 Python 思维的方式表达程序意图。"
                ),

                paragraph(
                    "在数据处理中，一个非常重要的思想是：不要总是先创建大量中间结果，而应该尽可能直接表达“我要对这批数据做什么”。"
                ),

                code(
                    `numbers = [1, 2, 3, 4, 5]

squares = []

for number in numbers:
    squares.append(number * number)

print(squares)`,
                    "传统写法"
                ),

                code(
                    `numbers = [1, 2, 3, 4, 5]

squares = [
    number * number
    for number in numbers
]

print(squares)`,
                    "Pythonic 写法"
                ),

                concepts([
                    "代码应该表达意图",
                    "数据处理应该尽量清晰",
                    "不是所有短代码都更好",
                    "复杂逻辑应该优先保证可读性",
                    "迭代是 Python 数据处理的重要基础"
                ]),

                callout(
                    "本章真正要学的东西",
                    "推导式只是入口。本章真正重要的是理解 Python 如何处理一批数据，以及为什么“一个一个产生数据”的方式非常重要。"
                ),

                thinking(
                    "思考",
                    "如果数据有 10 个元素，list 和 generator 的差别不明显。如果数据有 1000 万个元素呢？"
                )
            ]
        );


py_11_01.outcomes = [
    "解释 Pythonic 数据处理的核心原则",
    "判断何时应优先考虑可读性而不是缩短代码"
];


export default py_11_01;
