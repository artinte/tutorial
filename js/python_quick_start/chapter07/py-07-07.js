/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 07
   collections：标准库如何补强数据结构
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

export const py_07_07 = lesson(
            "py-07-07",

            "collections：标准库如何补强数据结构",

            "标准库并不只是提供独立函数，它还会补充 Python 基础数据结构，让常见问题表达得更加自然。",

            [

                paragraph(
                    "Python 已经有 list、tuple、dict、set 四种非常重要的数据结构。但真实开发中，有些问题会反复出现，例如计数、队列、带默认值的字典等。"
                ),

                paragraph(
                    "collections 模块就是标准库中专门解决这类问题的一个重要工具箱。"
                ),

                code(
                    `from collections import Counter

words = [
    "python",
    "java",
    "python",
    "go",
    "python",
    "java"
]

counter = Counter(words)

print(counter)
print(counter["python"])
print(counter.most_common(2))`,
                    "Counter：计数"
                ),

                code(
                    `from collections import defaultdict

scores = defaultdict(list)

scores["Alice"].append(90)
scores["Alice"].append(95)
scores["Bob"].append(88)

print(dict(scores))`,
                    "defaultdict：减少初始化代码"
                ),

                code(
                    `from collections import deque

queue = deque()

queue.append("A")
queue.append("B")
queue.append("C")

print(queue.popleft())
print(queue.popleft())`,
                    "deque：高效队列"
                ),

                diagram(
                    "collections 的思路",
                    `
                    <div class="collections-diagram">

                        <div class="collections-item">
                            <strong>Counter</strong>
                            <span>我想统计“出现了多少次”</span>
                        </div>

                        <div class="collections-item">
                            <strong>defaultdict</strong>
                            <span>我不想反复判断 key 是否存在</span>
                        </div>

                        <div class="collections-item">
                            <strong>deque</strong>
                            <span>我需要高效地从两端进出数据</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "注意：collections 不是为了替代 list 和 dict，而是在常见场景中提供更合适的抽象。"
                ),

                practice(
                    "练习 61：词频统计",
                    "统计一段文本中每个单词出现的次数，并找出出现次数最多的 5 个单词。"
                ),

                practice(
                    "练习 62：任务队列",
                    "使用 deque 模拟一个简单任务队列：不断加入任务，然后从队首依次取出。"
                ),

                concepts([
                    "Counter：计数和频率统计",
                    "defaultdict：带默认值的字典",
                    "deque：双端队列",
                    "collections 的价值在于表达常见数据处理模式"
                ])

            ]
        );

py_07_07.outcomes = [
    "使用 Counter 统计元素频率，使用 defaultdict 管理分组数据，并理解 deque 等容器的适用场景。",
    "根据计数、分组、队列等需求选择 collections 中合适的数据结构。"
];

export default py_07_07;
