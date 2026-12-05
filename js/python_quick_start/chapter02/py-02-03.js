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
    checklist
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-03",
    "for 循环",
    "理解 Python 的 for 如何依次遍历可迭代对象，并用它处理列表、字符串、数字范围和二维数据。",
    [
        paragraph("上一节学习了条件判断：程序可以根据条件选择不同的路径。现在继续学习循环，让程序把同一类操作自动应用到一组数据上。Python 的 for 不只是“重复 N 次”，它更准确的含义是：从一个可迭代对象中依次取得元素，并对每个元素执行循环体。"),

        heading("1. 从列表中依次取出元素"),
        code(`names = ["Alice", "Bob", "Charlie"]

for name in names:
    print(name)

# 输出：
# Alice
# Bob
# Charlie`, "最简单的 for 循环"),
        paragraph("执行过程可以直接读成：先从 names 取出 Alice，赋给 name 并执行循环体；再取出 Bob；然后取出 Charlie。没有下一个元素时，循环结束。每次循环开始时，循环变量都会绑定到当前取得的元素。"),
        concepts([
            "for：开始遍历一个可迭代对象",
            "name：接收本轮取得的元素",
            "in：连接循环变量与数据来源",
            "冒号后缩进的代码：每取得一个元素就执行一次"
        ]),
        code(`prices = [19.9, 25, 8.5]
total = 0

for price in prices:
    total += price

print("总价：", total)
# 总价：53.4`, "遍历时进行累加"),
        paragraph("循环变量不需要提前声明。它在每一轮循环中代表当前元素。循环结束后，变量通常仍然保留最后一次赋予的值，但不要依赖这种写法来获取循环结果；需要结果时，应该明确使用累加变量、列表或函数返回值。"),

        heading("2. for 不只遍历列表"),
        code(`word = "Python"

for character in word:
    print(character)

# P
# y
# t
# h
# o
# n`, "遍历字符串中的字符"),
        paragraph("字符串、元组、集合、字典以及 range 对象都可以被遍历。不同对象每次提供的元素不同：字符串提供字符，列表提供元素，遍历字典默认提供键。"),
        code(`user = {"name": "Alice", "age": 20}

for key in user:
    print(key, user[key])

# name Alice
# age 20`, "遍历字典的键"),
        note("遍历字典的键和值", "如果需要同时取得字典的键和值，可以使用 user.items()，例如 for key, value in user.items():。后面学习字典时还会深入介绍。"),

        heading("3. 使用 range() 遍历数字范围"),
        paragraph("当任务确实需要按数字范围循环时，可以使用 range()。range(5) 产生 0、1、2、3、4，而不是 1 到 5。它的结束值 stop 不包含在结果中，这个规则称为左闭右开。"),
        code(`for number in range(5):
    print(number)

# 输出：
# 0
# 1
# 2
# 3
# 4

print(list(range(1, 6)))
# [1, 2, 3, 4, 5]`, "range(stop) 与 range(start, stop)"),
        paragraph("range() 有三种常见形式。可以把它们理解为起点、终点和步长：range(stop) 从 0 开始；range(start, stop) 指定起点；range(start, stop, step) 还可以指定每次变化多少。"),
        code(`print(list(range(2, 11, 2)))
# [2, 4, 6, 8, 10]

print(list(range(10, 0, -1)))
# [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]`, "步长与倒序遍历"),
        concepts([
            "range(5)：0 到 4，共 5 个数",
            "range(1, 6)：1 到 5，不包含 6",
            "range(2, 11, 2)：从 2 开始，每次增加 2",
            "range(10, 0, -1)：每次减少 1，直到 1",
            "步长不能为 0；正步长通常从小到大，负步长通常从大到小"
        ]),
        callout("记住 range 的终点规则", "range(start, stop) 包含 start，但不包含 stop。这样设计可以方便地表示长度、切片边界和序列索引。Python 官方教程也使用这一规则解释 range()。"),
        code(`# 输出 1 到 100
for number in range(1, 101):
    print(number)

# 计算 1 到 100 的总和
total = 0
for number in range(1, 101):
    total += number

print(total)
# 5050`, "计数与累加"),

        heading("4. 需要索引时使用 enumerate()"),
        paragraph("有时不仅需要元素本身，还需要知道它在序列中的位置。可以使用 enumerate() 同时取得索引和元素。默认索引从 0 开始，也可以通过 start 参数指定起始编号。"),
        code(`names = ["Alice", "Bob", "Charlie"]

for index, name in enumerate(names):
    print(index, name)

# 0 Alice
# 1 Bob
# 2 Charlie

for number, name in enumerate(names, start=1):
    print(number, name)

# 1 Alice
# 2 Bob
# 3 Charlie`, "enumerate() 同时取得索引和元素"),
        note("不要为了获取索引而手动维护计数器", "如果需要索引，优先考虑 enumerate()。它能让代码更简洁，也避免自己更新计数变量时出现遗漏。"),

        heading("5. 使用 zip() 同时遍历多个序列"),
        paragraph("如果两个列表中的元素一一对应，例如姓名和成绩，可以使用 zip() 将相同位置的元素配对。每一轮循环会同时取得一组值。"),
        code(`names = ["Alice", "Bob", "Charlie"]
scores = [95, 88, 92]

for name, score in zip(names, scores):
    print(f"{name}: {score}")

# Alice: 95
# Bob: 88
# Charlie: 92`, "zip() 配对遍历"),
        paragraph("zip() 默认按最短的序列停止。如果姓名有 3 个、成绩只有 2 个，普通 zip() 只会产生两组配对，不会因为较长的序列还有元素就继续循环。设计数据处理程序时要注意各序列长度是否一致。"),
        code(`names = ["Alice", "Bob", "Charlie"]
scores = [95, 88]

for name, score in zip(names, scores):
    print(name, score)

# Alice 95
# Bob 88`, "zip() 按最短序列结束"),

        heading("6. 嵌套循环：循环里面再放循环"),
        paragraph("一个 for 的循环体中还可以放另一个 for，这叫嵌套循环。外层循环每进行一轮，内层循环通常会从头到尾执行一遍。它常用于表格、二维列表和组合遍历。"),
        code(`for row in range(1, 4):
    for column in range(1, 4):
        print(f"({row}, {column})", end=" ")
    print()

# 输出：
# (1, 1) (1, 2) (1, 3)
# (2, 1) (2, 2) (2, 3)
# (3, 1) (3, 2) (3, 3)`, "观察两层循环的执行顺序"),
        paragraph("可以按执行顺序理解：row 先取 1，column 依次取 1、2、3；内层结束后，row 变成 2，column 又从 1 开始。外层有 3 轮、每轮内层有 3 轮，因此内层语句总共执行 3 × 3 = 9 次。"),
        code(`for row in range(1, 10):
    for column in range(1, row + 1):
        print(f"{column} × {row} = {column * row}", end="    ")
    print()`, "使用嵌套循环输出九九乘法表"),
        concepts([
            "外层循环决定当前处理哪一行或哪一组",
            "内层循环处理当前组中的每一项",
            "内层循环每次都会完整执行，之后外层才进入下一轮",
            "两层循环的总执行次数通常是两层次数的乘积",
            "嵌套层数过多会增加理解难度，应考虑拆分函数"
        ]),

        heading("7. 循环中常见的错误"),
        code(`# 错误：想输出 1 到 5，却写成 range(1, 5)
for number in range(1, 5):
    print(number)
# 实际输出 1、2、3、4

# 正确：结束值要写成 6
for number in range(1, 6):
    print(number)`, "注意 range() 不包含终点"),
        code(`# 错误：累加前没有初始化 total
# total += score

# 正确：先初始化，再逐项累加
scores = [80, 90, 75]
total = 0

for score in scores:
    total += score

print(total)`, "累加变量需要先初始化"),
        code(`# 直接遍历元素，通常比 range(len(...)) 更清楚
names = ["Alice", "Bob", "Charlie"]

for name in names:
    print(name)

# 只有确实需要索引时，再使用 enumerate()
for index, name in enumerate(names):
    print(index, name)`, "优先直接遍历元素"),
        paragraph("还要注意，不要在遍历列表时随意插入或删除同一个列表中的元素，这可能导致元素被跳过或重复处理。需要筛选数据时，通常创建一个新列表更容易理解；后面学习列表推导式时会继续介绍。"),

        heading("8. 本节练习"),
        practice(
            "练习 21：输出 1～100",
            "使用 for 和 range() 输出 1 到 100，注意 range() 的结束值不包含在结果中。",
            `for number in range(1, 101):
    print(number)`
        ),
        practice(
            "练习 22：计算总和",
            "使用 for 计算 1 到 100 的总和。先将 total 初始化为 0，再逐项累加，不要直接使用 sum()。",
            `total = 0

for number in range(1, 101):
    total += number

print(total)  # 5050`
        ),
        practice(
            "练习 23：计算偶数和",
            "计算 1～100 中所有偶数的总和。尝试使用 range() 的步长直接遍历偶数。",
            `total = 0

for number in range(2, 101, 2):
    total += number

print(total)  # 2550`
        ),
        practice(
            "练习 24：九九乘法表",
            "使用两层 for 循环输出完整的九九乘法表。外层控制行，内层控制每一行中的列。",
            `for row in range(1, 10):
    for column in range(1, row + 1):
        print(f"{column} × {row} = {column * row}", end="    ")
    print()`
        ),
        practice(
            "练习 25：统计成绩",
            "遍历成绩列表，计算总分、平均分、最高分和最低分。注意列表不为空时才能计算平均值。",
            `scores = [88, 92, 76, 95, 81, 67, 90]

total = 0
highest = scores[0]
lowest = scores[0]

for score in scores:
    total += score
    if score > highest:
        highest = score
    if score < lowest:
        lowest = score

average = total / len(scores)

print("总分：", total)
print("平均分：", average)
print("最高分：", highest)
print("最低分：", lowest)`
        ),
        practice(
            "练习 26：寻找指定数字",
            "遍历列表，寻找第一个等于 50 的数字，并输出它的位置。尝试使用 enumerate() 获取索引。",
            `numbers = [12, 25, 31, 50, 66, 72]

for index, number in enumerate(numbers):
    if number == 50:
        print("找到 50，索引是：", index)
        break`
        ),

        thinking(
            "想一想",
            "如果 names = [\"Alice\", \"Bob\", \"Charlie\"]，下面的循环会执行几次？每一次 name 的值分别是什么？如果列表增加到 1000 个名字，循环代码需要修改吗？为什么？"
        ),
        callout(
            "本节核心",
            "理解 for 时，先问三个问题：它遍历什么数据？每一轮取得的元素是什么？循环体要对这个元素做什么？掌握这三个问题，就能把 for 用在列表、字符串、数字范围和真实数据处理中。"
        ),
        paragraph("下一节将学习 break、continue 和循环中的 else：当某个条件满足时，如何提前结束循环、跳过当前元素，或者判断循环是否正常结束。")
    ]
);

section.objectives = [
    "能够使用 for 遍历列表、字符串和字典，解释循环变量在每一轮中取得的值，并完成计数、累加与筛选。",
    "能够使用 range() 控制循环起点、终点和步长，使用 enumerate() 同时获取索引和值，使用 zip() 配对遍历多个序列。",
    "能够分析嵌套循环的执行顺序，使用两层循环处理二维数据、输出乘法表并完成基础统计。"
];

section.outcomes = [
    "能够使用 for 遍历列表、字符串和字典等可迭代对象",
    "能够使用 range() 控制数字范围、起点和步长",
    "能够使用 enumerate() 获取索引，使用 zip() 配对遍历",
    "能够使用嵌套循环处理表格和二维数据",
    "能够完成计数、累加、筛选和简单统计任务"
];

section.content.push(
    checklist([
        "能够解释 for、in 和循环变量分别承担什么作用",
        "知道 range() 的 stop 不包含在结果中",
        "知道 enumerate() 适合同时取得索引和元素",
        "知道 zip() 默认按最短序列结束",
        "能够说清楚嵌套循环的执行顺序"
    ])
);

export const py_02_03 = section;
export default section;
