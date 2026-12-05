/* PYTHON QUICK START · 第 02 章 · py-02-03 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-03",
    "for 循环：遍历数据集合",
    "理解 for 的迭代模型，遍历字符串、列表、元组、字典和文件等可迭代对象，并使用循环完成累加、筛选和转换。",
    [
    {
        "type": "paragraph",
        "text": "条件分支决定程序走哪条路径，循环则让同一类操作应用于多个数据。Python 的 for 更准确的含义是：从一个可迭代对象中依次取得元素，并为每个元素执行循环体。它不只是“重复固定次数”。"
    },
    {
        "type": "heading",
        "text": "从列表中依次取得元素"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Charlie\"]\n\nfor name in names:\n    print(\"你好，\", name)\n\nprint(\"全部问候完成\")",
        "title": "遍历列表",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "第一轮循环，Python 取出 Alice 并绑定给 name，执行缩进代码；第二轮取出 Bob；第三轮取出 Charlie。没有下一个元素时，循环自然结束，然后继续执行循环之后的语句。"
    },
    {
        "type": "concepts",
        "items": [
            "for：开始遍历",
            "name：循环变量，接收当前元素",
            "in：连接循环变量与可迭代对象",
            "冒号和缩进：标记循环体",
            "循环结束：迭代对象没有更多元素"
        ],
        "ordered": false
    },
    {
        "type": "heading",
        "text": "循环变量与数据来源"
    },
    {
        "type": "paragraph",
        "text": "循环变量不需要提前声明。每一轮循环开始时，它代表当前元素。循环变量可以任意命名，但应该表达元素的含义。遍历价格时用 price，遍历用户时用 user，比统一使用 x 更容易阅读。"
    },
    {
        "type": "code",
        "content": "prices = [19.9, 25.0, 8.5]\ntotal = 0\n\nfor price in prices:\n    total += price\n\nprint(\"总价：\", total)  # 53.4",
        "title": "遍历时累加",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "循环结束后，循环变量通常仍然绑定到最后一次取得的值，但不要用它来代替循环结果。需要统计结果时，应显式使用 total、count、results 等变量。空列表不会执行循环体，因此循环变量甚至可能从未创建。"
    },
    {
        "type": "heading",
        "text": "for 可以遍历哪些对象？"
    },
    {
        "type": "paragraph",
        "text": "列表、元组、字符串、集合、字典和 range 都是常见的可迭代对象。它们每轮提供的元素不同：字符串提供字符，列表提供元素，字典默认提供键，集合提供成员。"
    },
    {
        "type": "code",
        "content": "word = \"Python\"\nfor character in word:\n    print(character)\n\nuser = {\"name\": \"Alice\", \"age\": 20}\nfor key in user:\n    print(key, user[key])",
        "title": "遍历字符串和字典",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "字典遍历默认取得键。如果需要键和值，可以使用 items()；如果只需要值，可以使用 values()。集合不保证按照插入顺序提供元素，因此不要依赖集合的遍历顺序来表达业务排序。"
    },
    {
        "type": "code",
        "content": "scores = {\"Alice\": 92, \"Bob\": 85, \"Chen\": 90}\n\nfor name, score in scores.items():\n    print(name, score)\n\nfor score in scores.values():\n    print(score)",
        "title": "遍历字典的键和值",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "循环中的累加、计数与最大值"
    },
    {
        "type": "paragraph",
        "text": "很多循环任务都可以归纳为三种操作：累加（total += value）、计数（count += 1）和更新最值（best = max(best, value)）。这些变量通常在循环前初始化，在每轮循环中更新，最后在循环结束后读取。"
    },
    {
        "type": "code",
        "content": "scores = [78, 92, 65, 88, 91]\ntotal = 0\npassed = 0\nhighest = scores[0]\n\nfor score in scores:\n    total += score\n    if score >= 60:\n        passed += 1\n    if score > highest:\n        highest = score\n\naverage = total / len(scores)\nprint(\"平均分：\", average)\nprint(\"及格人数：\", passed)\nprint(\"最高分：\", highest)",
        "title": "一次遍历完成多项统计",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "上面的例子假设 scores 至少有一个元素，因为使用了 scores[0]。如果数据可能为空，应先判断长度，或者把初始最大值设为 None 并在第一次取得数据时初始化。边界假设应该明确写出来。"
    },
    {
        "type": "heading",
        "text": "筛选与转换"
    },
    {
        "type": "paragraph",
        "text": "循环不只用于打印，也常用于生成新数据。筛选时创建一个空列表，只把符合条件的元素 append 进去；转换时对每个元素计算新值，再加入结果列表。"
    },
    {
        "type": "code",
        "content": "prices = [12, 35, 8, 49, 21]\nexpensive = []\ndiscounted = []\n\nfor price in prices:\n    if price >= 20:\n        expensive.append(price)\n    discounted.append(round(price * 0.9, 2))\n\nprint(expensive)   # [35, 49, 21]\nprint(discounted)  # 每个价格打九折",
        "title": "筛选列表与转换列表",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "循环体的执行范围"
    },
    {
        "type": "paragraph",
        "text": "缩进决定一条语句是否属于循环体。循环体中的语句每轮都会执行；与 for 对齐的语句只在整个循环结束后执行。常见错误是把结果输出或累加语句缩进到错误的位置。"
    },
    {
        "type": "code",
        "content": "for number in [1, 2, 3]:\n    print(\"循环中：\", number)\n    doubled = number * 2\n\nprint(\"循环结束\")\nprint(\"最后一次计算：\", doubled)",
        "title": "识别循环体边界",
        "language": "python"
    },
    {
        "type": "note",
        "title": "不要在遍历时随意修改正在遍历的列表",
        "content": "如果需要删除或筛选元素，优先创建一个新列表。边遍历边删除元素可能导致后续元素被跳过，因为列表位置会发生变化。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "何时选择 for？"
    },
    {
        "type": "paragraph",
        "text": "当数据来源已经存在、需要逐个处理元素时，优先考虑 for。比如处理一组成绩、读取一批文件名、遍历订单、逐个检查用户记录。若任务需要持续等待某个条件或不断读取未知数量的输入，while 往往更合适。"
    },
    {
        "type": "practice",
        "title": "练习：分析一组商品价格",
        "description": "给定商品价格列表，统计商品总数、总金额、平均价格、低于 20 元的商品数量，并生成一个所有价格上涨 5% 的新列表。请处理空列表的情况。",
        "starterCode": "prices = [12.5, 30, 18, 45]\n\n# 完成统计与转换\n"
    },
    {
        "type": "thinking",
        "title": "为什么不要只用 print 完成循环任务？",
        "description": "如果循环只打印数据，后续很难复用结果。思考如何把统计结果保存到变量、列表或字典中，让程序后续可以继续计算、排序或写入文件。"
    },
    {
        "type": "checklist",
        "items": [
            "理解 for 是逐个取得可迭代对象中的元素。",
            "能遍历字符串、列表和字典。",
            "能使用 items() 与 values()。",
            "能完成累加、计数、最值统计。",
            "能使用 append() 生成新列表。",
            "理解缩进对循环体范围的影响。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够使用 for 遍历列表、字符串和字典，并解释循环变量每一轮取得的值。",
    "能够使用 range()、enumerate() 和 zip() 完成范围遍历、索引获取和并行处理。",
    "能够使用嵌套循环处理二维数据，并完成计数、累加、筛选和基础统计。"
];

export const py_02_03 = section;

export default section;
