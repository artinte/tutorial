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


export const py_11_05 = lesson(
            "py-11-05",
            "any、all、sorted 与 key",
            "进一步理解 Python 对数据集合的处理方式。",
            [

                code(
                    `scores = [88, 91, 76, 95]

print(any(
    score >= 90
    for score in scores
))

print(all(
    score >= 60
    for score in scores
))`,
                    "any / all"
                ),

                paragraph(
                    "any 用于判断“是否至少有一个满足条件”，all 用于判断“是否全部满足条件”。"
                ),

                code(
                    `students = [
    ("Alice", 95),
    ("Bob", 82),
    ("Charlie", 91)
]

students = sorted(
    students,
    key=lambda student: student[1],
    reverse=True
)

print(students)`,
                    "sorted + key"
                ),

                paragraph(
                    "key 参数非常重要。它告诉 sorted：应该根据对象的哪一部分进行排序。"
                ),

                concepts([
                    "any：存在一个满足条件",
                    "all：全部满足条件",
                    "sorted：生成排序后的新序列",
                    "key：告诉 Python 如何比较对象",
                    "这些工具可以减少大量手写循环"
                ]),

                practice(
                    "练习 92：成绩检查",
                    "判断一个班级是否所有学生都及格，以及是否有人达到优秀。"
                ),

                practice(
                    "练习 93：商品排序",
                    "按照价格、库存或者商品名称对商品列表进行排序。"
                )
            ]
        );


py_11_05.outcomes = [
    "使用 any 和 all 表达集合条件判断",
    "使用 sorted 的 key 参数按指定字段排序"
];


export default py_11_05;
