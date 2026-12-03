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


export const py_11_06 = lesson(
            "py-11-06",
            "Iterable 与 Iterator",
            "真正理解“可迭代对象”和“迭代器”。",
            [

                paragraph(
                    "列表、字符串、元组、字典、集合、range 等对象都可以被 for 循环遍历。这样的对象称为 iterable（可迭代对象）。"
                ),

                code(
                    `numbers = [10, 20, 30]

for number in numbers:
    print(number)`,
                    "Iterable"
                ),

                paragraph(
                    "而 iterator（迭代器）是一种能够逐个提供元素的对象。它会记住当前遍历到什么位置。"
                ),

                code(
                    `numbers = [10, 20, 30]

iterator = iter(numbers)

print(next(iterator))
print(next(iterator))
print(next(iterator))`,
                    "iter / next"
                ),

                diagram(
                    "Iterator 的工作方式",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>[10, 20, 30]</strong>
                            <span>原始数据</span>
                        </div>

                        <div class="diagram-arrow">iter()</div>

                        <div class="diagram-box">
                            <strong>Iterator</strong>
                            <span>当前位置：0</span>
                        </div>

                        <div class="diagram-arrow">next()</div>

                        <div class="diagram-box">
                            <strong>10 → 20 → 30</strong>
                            <span>一个一个产生</span>
                        </div>
                    </div>
                    `,
                    "迭代器会逐个提供数据，而不是要求调用方一次拿到全部数据。"
                ),

                paragraph(
                    "当 iterator 没有更多数据时，next() 会抛出 StopIteration。for 循环实际上帮我们处理了这个过程。"
                ),

                code(
                    `numbers = iter([10, 20, 30])

while True:

    try:
        number = next(numbers)
        print(number)

    except StopIteration:
        break`,
                    "for 循环背后的思想"
                ),

                callout(
                    "重要",
                    "理解 iterator，是理解 generator、DataLoader 以及很多数据处理系统的关键。"
                )
            ]
        );


py_11_06.outcomes = [
    "区分可迭代对象与迭代器",
    "使用 iter、next 理解迭代过程与 StopIteration"
];


export default py_11_06;
