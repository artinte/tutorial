/* PYTHON QUICK START · 第 02 章 · py-02-07 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-07",
    "控制流调试：定位条件与循环错误",
    "系统识别条件分支、循环边界、缩进、状态更新和循环控制中的常见 Bug，掌握追踪变量与最小化测试的方法。",
    [
    {
        "type": "paragraph",
        "text": "控制流错误有时不会让程序崩溃，而是让程序给出错误结果。比如分支顺序不合理、循环少执行一次、变量更新位置错误、continue 跳过必要代码。这类问题需要通过观察执行路径和变量变化来定位。"
    },
    {
        "type": "heading",
        "text": "赋值与比较混淆"
    },
    {
        "type": "code",
        "content": "score = 80\n\n# 判断应使用 ==，赋值使用 =\nif score == 80:\n    print(\"成绩恰好为 80\")",
        "title": "使用正确的比较运算符",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "在 if 条件中写 score = 80 会产生语法错误，因为赋值语句不能直接作为普通条件表达式。遇到 SyntaxError 时，先检查等号、冒号、括号和引号是否成对。"
    },
    {
        "type": "heading",
        "text": "区间边界写错"
    },
    {
        "type": "code",
        "content": "amount = 200\n\n# 业务要求：满 200 元\nif amount >= 200:\n    print(\"达到门槛\")\n\n# 若写成 amount > 200，恰好 200 会被排除",
        "title": "用临界值检查运算符",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "调试区间判断时，不要只测试 150 和 300 这样的普通值。对于门槛 200，必须测试 199、200、201。对于包含上下界的区间，还要测试最小值、最大值以及边界外相邻值。"
    },
    {
        "type": "heading",
        "text": "分支顺序错误"
    },
    {
        "type": "code",
        "content": "score = 95\n\n# 错误：第一个条件过于宽泛\nif score >= 60:\n    result = \"及格\"\nelif score >= 90:\n    result = \"优秀\"\n\n# 修正：从高门槛到低门槛\nif score >= 90:\n    result = \"优秀\"\nelif score >= 60:\n    result = \"及格\"",
        "title": "先检查是否有分支遮蔽",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "缩进导致执行次数错误"
    },
    {
        "type": "code",
        "content": "total = 0\nfor number in [1, 2, 3]:\n    total += number\n    print(\"当前总和：\", total)\n\nprint(\"最终总和：\", total)",
        "title": "区分循环内部和循环之后",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果把 print(\"最终总和\") 缩进到循环内部，就会每轮输出一次；如果把 total += number 放到循环外面，就只会累加最后一个 number。缩进不是视觉排版，而是 Python 语法的一部分。"
    },
    {
        "type": "heading",
        "text": "循环少一次或多一次"
    },
    {
        "type": "paragraph",
        "text": "range 的 stop 不包含在结果中，因此 range(1, 5) 只有 1、2、3、4。循环边界问题常见于“第一个编号从 1 开始”“总共要执行 N 次”“最后一个索引是 len(items)-1”等场景。"
    },
    {
        "type": "code",
        "content": "items = [\"a\", \"b\", \"c\"]\n\nprint(len(items))            # 3\nprint(list(range(len(items))))  # [0, 1, 2]\n\n# 错误：range(len(items) - 1) 会漏掉最后一个元素\nfor index in range(len(items)):\n    print(items[index])",
        "title": "用长度和索引检查边界",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "while 没有更新状态"
    },
    {
        "type": "code",
        "content": "count = 1\nwhile count <= 3:\n    print(count)\n    count += 1  # 必须确保状态推进",
        "title": "检查 while 的更新语句",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果更新语句放在 continue 后面，就可能永远无法执行。尤其要小心以下结构：条件满足时 continue，而更新语句位于 continue 后面。解决方法是把状态更新放到所有分支都能到达的位置，或改用 for。"
    },
    {
        "type": "code",
        "content": "count = 0\nwhile count < 5:\n    count += 1\n    if count == 3:\n        continue\n    print(count)",
        "title": "确保 continue 前已经推进状态",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "使用跟踪输出观察每一轮"
    },
    {
        "type": "paragraph",
        "text": "当结果不符合预期时，可以暂时打印关键变量。跟踪输出应该包含轮次、当前元素、判断结果和累计状态。找到问题后，应删除无关调试输出，避免污染最终程序。"
    },
    {
        "type": "code",
        "content": "numbers = [4, 7, 2]\ntotal = 0\n\nfor index, number in enumerate(numbers, start=1):\n    total += number\n    print(\n        \"轮次：\", index,\n        \"当前值：\", number,\n        \"累计：\", total\n    )",
        "title": "打印每轮状态",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "用最小测试复现问题"
    },
    {
        "type": "paragraph",
        "text": "如果一个程序包含很多数据和分支，先缩小到最小输入。例如只用一个元素测试循环；只用边界值测试条件；只保留触发错误的那一层循环。最小复现可以减少无关因素，让问题更容易被定位。"
    },
    {
        "type": "code",
        "content": "def is_passed(score):\n    return score >= 60\n\n# 最小边界测试\nfor value in [59, 60, 61]:\n    print(value, is_passed(value))",
        "title": "用三个数据测试边界",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "调试检查顺序"
    },
    {
        "type": "list",
        "items": [
            "先读错误信息，区分语法错误、运行时错误和逻辑错误。",
            "确认输入数据的实际值与类型。",
            "逐行检查条件表达式是否得到预期布尔值。",
            "确认分支顺序以及每个分支是否可达。",
            "检查循环开始、结束和每轮状态更新。",
            "检查 break、continue 是否跳过必要语句。",
            "使用最小数据复现，并记录预期结果。"
        ],
        "ordered": false
    },
    {
        "type": "practice",
        "title": "练习：修复统计程序中的 Bug",
        "description": "下面程序试图统计 1 到 10 的偶数总和，但存在边界或逻辑问题。修改代码，使结果为 30，并解释每一处修改。",
        "starterCode": "total = 0\nfor number in range(1, 10):\n    if number % 2 == 1:\n        continue\n    total = number\nprint(total)\n"
    },
    {
        "type": "thinking",
        "title": "为什么逻辑错误比语法错误更难发现？",
        "description": "语法错误通常会让解释器立即报告问题；逻辑错误却可能正常运行，只是结果不符合需求。如何通过测试用例、预期结果和变量跟踪降低这类风险？"
    },
    {
        "type": "checklist",
        "items": [
            "能区分语法错误、运行时错误和逻辑错误。",
            "会检查分支遮蔽与边界运算符。",
            "能识别缩进导致的执行范围问题。",
            "能检查 range 的起止边界。",
            "能发现 while 状态没有推进的问题。",
            "会使用跟踪输出和最小测试定位错误。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够识别赋值与比较混淆、区间边界错误和分支顺序错误。",
    "能够定位缩进、循环次数和 while 状态更新造成的问题，并解释错误原因。",
    "能够使用跟踪输出和最小测试复现问题、定位错误并修复代码。"
];

export const py_02_07 = section;

export default section;
