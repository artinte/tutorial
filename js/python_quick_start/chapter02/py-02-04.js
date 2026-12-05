/* PYTHON QUICK START · 第 02 章 · py-02-04 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-04",
    "while 循环：由条件控制重复",
    "掌握 while 的条件检查模型、状态更新、计数循环、输入循环、哨兵值和无限循环排查。",
    [
    {
        "type": "paragraph",
        "text": "for 通常适合遍历一组已有的数据；while 则适合表达“只要条件成立，就继续执行”。当循环次数事先无法确定，或者程序需要等待用户输入、状态变化时，while 很有用。"
    },
    {
        "type": "heading",
        "text": "while 的基本结构"
    },
    {
        "type": "code",
        "content": "count = 1\n\nwhile count <= 5:\n    print(count)\n    count += 1\n\nprint(\"循环结束\")",
        "title": "从 1 输出到 5",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "执行 while 时，Python 先检查条件。如果条件为 True，就执行循环体；执行完后回到 while，再次检查条件。条件变成 False 时，循环结束。与 if 不同，while 会反复检查同一个条件。"
    },
    {
        "type": "heading",
        "text": "循环的四个关键环节"
    },
    {
        "type": "concepts",
        "items": [
            "初始化：设置循环开始时的状态",
            "条件：决定是否继续执行",
            "循环体：完成当前一轮任务",
            "状态更新：改变变量，使程序逐渐接近结束条件"
        ],
        "ordered": false
    },
    {
        "type": "code",
        "content": "count = 1                 # 初始化\n\nwhile count <= 3:         # 条件检查\n    print(\"本轮：\", count)  # 循环体\n    count += 1            # 状态更新\n\nprint(\"最终：\", count)",
        "title": "把 while 拆成四个环节",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果缺少初始化，变量可能没有定义；如果条件写错，循环可能一次也不执行或永远执行；如果状态没有更新，循环可能无法结束。排查 while 时，逐项检查这四个环节。"
    },
    {
        "type": "heading",
        "text": "用 while 处理未知次数的输入"
    },
    {
        "type": "paragraph",
        "text": "用户可能输入任意多个数字，程序无法预先知道输入多少次。可以使用 while 反复读取输入，直到用户输入约定的结束标记。结束标记也称为哨兵值（sentinel），它用于通知程序停止接收数据。"
    },
    {
        "type": "code",
        "content": "total = 0\ncount = 0\n\nwhile True:\n    text = input(\"输入整数，输入 q 结束：\")\n\n    if text.lower() == \"q\":\n        break\n\n    number = int(text)\n    total += number\n    count += 1\n\nif count:\n    print(\"数量：\", count)\n    print(\"总和：\", total)\n    print(\"平均值：\", total / count)\nelse:\n    print(\"没有输入数字\")",
        "title": "输入结束标记与统计",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "这里使用 while True 表示先进入循环，再由内部条件决定何时 break。count 用来记录有效输入数量。退出后必须先判断 count 是否为 0，才能计算平均值，否则会发生除零错误。"
    },
    {
        "type": "heading",
        "text": "输入校验：不要假设用户总是输入正确"
    },
    {
        "type": "paragraph",
        "text": "int(text) 只能转换符合整数格式的文本。如果用户输入 abc、3.5 或空字符串，就会出现 ValueError。异常处理会在后续章节系统学习；本节先使用 isdigit() 演示简单校验，同时注意它对负数的处理限制。"
    },
    {
        "type": "code",
        "content": "while True:\n    text = input(\"请输入一个非负整数，q 退出：\").strip()\n\n    if text.lower() == \"q\":\n        print(\"退出输入\")\n        break\n\n    if not text.isdigit():\n        print(\"输入无效，请重新输入\")\n        continue\n\n    number = int(text)\n    print(\"你输入的是：\", number)",
        "title": "简单的非负整数输入校验",
        "language": "python"
    },
    {
        "type": "note",
        "title": "isdigit() 的适用范围",
        "content": "isdigit() 适合演示非负整数文本校验，但它不能直接接受负号，也不适合所有数字格式。实际项目中更稳妥的做法是尝试转换并处理 ValueError，后续异常处理章节会详细讲解。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "while 与 for 如何选择？"
    },
    {
        "type": "paragraph",
        "text": "如果有一个列表要逐项处理，for 通常更直接；如果要“持续询问直到输入 q”“等待计数器达到阈值”“重复尝试直到成功或超时”，while 更自然。不要为了使用 while 而手动维护一个本来可以直接遍历的数据索引。"
    },
    {
        "type": "code",
        "content": "items = [\"a\", \"b\", \"c\"]\n\n# 遍历已有集合：for 更自然\nfor item in items:\n    print(item)\n\n# 根据条件决定何时停止：while 更自然\nattempts = 0\nwhile attempts < 3:\n    print(\"尝试次数：\", attempts + 1)\n    attempts += 1",
        "title": "选择合适的循环",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "无限循环及其成因"
    },
    {
        "type": "paragraph",
        "text": "无限循环并不总是语法错误。程序可能运行正常，却一直无法离开循环。常见原因包括：循环变量没有更新；更新方向与条件相反；条件永远为真；continue 跳过了更新语句。"
    },
    {
        "type": "code",
        "content": "# 错误：count 从未变化\ncount = 1\nwhile count <= 3:\n    print(count)\n    # 忘记 count += 1\n\n# 修正：每轮都更新状态\ncount = 1\nwhile count <= 3:\n    print(count)\n    count += 1",
        "title": "检查循环变量是否推进",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "用循环不变量检查程序"
    },
    {
        "type": "paragraph",
        "text": "循环不变量是每轮循环开始或结束时都应该成立的事实。例如累加列表时，total 始终等于已经处理过元素的和；倒计时时，count 始终表示还剩多少次。给变量赋予明确含义，有助于检查更新语句是否正确。"
    },
    {
        "type": "practice",
        "title": "练习：账户余额模拟",
        "description": "初始余额为 1000 元。使用 while 循环模拟每月扣除 120 元，余额不足 120 元时停止。每轮输出月份和余额，并保证循环能够结束。",
        "starterCode": "balance = 1000\nmonth = 0\n\n# 使用 while 完成模拟\n"
    },
    {
        "type": "thinking",
        "title": "while True 一定是坏写法吗？",
        "description": "while True 本身没有问题，关键在于是否存在清晰、可达的退出条件。检查循环中所有 break 的触发条件，并确认用户输入或状态变化确实能够到达这些条件。"
    },
    {
        "type": "checklist",
        "items": [
            "能描述 while 每轮的条件检查过程。",
            "知道初始化、条件、循环体和状态更新的作用。",
            "能使用 while 处理未知次数的输入。",
            "能设计哨兵值与退出条件。",
            "能识别常见无限循环原因。",
            "能判断 for 与 while 的适用场景。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够解释 while 循环先检查条件再执行循环体的运行方式。",
    "能够通过初始化、条件判断和状态更新编写计数循环、输入循环与重复尝试程序。",
    "能够识别并修复无限循环和状态未更新问题，并判断 for 与 while 的适用场景。"
];

export const py_02_04 = section;

export default section;
