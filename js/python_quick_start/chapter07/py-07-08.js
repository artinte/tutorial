/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 08
   itertools 与 functools：处理程序中的“重复模式”
========================================================= */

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

export const py_07_08 = lesson(
            "py-07-08",

            "itertools 与 functools：处理程序中的“重复模式”",

            "标准库还有一类工具，不是为了某一个业务，而是为了让程序中的通用计算模式更加简洁。",

            [

                paragraph(
                    "当程序开始变复杂后，你会发现很多代码其实是在反复处理“遍历”“组合”“累积”“转换”“缓存”等模式。Python 标准库提供了 itertools 和 functools 等模块来帮助解决这些问题。"
                ),

                paragraph(
                    "这一部分不要求你现在记住所有工具。你需要先知道：Python 标准库里存在专门处理这些问题的工具。以后遇到类似场景，可以回来查。"
                ),

                code(
                    `from itertools import combinations

items = ["A", "B", "C", "D"]

for pair in combinations(items, 2):
    print(pair)`,
                    "itertools：组合"
                ),

                code(
                    `from itertools import chain

a = [1, 2]
b = [3, 4]

for value in chain(a, b):
    print(value)`,
                    "itertools：连接迭代对象"
                ),

                code(
                    `from functools import reduce

numbers = [1, 2, 3, 4]

result = reduce(
    lambda a, b: a + b,
    numbers
)

print(result)`,
                    "functools：累积计算"
                ),

                note(
                    "现在不需要背",
                    "itertools 和 functools 的学习重点是认识它们解决的问题。真正遇到排列、组合、迭代器组合、缓存等需求时，再查具体 API。"
                ),

                diagram(
                    "标准库中的抽象层",
                    `
                    <div class="stdlib-abstraction">

                        <div class="abstraction-level">
                            <strong>基础语言</strong>
                            <span>for / if / function</span>
                        </div>

                        <div class="abstraction-arrow">↓</div>

                        <div class="abstraction-level">
                            <strong>数据结构</strong>
                            <span>list / dict / set / tuple</span>
                        </div>

                        <div class="abstraction-arrow">↓</div>

                        <div class="abstraction-level highlight">
                            <strong>标准库抽象</strong>
                            <span>itertools / functools / collections</span>
                        </div>

                        <div class="abstraction-arrow">↓</div>

                        <div class="abstraction-level">
                            <strong>业务程序</strong>
                            <span>组合这些工具解决真实问题</span>
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 63：两两组合",
                    "给定一组学生姓名，使用 itertools 找出所有两两组合。"
                ),

                thinking(
                    "为什么标准库需要提供这些高级工具？",
                    "因为很多程序反复出现相同的计算模式。标准库把这些模式封装起来，让代码可以表达“我要做什么”，而不是重复编写底层细节。"
                )

            ]
        );

py_07_08.outcomes = [
    "使用 itertools 组合、筛选和累积可迭代对象，并使用 functools 的常用工具复用函数逻辑。",
    "识别重复遍历或函数包装模式，并判断是否适合使用标准库工具简化实现。"
];

export default py_07_08;
