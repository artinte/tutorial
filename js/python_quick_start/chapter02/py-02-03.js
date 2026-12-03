/* PYTHON QUICK START · 第 02 章 · py-02-03 */
import {
    lesson,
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
    formula,
    list,
    animation,
    figure
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-03",
    "for 循环",
    "理解 Python 的 for 并不是简单的“重复 N 次”，而是依次遍历一个可迭代对象中的元素。",
    [

                paragraph(
                    "上一章，我们学会了让程序根据条件做出不同选择。现在，我们继续向前一步：让程序把同一件事情自动处理很多次。很多初学者第一次看到 for，会把它理解成“重复执行几次”。这个理解并不完全准确。Python 的 for 更核心的含义是：从一个可迭代对象中依次取得元素，并对每一个元素执行一次循环体。"
                ),

                {
                    type: "animation",

                    title:
                        "for 循环到底在做什么？",

                    duration: 2600,

                    html:
                        `
                <div class="for-animation">

                    <div class="for-source">
                        <span class="for-label">数据</span>

                        <div class="for-items">
                            <span class="for-item">Alice</span>
                            <span class="for-item">Bob</span>
                            <span class="for-item">Charlie</span>
                        </div>
                    </div>

                    <div class="for-arrow">
                        ↓
                    </div>

                    <div class="for-current">
                        <span class="for-label">当前元素</span>
                        <strong class="for-value">Alice</strong>
                    </div>

                    <div class="for-arrow">
                        ↓
                    </div>

                    <div class="for-action">
                        print(name)
                    </div>

                    <div class="for-result">
                        Alice
                    </div>

                </div>
                `,

                    css:
                        `
                .for-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    padding: 20px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .for-source {
                    text-align: center;
                }

                .for-label {
                    display: block;
                    margin-bottom: 8px;
                    font-size: 12px;
                    color: #667085;
                }

                .for-items {
                    display: flex;
                    gap: 8px;
                }

                .for-item {
                    padding: 8px 12px;
                    border: 1px solid #d0d5dd;
                    border-radius: 8px;
                    background: #ffffff;
                    font-size: 14px;
                }

                .for-current {
                    min-width: 120px;
                    padding: 10px 18px;
                    border-radius: 10px;
                    background: #eef4ff;
                    text-align: center;
                }

                .for-value {
                    display: block;
                    font-size: 20px;
                }

                .for-arrow {
                    font-size: 20px;
                    color: #98a2b3;
                }

                .for-action {
                    padding: 10px 18px;
                    border-radius: 8px;
                    background: #f2f4f7;
                    font-family: monospace;
                }

                .for-result {
                    min-height: 24px;
                    font-weight: 600;
                }
                `,

                    js:
                        `
                const items =
                    animationRoot.querySelectorAll(
                        ".for-item"
                    );

                const value =
                    animationRoot.querySelector(
                        ".for-value"
                    );

                const result =
                    animationRoot.querySelector(
                        ".for-result"
                    );

                const values = [
                    "Alice",
                    "Bob",
                    "Charlie"
                ];

                let index = 0;

                function play() {

                    items.forEach(
                        item => {
                            item.style.opacity = "0.45";
                        }
                    );

                    items[index].style.opacity = "1";

                    value.textContent =
                        values[index];

                    result.textContent =
                        values[index];

                    index++;

                    if (index >= values.length) {
                        index = 0;
                    }

                }

                play();

                setInterval(
                    play,
                    800
                );
                `
                },

                paragraph(
                    "可以把 for 理解成一个非常自然的过程：拿出第一个元素，执行一次循环体；再拿出第二个元素，再执行一次；继续处理下一个元素，直到所有元素都处理完成。"
                ),

                code(
                    `names = ["Alice", "Bob", "Charlie"]

for name in names:
    print(name)`,
                    "遍历列表"
                ),

                paragraph(
                    "这里的 name 不是提前定义好的固定值。每次循环开始时，Python 都会把 names 中当前遍历到的元素赋给 name。因此第一次循环时 name 是 Alice，第二次是 Bob，第三次是 Charlie。"
                ),

                {
                    type: "animation",

                    title:
                        "name 的值会怎样一次次变化？",

                    duration: 2600,

                    html:
                        `
                <div class="for-value-animation">

                    <div class="for-code">
                        for name in names:
                    </div>

                    <div class="for-name-box">
                        <span>name =</span>
                        <strong class="name-value">
                            Alice
                        </strong>
                    </div>

                    <div class="for-step">
                        第 <strong class="step-value">1</strong> 次循环
                    </div>

                </div>
                `,

                    css:
                        `
                .for-value-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 14px;
                    padding: 24px;
                }

                .for-code {
                    padding: 10px 14px;
                    border-radius: 8px;
                    background: #f2f4f7;
                    font-family: monospace;
                }

                .for-name-box {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 18px;
                }

                .name-value {
                    min-width: 90px;
                    padding: 8px 14px;
                    border-radius: 8px;
                    background: #eef4ff;
                    text-align: center;
                }

                .for-step {
                    color: #667085;
                    font-size: 13px;
                }
                `,

                    js:
                        `
                const nameValue =
                    animationRoot.querySelector(
                        ".name-value"
                    );

                const stepValue =
                    animationRoot.querySelector(
                        ".step-value"
                    );

                const values = [
                    "Alice",
                    "Bob",
                    "Charlie"
                ];

                let index = 0;

                function update() {

                    nameValue.textContent =
                        values[index];

                    stepValue.textContent =
                        index + 1;

                    index++;

                    if (index >= values.length) {
                        index = 0;
                    }

                }

                update();

                setInterval(
                    update,
                    850
                );
                `
                },

                code(
                    `word = "Python"

for character in word:
    print(character)`,
                    "遍历字符串"
                ),

                paragraph(
                    "for 不只可以遍历列表。字符串本身也是可以被遍历的，所以 Python 会依次取得其中的每一个字符。"
                ),

                concepts([
                    "for 可以遍历列表",
                    "for 可以遍历字符串",
                    "for 可以遍历 tuple",
                    "for 可以遍历 set",
                    "for 可以遍历 dictionary",
                    "for 也可以遍历 range 等对象"
                ]),

                paragraph(
                    "这里有一个非常重要的概念：for 关注的不是“到底要重复多少次”，而是“我要依次处理哪些元素”。这也是 Python for 循环和一些其他语言中传统计数循环思维上的一个重要区别。"
                ),

                {
                    type: "animation",

                    title:
                        "for 的核心：一个一个处理元素",

                    duration: 2400,

                    html:
                        `
                <div class="for-process-animation">

                    <div class="process-row">
                        <span class="process-item">10</span>
                        <span class="process-item">20</span>
                        <span class="process-item">30</span>
                        <span class="process-item">40</span>
                    </div>

                    <div class="process-arrow">
                        ↓
                    </div>

                    <div class="process-current">
                        当前处理：
                        <strong class="process-value">
                            10
                        </strong>
                    </div>

                    <div class="process-status">
                        <span class="process-index">
                            1
                        </span>
                        /
                        4
                    </div>

                </div>
                `,

                    css:
                        `
                .for-process-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 14px;
                    padding: 20px;
                }

                .process-row {
                    display: flex;
                    gap: 8px;
                }

                .process-item {
                    padding: 8px 14px;
                    border: 1px solid #d0d5dd;
                    border-radius: 8px;
                }

                .process-current {
                    padding: 10px 18px;
                    border-radius: 8px;
                    background: #eef4ff;
                }

                .process-status {
                    color: #667085;
                    font-size: 13px;
                }
                `,

                    js:
                        `
                const items =
                    animationRoot.querySelectorAll(
                        ".process-item"
                    );

                const value =
                    animationRoot.querySelector(
                        ".process-value"
                    );

                const indexElement =
                    animationRoot.querySelector(
                        ".process-index"
                    );

                const values = [
                    "10",
                    "20",
                    "30",
                    "40"
                ];

                let index = 0;

                function update() {

                    items.forEach(
                        item => {
                            item.style.opacity = "0.45";
                        }
                    );

                    items[index].style.opacity = "1";

                    value.textContent =
                        values[index];

                    indexElement.textContent =
                        index + 1;

                    index++;

                    if (index >= values.length) {
                        index = 0;
                    }

                }

                update();

                setInterval(
                    update,
                    600
                );
                `
                },

                paragraph(
                    "如果需要按照数字范围进行循环，最常见的工具就是 range()。"
                ),

                code(
                    `for i in range(5):
    print(i)`,
                    "range(5)"
                ),

                paragraph(
                    "range(5) 会产生 0、1、2、3、4。注意它并不会产生 5。range 的结束位置 stop 永远不会包含在结果中。这个规则非常重要，因为以后你会经常看到 range()。"
                ),

                {
                    type: "animation",

                    title:
                        "为什么 range(5) 是 0 到 4？",

                    duration: 2600,

                    html:
                        `
                <div class="range-animation">

                    <div class="range-code">
                        range(5)
                    </div>

                    <div class="range-line">
                        <span class="range-number">0</span>
                        <span class="range-number">1</span>
                        <span class="range-number">2</span>
                        <span class="range-number">3</span>
                        <span class="range-number">4</span>
                        <span class="range-stop">5</span>
                    </div>

                    <div class="range-description">
                        <span class="range-result">
                            会被遍历
                        </span>

                        <span class="range-excluded">
                            5 不包含
                        </span>
                    </div>

                </div>
                `,

                    css:
                        `
                .range-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 16px;
                    padding: 22px;
                }

                .range-code {
                    padding: 8px 14px;
                    border-radius: 8px;
                    background: #f2f4f7;
                    font-family: monospace;
                    font-size: 16px;
                }

                .range-line {
                    display: flex;
                    gap: 6px;
                }

                .range-number,
                .range-stop {
                    min-width: 34px;
                    padding: 7px 5px;
                    border-radius: 7px;
                    text-align: center;
                    background: #eef4ff;
                }

                .range-stop {
                    background: #f2f4f7;
                    opacity: 0.55;
                }

                .range-description {
                    display: flex;
                    gap: 20px;
                    font-size: 13px;
                }

                .range-result {
                    color: #344054;
                }

                .range-excluded {
                    color: #98a2b3;
                }
                `,

                    js:
                        `
                const numbers =
                    animationRoot.querySelectorAll(
                        ".range-number"
                    );

                const stop =
                    animationRoot.querySelector(
                        ".range-stop"
                    );

                let index = 0;

                function update() {

                    numbers.forEach(
                        item => {
                            item.style.opacity = "0.45";
                        }
                    );

                    stop.style.opacity = "0.35";

                    if (index < numbers.length) {

                        numbers[index]
                            .style.opacity = "1";

                        index++;

                    } else {

                        index = 0;

                    }

                }

                update();

                setInterval(
                    update,
                    450
                );
                `
                },

                code(
                    `print(list(range(5)))
print(list(range(1, 6)))
print(list(range(2, 11, 2)))
print(list(range(10, 0, -1)))`,
                    "range 的 start / stop / step"
                ),

                paragraph(
                    "range() 最常见的写法有三种：range(stop)、range(start, stop) 和 range(start, stop, step)。可以把它理解成“从哪里开始，到哪里结束，每次走多大一步”。"
                ),

                concepts([
                    "range(stop)：从 0 开始，到 stop 之前结束",
                    "range(start, stop)：从 start 开始，到 stop 之前结束",
                    "range(start, stop, step)：可以指定每次变化的步长",
                    "stop 永远不会包含在结果中",
                    "step 可以为负数，因此可以倒着遍历"
                ]),

                {
                    type: "animation",

                    title:
                        "range(start, stop, step) 是怎样工作的？",

                    duration: 2600,

                    html:
                        `
                <div class="range-step-animation">

                    <div class="range-expression">
                        range(2, 11, 2)
                    </div>

                    <div class="range-sequence">
                        <span>2</span>
                        <span>4</span>
                        <span>6</span>
                        <span>8</span>
                        <span>10</span>
                    </div>

                    <div class="range-rule">
                        start = 2
                        &nbsp;&nbsp;
                        step = 2
                        &nbsp;&nbsp;
                        stop = 11
                    </div>

                </div>
                `,

                    css:
                        `
                .range-step-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 16px;
                    padding: 22px;
                }

                .range-expression {
                    padding: 9px 16px;
                    border-radius: 8px;
                    background: #f2f4f7;
                    font-family: monospace;
                    font-size: 16px;
                }

                .range-sequence {
                    display: flex;
                    gap: 8px;
                }

                .range-sequence span {
                    padding: 8px 13px;
                    border-radius: 8px;
                    background: #eef4ff;
                }

                .range-rule {
                    font-size: 13px;
                    color: #667085;
                }
                `,

                    js:
                        `
                const sequence =
                    animationRoot.querySelectorAll(
                        ".range-sequence span"
                    );

                let index = 0;

                function update() {

                    sequence.forEach(
                        item => {
                            item.style.opacity = "0.4";
                        }
                    );

                    if (index < sequence.length) {

                        sequence[index]
                            .style.opacity = "1";

                        index++;

                    } else {

                        index = 0;

                    }

                }

                update();

                setInterval(
                    update,
                    420
                );
                `
                },

                paragraph(
                    "for 循环还可以同时处理多个数据。例如使用 enumerate() 获取索引和元素。enumerate() 特别适合需要知道“当前是第几个元素”的场景。"
                ),

                code(
                    `names = ["Alice", "Bob", "Charlie"]

for index, name in enumerate(names, start=1):
    print(index, name)`,
                    "enumerate 与 for"
                ),

                {
                    type: "animation",

                    title:
                        "enumerate() 为什么方便？",

                    duration: 2400,

                    html:
                        `
                <div class="enumerate-animation">

                    <div class="enumerate-row">

                        <div class="enumerate-index">
                            1
                        </div>

                        <div class="enumerate-name">
                            Alice
                        </div>

                    </div>

                    <div class="enumerate-output">
                        1 Alice
                    </div>

                </div>
                `,

                    css:
                        `
                .enumerate-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 14px;
                    padding: 22px;
                }

                .enumerate-row {
                    display: flex;
                    gap: 8px;
                    align-items: center;
                }

                .enumerate-index {
                    width: 38px;
                    padding: 8px 0;
                    border-radius: 8px;
                    background: #eef4ff;
                    text-align: center;
                    font-weight: 600;
                }

                .enumerate-name {
                    padding: 8px 14px;
                    border-radius: 8px;
                    background: #f2f4f7;
                }

                .enumerate-output {
                    font-family: monospace;
                }
                `,

                    js:
                        `
                const index =
                    animationRoot.querySelector(
                        ".enumerate-index"
                    );

                const name =
                    animationRoot.querySelector(
                        ".enumerate-name"
                    );

                const output =
                    animationRoot.querySelector(
                        ".enumerate-output"
                    );

                const data = [
                    [1, "Alice"],
                    [2, "Bob"],
                    [3, "Charlie"]
                ];

                let current = 0;

                function update() {

                    index.textContent =
                        data[current][0];

                    name.textContent =
                        data[current][1];

                    output.textContent =
                        data[current][0] +
                        " " +
                        data[current][1];

                    current++;

                    if (current >= data.length) {
                        current = 0;
                    }

                }

                update();

                setInterval(
                    update,
                    800
                );
                `
                },

                paragraph(
                    "还可以使用 zip() 同时遍历多个序列。它会把多个序列中对应位置的元素组合起来，非常适合处理“名字和成绩”“商品和价格”这样的成对数据。"
                ),

                code(
                    `names = ["Alice", "Bob", "Charlie"]
scores = [95, 88, 92]

for name, score in zip(names, scores):
    print(f"{name}: {score}")`,
                    "zip 与 for"
                ),

                {
                    type: "animation",

                    title:
                        "zip() 怎样把两个列表配对？",

                    duration: 2500,

                    html:
                        `
                <div class="zip-animation">

                    <div class="zip-row">
                        <span>Alice</span>
                        <span>95</span>
                    </div>

                    <div class="zip-row">
                        <span>Bob</span>
                        <span>88</span>
                    </div>

                    <div class="zip-row">
                        <span>Charlie</span>
                        <span>92</span>
                    </div>

                    <div class="zip-output">
                        Alice → 95
                    </div>

                </div>
                `,

                    css:
                        `
                .zip-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 9px;
                    padding: 20px;
                }

                .zip-row {
                    display: flex;
                    gap: 10px;
                }

                .zip-row span {
                    min-width: 90px;
                    padding: 7px 10px;
                    border-radius: 7px;
                    background: #f2f4f7;
                    text-align: center;
                }

                .zip-output {
                    margin-top: 8px;
                    font-family: monospace;
                    font-weight: 600;
                }
                `,

                    js:
                        `
                const rows =
                    animationRoot.querySelectorAll(
                        ".zip-row"
                    );

                const output =
                    animationRoot.querySelector(
                        ".zip-output"
                    );

                const values = [
                    "Alice → 95",
                    "Bob → 88",
                    "Charlie → 92"
                ];

                let index = 0;

                function update() {

                    rows.forEach(
                        row => {
                            row.style.opacity = "0.4";
                        }
                    );

                    rows[index]
                        .style.opacity = "1";

                    output.textContent =
                        values[index];

                    index++;

                    if (index >= values.length) {
                        index = 0;
                    }

                }

                update();

                setInterval(
                    update,
                    800
                );
                `
                },

                paragraph(
                    "for 循环还可以嵌套。也就是说，一个 for 的循环体里面，还可以再放一个 for。这样就可以处理二维数据、表格以及一些需要逐行逐列处理的问题。"
                ),

                code(
                    `for row in range(1, 10):

    for column in range(1, row + 1):

        print(
            f"{column} × {row} = {column * row}",
            end="    "
        )

    print()`,
                    "嵌套 for：九九乘法表"
                ),

                {
                    type: "animation",

                    title:
                        "嵌套 for 是怎样一层一层执行的？",

                    duration: 2800,

                    html:
                        `
                <div class="nested-for-animation">

                    <div class="nested-title">
                        外层 row
                    </div>

                    <div class="nested-row">
                        <span class="nested-cell">1 × 1</span>
                        <span class="nested-cell">1 × 2</span>
                        <span class="nested-cell">2 × 2</span>
                    </div>

                    <div class="nested-description">
                        外层循环确定行，
                        内层循环处理这一行中的每一项。
                    </div>

                </div>
                `,

                    css:
                        `
                .nested-for-animation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 14px;
                    padding: 22px;
                    text-align: center;
                }

                .nested-title {
                    padding: 8px 14px;
                    border-radius: 8px;
                    background: #eef4ff;
                    font-weight: 600;
                }

                .nested-row {
                    display: flex;
                    gap: 7px;
                }

                .nested-cell {
                    padding: 7px 10px;
                    border-radius: 7px;
                    background: #f2f4f7;
                    font-family: monospace;
                }

                .nested-description {
                    max-width: 420px;
                    color: #667085;
                    font-size: 13px;
                    line-height: 1.7;
                }
                `,

                    js:
                        `
                const cells =
                    animationRoot.querySelectorAll(
                        ".nested-cell"
                    );

                let index = 0;

                function update() {

                    cells.forEach(
                        cell => {
                            cell.style.opacity = "0.4";
                        }
                    );

                    cells[index]
                        .style.opacity = "1";

                    index++;

                    if (index >= cells.length) {
                        index = 0;
                    }

                }

                update();

                setInterval(
                    update,
                    550
                );
                `
                },

                paragraph(
                    "理解嵌套循环时，可以把它想象成两层任务：外层循环决定当前处理哪一组数据，内层循环负责把这一组数据中的每一项依次处理完。九九乘法表就是一个非常典型的例子。"
                ),

                concepts([
                    "外层循环每执行一次，内层循环通常会完整执行一遍",
                    "嵌套循环适合处理二维数据和表格",
                    "嵌套层数越深，程序越难理解",
                    "初学阶段先掌握两层循环即可"
                ]),

                {
                    type: "callout",

                    title:
                        "一个非常重要的循环思维",

                    text:
                        "看到 for 的时候，不要只问“它要重复几次？”。更好的问题是：“它正在遍历什么？每一次拿到的元素是什么？拿到这个元素以后要做什么？”这三个问题，会帮助你真正理解 Python 的 for。"
                },

                paragraph(
                    "到这里，你已经掌握了 Python 中最重要的循环之一。你不仅知道如何重复执行代码，还开始理解“遍历数据”这个非常重要的编程思想。以后处理列表、文件、表格、数据分析结果，甚至机器学习数据集时，for 都会经常出现。"
                ),

                practice(
                    "练习 21：输出 1～100",

                    "使用 for 和 range() 输出 1 到 100。",

                    `# 在这里完成你的代码
`
                ),

                practice(
                    "练习 22：计算总和",

                    "使用 for 计算 1 到 100 的总和。不要直接使用 sum()，先练习循环累加。",

                    `total = 0

# 在这里完成你的代码

print(total)
`
                ),

                practice(
                    "练习 23：计算偶数和",

                    "计算 1～100 中所有偶数的总和。要求使用 for 和条件判断。",

                    `total = 0

# 在这里完成你的代码

print(total)
`
                ),

                practice(
                    "练习 24：九九乘法表",

                    "使用嵌套 for 输出完整的九九乘法表。",

                    `# 在这里完成你的代码
`
                ),

                practice(
                    "练习 25：统计成绩",

                    "遍历一个成绩列表，计算总分、平均分、最高分和最低分。",

                    `scores = [88, 92, 76, 95, 81, 67, 90]

# 在这里完成你的代码
`
                ),

                practice(
                    "练习 26：寻找指定数字",

                    "遍历列表，寻找第一个等于 50 的数字，并输出它的位置。",

                    `numbers = [12, 25, 31, 50, 66, 72]

# 在这里完成你的代码
`
                ),

                {
                    type: "callout",

                    title:
                        "恭喜你，程序已经开始自动工作了",

                    text:
                        "如果你已经能够自己写出 for 循环，并且理解列表中的元素是怎样一个一个进入循环体的，那么你已经跨过了 Python 学习中非常重要的一道门槛。以前，你需要一行一行地告诉程序做什么；现在，你已经可以告诉程序：“把这件事情，对这些数据全部做一遍。”这就是循环真正强大的地方。"
                },

                thinking(
                    "想一想",

                    "如果 names = [\"Alice\", \"Bob\", \"Charlie\"]，那么下面这段代码一共会执行几次 print()？每一次 name 的值分别是什么？如果列表增加到 1000 个名字，代码需要修改吗？为什么？"
                ),

                paragraph(
                    "现在，你已经学会了让程序做选择，也学会了让程序重复处理数据。接下来还会遇到一个更有意思的问题：如果循环进行到一半，我们发现某个条件满足了，能不能提前结束？或者某一次不想处理，能不能直接跳过去？这就是接下来 break 和 continue 要解决的问题。"
                )

            ]
);

section.outcomes = [
    "使用 for 遍历字符串、列表或 range()，完成计数、累加和筛选任务。"
];

export const py_02_03 = section;
export default section;
