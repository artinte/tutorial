/* PYTHON QUICK START · 第 02 章 · py-02-05 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-05",
    "break、continue 与循环 else",
    "掌握提前退出、跳过当前迭代和循环 else 的语义，理解它们在嵌套循环中的作用范围，并通过搜索案例掌握正确用法。",
    [
    {
        "type": "paragraph",
        "text": "循环通常会处理完所有元素，但有时我们希望提前停止，或者跳过当前元素。break 和 continue 可以改变循环的正常执行过程；for...else 与 while...else 则可以表达“循环没有被 break 提前终止”的情况。"
    },
    {
        "type": "heading",
        "text": "break：结束当前循环"
    },
    {
        "type": "code",
        "content": "for number in range(1, 11):\n    if number == 6:\n        break\n    print(number)\n\nprint(\"循环已经结束\")",
        "title": "找到条件后提前退出",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "break 会立即结束它所在的最近一层 for 或 while 循环。break 后面的循环体语句不会执行，程序会继续执行循环之后的语句。"
    },
    {
        "type": "heading",
        "text": "continue：跳过本轮剩余代码"
    },
    {
        "type": "code",
        "content": "for number in range(1, 6):\n    if number == 3:\n        continue\n\n    print(\"处理数字：\", number)\n    print(\"本轮完成\")",
        "title": "跳过数字 3",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "continue 不会结束整个循环，只会跳过当前这一轮中 continue 后面的语句，然后开始下一轮。它适合过滤不需要处理的数据，例如跳过空行、跳过无效记录。"
    },
    {
        "type": "heading",
        "text": "break 与 continue 的区别"
    },
    {
        "type": "concepts",
        "items": [
            "break：终止当前循环，后续迭代不再发生",
            "continue：结束当前迭代，循环仍然继续",
            "两者都只作用于最近一层循环",
            "循环之后的语句仍会正常执行"
        ],
        "ordered": false
    },
    {
        "type": "code",
        "content": "numbers = [3, 8, -1, 6, 0, 9]\n\nfor number in numbers:\n    if number < 0:\n        print(\"跳过负数\")\n        continue\n    if number == 0:\n        print(\"遇到 0，停止\")\n        break\n    print(\"处理：\", number)\n\nprint(\"处理结束\")",
        "title": "在同一循环中使用 continue 和 break",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "嵌套循环中只跳出最近一层"
    },
    {
        "type": "paragraph",
        "text": "如果循环内部还有循环，break 和 continue 只作用于它们所在的那一层。内层 break 不会自动结束外层循环。理解这一点，可以避免以为整个搜索已经停止，实际上外层还在继续。"
    },
    {
        "type": "code",
        "content": "for row in range(1, 4):\n    print(\"第\", row, \"行\")\n    for column in range(1, 5):\n        if column == 3:\n            break\n        print(\"  列：\", column)\n\nprint(\"全部完成\")",
        "title": "内层 break 的作用范围",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果需要从多层循环中退出，可以使用一个标记变量，在外层循环检查标记；也可以把搜索逻辑封装成函数，在找到结果时 return。初学阶段先掌握标记变量，后续学习函数后再理解 return 的控制效果。"
    },
    {
        "type": "code",
        "content": "found = False\n\nfor row in range(3):\n    for column in range(4):\n        if row == 1 and column == 2:\n            found = True\n            break\n    if found:\n        break\n\nprint(\"找到目标：\", found)",
        "title": "使用标记退出多层循环",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "for...else：没有被 break 终止时执行 else"
    },
    {
        "type": "paragraph",
        "text": "循环也可以带 else。它与 if...else 不同：循环的 else 会在循环正常结束时执行，也就是没有被 break 提前终止时执行。循环遍历完所有元素、或者 while 条件变成 False，通常都属于正常结束。"
    },
    {
        "type": "code",
        "content": "numbers = [2, 4, 6, 8]\n\nfor number in numbers:\n    if number % 2 != 0:\n        print(\"发现奇数\")\n        break\nelse:\n    print(\"没有发现奇数\")",
        "title": "循环正常结束时执行 else",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果循环因为 break 退出，else 不执行；如果循环自然耗尽，else 执行。continue 不会阻止 else，因为 continue 只是跳过当前一轮，并没有提前终止整个循环。"
    },
    {
        "type": "heading",
        "text": "while...else 的执行规则"
    },
    {
        "type": "code",
        "content": "count = 1\n\nwhile count <= 3:\n    print(count)\n    count += 1\nelse:\n    print(\"循环条件变为 False，正常结束\")",
        "title": "while 正常结束",
        "language": "python"
    },
    {
        "type": "code",
        "content": "count = 1\n\nwhile count <= 5:\n    if count == 3:\n        print(\"提前停止\")\n        break\n    count += 1\nelse:\n    print(\"不会执行到这里\")",
        "title": "break 会跳过循环 else",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "用循环 else 实现搜索"
    },
    {
        "type": "code",
        "content": "users = [\"Alice\", \"Bob\", \"Chen\"]\ntarget = \"David\"\n\nfor user in users:\n    if user == target:\n        print(\"找到用户：\", user)\n        break\nelse:\n    print(\"用户不存在\")",
        "title": "搜索成功 break，搜索失败 else",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "这个结构把“搜索过程”和“没有找到”的处理放在一起，不需要额外设置 found 标记。若搜索逻辑复杂、需要多个退出条件，使用普通标记变量也完全合理。不要为了使用 else 而牺牲代码可读性。"
    },
    {
        "type": "heading",
        "text": "容易误解的地方"
    },
    {
        "type": "list",
        "items": [
            "循环 else 不是“循环体中 if 条件不成立时执行”。",
            "continue 不会阻止循环 else 执行。",
            "break 只退出最近一层循环。",
            "循环开始前就没有元素时，for 的 else 仍会执行。",
            "不要把 break 写在本来需要执行的状态更新之前，导致循环状态不一致。"
        ],
        "ordered": false
    },
    {
        "type": "practice",
        "title": "练习：查找第一个满足条件的商品",
        "description": "给定商品价格列表，找到第一个价格低于 50 元的商品并输出。如果没有符合条件的商品，输出“没有找到”。分别使用 break + 标记变量和 for...else 两种方式实现。",
        "starterCode": "prices = [120, 88, 65, 72]\n\n# 查找第一个低于 50 元的价格\n"
    },
    {
        "type": "thinking",
        "title": "什么时候循环 else 会降低可读性？",
        "description": "如果团队成员不熟悉 for...else，是否应该使用 found 标记变量？比较两种写法的意图是否容易被理解。代码的清晰程度比语法技巧更重要。"
    },
    {
        "type": "checklist",
        "items": [
            "能解释 break 和 continue 的区别。",
            "知道它们只作用于最近一层循环。",
            "能用标记变量退出多层循环。",
            "理解循环 else 的触发条件。",
            "知道 break 会阻止循环 else 执行。",
            "能用循环 else 表达搜索未命中。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够使用 break 结束循环，使用 continue 跳过当前轮次的剩余语句。",
    "能够解释 for...else 和 while...else 的执行条件，区分自然结束与 break 退出。",
    "能够使用循环控制语句完成查找、过滤和搜索任务，并避免常见逻辑错误。"
];

export const py_02_05 = section;

export default section;
