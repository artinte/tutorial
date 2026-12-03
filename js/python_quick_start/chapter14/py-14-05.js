import {
    paragraph,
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


export const py_14_05 = lesson(
            "py-14-05",

            "向量化：不要什么事情都写 for 循环",

            "这是 NumPy 最重要的思想之一：让数组运算表达数学运算。",

            [

                code(
                    `import numpy as np


x = np.array([
    1, 2, 3, 4, 5
])


print(x * 2)

print(x + 10)

print(x ** 2)`,
                    "数组运算"
                ),

                paragraph(
                    "如果使用 Python list，我们通常需要自己写循环。但 NumPy 可以直接对整个数组执行运算。"
                ),

                code(
                    `x = np.array([
    1, 2, 3, 4, 5
])


y = x * 2


print(y)`,
                    "向量化"
                ),

                paragraph(
                    "这不仅让代码更接近数学表达式，也通常能够利用 NumPy 底层经过优化的数值计算实现。"
                ),

                diagram(
                    "向量化思维",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            [1, 2, 3, 4]
                        </div>

                        <div class="diagram-arrow">× 2 →</div>

                        <div class="diagram-node">
                            [2, 4, 6, 8]
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 99：向量化计算",

                    "创建一个包含 1 到 10 的数组，计算每个数字的平方、平方根以及加 100 后的结果。尽量不要写 Python for 循环。"
                )
            ]
        );


py_14_05.outcomes = [
    "使用数组表达式完成逐元素运算",
    "比较向量化计算与 Python 循环在表达方式上的差异"
];


export default py_14_05;
