/* PYTHON QUICK START · 第 02 章 · py-02-11 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-11",
    "enumerate() 与 zip()：同时处理位置和多组数据",
    "掌握 enumerate 获取索引和值、zip 按位置组合多个可迭代对象，以及严格长度检查和数据配对场景。",
    [
    {
        "type": "paragraph",
        "text": "遍历数据时，经常不仅需要元素本身，还需要它在序列中的位置；也经常需要把两组相关数据按位置配对。enumerate() 和 zip() 分别解决这两个问题，可以让循环代码更清晰。"
    },
    {
        "type": "heading",
        "text": "为什么需要索引？"
    },
    {
        "type": "paragraph",
        "text": "假设要给列表中的每个任务编号，或者在输出成绩时显示第几位学生。使用 range(len(items)) 可以取得索引，再通过 items[index] 取得元素，但代码会出现两次索引操作。"
    },
    {
        "type": "code",
        "content": "tasks = [\"整理需求\", \"编写代码\", \"运行测试\"]\n\nfor index in range(len(tasks)):\n    print(index, tasks[index])",
        "title": "传统索引遍历",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "enumerate() 同时提供索引和值"
    },
    {
        "type": "code",
        "content": "tasks = [\"整理需求\", \"编写代码\", \"运行测试\"]\n\nfor index, task in enumerate(tasks):\n    print(index, task)\n\n# 0 整理需求\n# 1 编写代码\n# 2 运行测试",
        "title": "使用 enumerate",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "enumerate(iterable) 每轮产生一对数据：当前位置索引和当前元素。for index, task in ... 使用序列解包，把这两个值分别绑定到两个变量。默认索引从 0 开始。"
    },
    {
        "type": "heading",
        "text": "使用 start 设置起始编号"
    },
    {
        "type": "code",
        "content": "chapters = [\"基础语法\", \"控制流程\", \"函数\"]\n\nfor number, title in enumerate(chapters, start=1):\n    print(f\"第 {number} 章：{title}\")",
        "title": "从 1 开始编号",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "start 只改变 enumerate 提供的编号，不会改变原列表索引。列表的第一个元素仍然位于索引 0；如果用于展示章节序号、排名或行号，可以设置 start=1。"
    },
    {
        "type": "heading",
        "text": "zip()：按位置配对"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Chen\"]\nscores = [92, 85, 90]\n\nfor name, score in zip(names, scores):\n    print(name, score)",
        "title": "配对姓名和成绩",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "zip() 将多个可迭代对象按相同位置组合。第一轮取每个对象的第一个元素，第二轮取第二个元素，以此类推。每轮返回一个元组，常用解包语法把元组中的值分别赋给变量。"
    },
    {
        "type": "heading",
        "text": "zip 默认在最短序列结束时停止"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Chen\"]\nscores = [92, 85]\n\nfor name, score in zip(names, scores):\n    print(name, score)\n\n# 只会处理 Alice 和 Bob",
        "title": "长度不同时的默认行为",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "默认 zip 会在最短的可迭代对象耗尽时停止，较长序列多出来的元素会被忽略。若数据长度本来就应该一致，静默丢弃数据可能造成严重问题。Python 3.10 及以上版本可以使用 strict=True，让长度不一致时抛出 ValueError。"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Chen\"]\nscores = [92, 85, 90]\n\nfor name, score in zip(names, scores, strict=True):\n    print(name, score)\n\n# 若两组数据长度不同，会抛出 ValueError",
        "title": "严格检查长度（Python 3.10+）",
        "language": "python"
    },
    {
        "type": "note",
        "title": "版本兼容",
        "content": "zip(strict=True) 从 Python 3.10 开始支持。若需要兼容更早版本，可以先比较各序列长度，或使用其他明确的数据校验方式。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "enumerate 与 zip 组合"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Chen\"]\nscores = [92, 85, 90]\n\nfor index, (name, score) in enumerate(zip(names, scores), start=1):\n    print(f\"第 {index} 位：{name}，成绩 {score}\")",
        "title": "组合位置编号与多组数据",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "注意括号：zip 提供的是每轮配对元组，enumerate 再给这个元组加上索引，因此循环变量结构是 index, (name, score)。这是一种常见的多层解包形式。"
    },
    {
        "type": "heading",
        "text": "zip 也可以转置二维数据"
    },
    {
        "type": "code",
        "content": "rows = [\n    [\"Alice\", 80, 90],\n    [\"Bob\", 75, 88],\n    [\"Chen\", 92, 95],\n]\n\nfor column in zip(*rows):\n    print(column)",
        "title": "使用 zip(*rows) 交换行列",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "星号 * 在函数调用中会把列表中的每一行作为独立参数传给 zip。zip 再按位置配对，于是原来的列就变成了一组元组。这里要求各行长度能够正确对应；行长度不一致时默认仍会按最短长度截断。"
    },
    {
        "type": "heading",
        "text": "真实场景：对齐商品名称、价格和库存"
    },
    {
        "type": "code",
        "content": "products = [\"键盘\", \"鼠标\", \"显示器\"]\nprices = [299, 89, 1299]\nstocks = [12, 35, 5]\n\nfor index, (name, price, stock) in enumerate(\n    zip(products, prices, stocks, strict=True),\n    start=1\n):\n    print(f\"{index}. {name}：￥{price}，库存 {stock}\")",
        "title": "三组序列同时配对",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果数据之间存在明确的对应关系，zip 很方便；但如果数据字段经常增减、来源不同或需要按名称访问，使用字典列表或专门的数据对象可能更合适。选择数据结构时要考虑后续维护，而不只是当前循环写起来是否短。"
    },
    {
        "type": "practice",
        "title": "练习：生成成绩单",
        "description": "给定姓名、语文成绩和数学成绩三个列表。使用 enumerate 与 zip 生成从 1 开始编号的成绩单，并计算每位学生的总分。先验证三个列表长度一致。",
        "starterCode": "names = [\"Alice\", \"Bob\", \"Chen\"]\nchinese = [88, 92, 79]\nmath_scores = [95, 81, 91]\n\n# 完成成绩单输出\n"
    },
    {
        "type": "thinking",
        "title": "如果 zip 的两组数据错位，会发生什么？",
        "description": "例如姓名列表按字母排序，但成绩列表按原始顺序排列。长度相同并不代表数据对应正确。真实数据处理中，如何使用共同 ID 或字典结构保证配对关系？"
    },
    {
        "type": "checklist",
        "items": [
            "能使用 enumerate 同时取得索引和值。",
            "知道 start 不会改变列表真实索引。",
            "能使用 zip 按位置配对多个序列。",
            "理解 zip 默认按最短序列停止。",
            "知道 Python 3.10+ 的 strict=True。",
            "能组合 enumerate、zip 和序列解包。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够使用 enumerate() 同时获取索引和值，并根据需要设置起始编号。",
    "能够使用 zip() 按位置配对多个序列，并说明它默认在最短序列结束时停止。",
    "能够组合 enumerate() 与 zip() 处理商品名称、价格、库存等对应数据。"
];

export const py_02_11 = section;

export default section;
