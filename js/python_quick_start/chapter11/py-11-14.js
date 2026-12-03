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


export const py_11_14 = lesson(
            "py-11-14",
            "什么时候应该使用 List，什么时候应该使用 Generator？",
            "建立真正的工程判断，而不是盲目追求惰性计算。",
            [

                paragraph(
                    "生成器并不是永远优于 list。它们解决的是不同的问题。"
                ),

                concepts([
                    "数据很小，而且需要多次访问 → list 往往更简单",
                    "需要随机访问第 N 个元素 → list 通常更方便",
                    "数据量很大 → generator 可能更合适",
                    "数据只需要遍历一次 → generator 很有价值",
                    "数据来自文件或网络流 → generator 很自然",
                    "需要保存全部结果 → list 更直接"
                ]),

                code(
                    `numbers = [
    number * number
    for number in range(100)
]

print(numbers[50])`,
                    "List：可以随机访问"
                ),

                code(
                    `numbers = (
    number * number
    for number in range(100000000)
)

for number in numbers:

    if number > 1000:
        print(number)
        break`,
                    "Generator：按需产生"
                ),

                paragraph(
                    "这里 generator 并没有提前创建 1 亿个结果。程序真正需要多少，就计算多少。"
                ),

                diagram(
                    "List vs Generator",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>List</strong>
                                <span>全部计算</span>
                                <span>全部保存</span>
                                <span>可以重复访问</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Generator</strong>
                                <span>按需计算</span>
                                <span>逐个产生</span>
                                <span>适合数据流</span>
                            </div>
                        </div>
                    `,
                    "选择哪一种方式取决于数据规模和访问方式。"
                ),

                thinking(
                    "工程判断",
                    "一个 CSV 文件只有 500 行，和一个 CSV 文件有 5 亿行，你会使用完全相同的数据读取方式吗？"
                )
            ]
        );


py_11_14.outcomes = [
    "比较 list 与 generator 的内存和复用特征",
    "根据数据规模和访问方式选择合适的数据表示"
];


export default py_11_14;
