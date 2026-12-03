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


export const py_11_02 = lesson(
            "py-11-02",
            "List Comprehension",
            "使用列表推导式进行映射、过滤和组合。",
            [

                code(
                    `numbers = [1, 2, 3, 4, 5]

squares = [
    number * number
    for number in numbers
]

print(squares)`,
                    "列表推导式"
                ),

                code(
                    `numbers = range(1, 11)

even_numbers = [
    number
    for number in numbers
    if number % 2 == 0
]

print(even_numbers)`,
                    "过滤"
                ),

                code(
                    `names = ["alice", "bob", "charlie"]

names = [
    name.upper()
    for name in names
]

print(names)`,
                    "转换"
                ),

                paragraph(
                    "列表推导式可以理解为：遍历一组数据，对每一个元素进行转换，并根据需要过滤元素，最后生成一个新的列表。"
                ),

                diagram(
                    "List Comprehension",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>原始数据</strong>
                            <span>1, 2, 3, 4, 5</span>
                        </div>

                        <div class="diagram-arrow">↓ 遍历</div>

                        <div class="diagram-box">
                            <strong>转换 / 过滤</strong>
                            <span>x → x²</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>新列表</strong>
                            <span>1, 4, 9, 16, 25</span>
                        </div>
                    </div>
                    `,
                    "列表推导式本质上仍然是在遍历数据。"
                ),

                practice(
                    "练习 85：平方数",
                    "生成 1～100 的平方数列表。"
                ),

                practice(
                    "练习 86：过滤",
                    "生成 1～100 中所有能被 3 整除的数字。"
                ),

                practice(
                    "练习 87：文本清洗",
                    "将一组字符串去除两端空白，并过滤掉空字符串。"
                )
            ]
        );


py_11_02.outcomes = [
    "使用列表推导式完成数据映射与条件过滤",
    "将简单 for 循环改写为清晰的列表推导式"
];


export default py_11_02;
