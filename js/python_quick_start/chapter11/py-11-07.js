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


export const py_11_07 = lesson(
            "py-11-07",
            "生成器：需要的时候再产生数据",
            "理解 yield 和惰性计算。",
            [

                paragraph(
                    "生成器（Generator）是一种非常重要的迭代器。它不会一次性计算所有结果，而是在需要下一个结果时继续执行。"
                ),

                code(
                    `def numbers():

    for i in range(5):
        yield i


for number in numbers():
    print(number)`,
                    "Generator"
                ),

                diagram(
                    "Generator",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Generator</strong>
                            <span>yield 0</span>
                        </div>

                        <div class="diagram-arrow">next()</div>

                        <div class="diagram-box">
                            <strong>继续执行</strong>
                            <span>yield 1</span>
                        </div>

                        <div class="diagram-arrow">next()</div>

                        <div class="diagram-box">
                            <strong>继续执行</strong>
                            <span>yield 2</span>
                        </div>
                    </div>
                    `,
                    "yield 会暂停函数执行，下一次 next() 时从暂停的位置继续。"
                ),

                code(
                    `def huge_numbers():

    number = 0

    while True:
        yield number
        number += 1


numbers = huge_numbers()

print(next(numbers))
print(next(numbers))
print(next(numbers))`,
                    "无限生成器"
                ),

                paragraph(
                    "这个生成器理论上可以不断产生数字，但程序并不需要提前创建一个无限大的列表。"
                ),

                practice(
                    "练习 94：百万数字",
                    "分别使用 list 和 generator 生成大量数字，观察两种方式在思维上的区别。"
                ),

                thinking(
                    "思考",
                    "如果数据来自一个 100 GB 的文件，而计算机内存只有 16 GB，你还能够使用 list 一次性读取全部数据吗？"
                )
            ]
        );


py_11_07.outcomes = [
    "编写使用 yield 的生成器函数",
    "解释生成器暂停、恢复与惰性计算的过程"
];


export default py_11_07;
