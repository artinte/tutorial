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


export const py_11_04 = lesson(
            "py-11-04",
            "enumerate、zip 与数据对齐",
            "学习处理多组相关数据的 Pythonic 方法。",
            [

                code(
                    `names = [
    "Alice",
    "Bob",
    "Charlie"
]

for index, name in enumerate(
    names,
    start=1
):
    print(index, name)`,
                    "enumerate"
                ),

                paragraph(
                    "enumerate 会在遍历数据时同时提供元素和索引，比自己维护一个 index 变量更加清晰。"
                ),

                code(
                    `names = [
    "Alice",
    "Bob",
    "Charlie"
]

scores = [
    95,
    88,
    91
]

for name, score in zip(
    names,
    scores
):
    print(name, score)`,
                    "zip"
                ),

                paragraph(
                    "zip 可以把多组数据按照位置配对起来。"
                ),

                diagram(
                    "zip 数据对齐",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>names</strong>
                            <span>Alice</span>
                            <span>Bob</span>
                            <span>Charlie</span>
                        </div>

                        <div class="diagram-arrow">＋</div>

                        <div class="diagram-box">
                            <strong>scores</strong>
                            <span>95</span>
                            <span>88</span>
                            <span>91</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>pairs</strong>
                            <span>(Alice, 95)</span>
                            <span>(Bob, 88)</span>
                            <span>(Charlie, 91)</span>
                        </div>
                    </div>
                    `,
                    "zip 的核心是把多个可迭代对象按位置组合起来。"
                ),

                practice(
                    "练习 90：成绩报告",
                    "使用 enumerate 和 zip 生成带序号的完整成绩报告。"
                ),

                practice(
                    "练习 91：商品表",
                    "将商品名称、价格、库存三个列表组合成商品数据。"
                )
            ]
        );


py_11_04.outcomes = [
    "使用 enumerate 同时获取索引与元素",
    "使用 zip 按位置组合多组相关数据"
];


export default py_11_04;
