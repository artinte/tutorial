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


export const py_11_03 = lesson(
            "py-11-03",
            "Dict / Set Comprehension",
            "使用推导式构造字典和集合。",
            [

                code(
                    `numbers = range(1, 6)

squares = {
    number: number * number
    for number in numbers
}

print(squares)`,
                    "Dict Comprehension"
                ),

                code(
                    `words = [
    "python",
    "java",
    "python",
    "rust"
]

lengths = {
    word: len(word)
    for word in words
}

print(lengths)`,
                    "字典推导式"
                ),

                code(
                    `numbers = [1, 2, 2, 3, 3, 4]

unique_even = {
    number
    for number in numbers
    if number % 2 == 0
}

print(unique_even)`,
                    "Set Comprehension"
                ),

                paragraph(
                    "这些写法的核心仍然没有改变：遍历数据、转换数据、过滤数据，只是最终的数据结构不同。"
                ),

                concepts([
                    "[] → list comprehension",
                    "{} + key:value → dict comprehension",
                    "{} → set comprehension",
                    "推导式适合表达简单的数据转换",
                    "逻辑过于复杂时应该使用普通 for 循环"
                ]),

                practice(
                    "练习 88：成绩映射",
                    "把学生姓名和成绩两个列表转换成一个 name → score 字典。"
                ),

                practice(
                    "练习 89：数据去重",
                    "使用集合推导式提取一组数据中的所有偶数。"
                )
            ]
        );


py_11_03.outcomes = [
    "使用字典推导式构造键值映射",
    "使用集合推导式完成去重与条件筛选"
];


export default py_11_03;
