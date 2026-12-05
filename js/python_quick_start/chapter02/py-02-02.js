/* PYTHON QUICK START · 第 02 章 · py-02-02 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-02",
    "if / elif / else：组织条件分支",
    "掌握条件语句的执行路径、缩进规则、多分支顺序、嵌套判断和条件表达式，并学会用测试验证分支是否完整。",
    [
    {
        "type": "paragraph",
        "text": "上一节学习了如何得到 True 和 False。本节把布尔表达式放进程序执行流程中：条件成立时执行一组语句，不成立时执行另一组语句。条件语句让程序能够根据数据改变行为。"
    },
    {
        "type": "heading",
        "text": "if 的基本结构"
    },
    {
        "type": "code",
        "content": "temperature = 31\n\nif temperature >= 30:\n    print(\"天气炎热，注意补水\")\n\nprint(\"天气提示结束\")",
        "title": "最简单的 if",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "Python 先计算 if 后面的条件。如果结果为真，就执行冒号后缩进的代码块；如果结果为假，就跳过这个代码块，继续执行后面的语句。冒号表示代码块开始，缩进表示哪些语句属于这个分支。"
    },
    {
        "type": "concepts",
        "items": [
            "if：开始一个条件分支",
            "条件表达式：结果必须能够进行真值判断",
            "冒号：标记代码块开始",
            "缩进：确定代码块的范围",
            "条件不成立时：跳过当前 if 代码块"
        ],
        "ordered": false
    },
    {
        "type": "heading",
        "text": "if / else：二选一"
    },
    {
        "type": "code",
        "content": "score = 72\n\nif score >= 60:\n    result = \"及格\"\nelse:\n    result = \"未及格\"\n\nprint(result)",
        "title": "if 与 else",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "else 不需要再写条件，它表示前面的 if 条件不成立时执行的备用路径。一个 if 结构中最多只有一个与之对应的 else。else 应与 if 对齐，而不是缩进到 if 的代码块内部。"
    },
    {
        "type": "heading",
        "text": "if / elif / else：多个互斥分支"
    },
    {
        "type": "paragraph",
        "text": "当结果有多个等级时，可以使用 elif。Python 从上到下依次检查条件，遇到第一个成立的分支就执行，然后跳过整个分支结构。后面的 elif 不会继续检查。"
    },
    {
        "type": "code",
        "content": "score = 86\n\nif score >= 90:\n    level = \"优秀\"\nelif score >= 80:\n    level = \"良好\"\nelif score >= 60:\n    level = \"及格\"\nelse:\n    level = \"需要补考\"\n\nprint(level)",
        "title": "成绩分级",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "分支顺序会改变结果。成绩 95 同时满足 >= 90、>= 80、>= 60，但程序只执行第一个成立的分支。因此应把条件从严格、范围较窄的情况开始排列，再处理较宽泛的情况。若把 score >= 60 放在最前面，后面的优秀和良好分支将永远无法执行。"
    },
    {
        "type": "code",
        "content": "score = 95\n\n# 错误示范：宽泛条件放在前面\nif score >= 60:\n    print(\"及格\")\nelif score >= 90:\n    print(\"优秀\")\n\n# 输出只有：及格",
        "title": "分支遮蔽问题",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "边界值与区间设计"
    },
    {
        "type": "paragraph",
        "text": "对分数分级、年龄范围、价格区间等规则，先确定区间是否包含端点。可以把规则写成表格：90–100 优秀、80–89 良好、60–79 及格、0–59 未及格。然后选择 >=、< 等运算符，避免区间重叠或遗漏。"
    },
    {
        "type": "code",
        "content": "score = 89\n\nif 90 <= score <= 100:\n    level = \"优秀\"\nelif 80 <= score < 90:\n    level = \"良好\"\nelif 60 <= score < 80:\n    level = \"及格\"\nelif 0 <= score < 60:\n    level = \"未及格\"\nelse:\n    level = \"成绩超出有效范围\"\n\nprint(level)",
        "title": "显式写出有效区间",
        "language": "python"
    },
    {
        "type": "note",
        "title": "不要遗漏无效输入",
        "content": "如果 score 可能来自用户输入或文件，除了业务分级，还要考虑 -5、101、空值以及非数字。控制流负责选择路径，但输入校验应在业务计算之前完成。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "嵌套 if：一个判断内部再判断"
    },
    {
        "type": "paragraph",
        "text": "有时只有满足第一个条件后，才需要继续判断第二个条件。例如先判断用户是否登录，再判断账户是否具有管理员权限。嵌套 if 可以表达这种依赖关系。"
    },
    {
        "type": "code",
        "content": "is_logged_in = True\nrole = \"admin\"\n\nif is_logged_in:\n    if role == \"admin\":\n        print(\"进入管理后台\")\n    else:\n        print(\"当前账户没有管理员权限\")\nelse:\n    print(\"请先登录\")",
        "title": "登录状态与角色权限",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "嵌套层数过多会让代码难以阅读。可以通过 and 合并简单条件，或者把判断拆成有意义的变量。不要为了减少行数而把所有判断挤成一行；清晰比短小重要。"
    },
    {
        "type": "code",
        "content": "is_logged_in = True\nrole = \"admin\"\n\nif is_logged_in and role == \"admin\":\n    print(\"进入管理后台\")\nelse:\n    print(\"无法进入管理后台\")",
        "title": "用逻辑表达式合并简单条件",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "条件表达式：简单的二选一赋值"
    },
    {
        "type": "code",
        "content": "score = 75\nresult = \"及格\" if score >= 60 else \"未及格\"\nprint(result)",
        "title": "条件表达式",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "条件表达式的结构是 value_if_true if condition else value_if_false。它适合简单、结果明确的二选一赋值。若分支中包含多条语句、复杂计算或多层逻辑，仍然应该使用普通 if / else。"
    },
    {
        "type": "heading",
        "text": "分支覆盖：每一种情况都要有去处"
    },
    {
        "type": "paragraph",
        "text": "可靠的条件结构需要考虑三件事：条件是否覆盖全部合法输入；条件之间是否发生冲突；每个分支是否都能产生合理结果。对于互斥区间，最好明确上下界；对于资格规则，最好把业务条件拆成独立布尔变量。"
    },
    {
        "type": "code",
        "content": "amount = 240\nis_member = True\n\nif amount < 0:\n    message = \"金额不能为负数\"\nelif amount == 0:\n    message = \"订单金额为 0\"\nelif is_member and amount >= 200:\n    message = \"会员满额优惠\"\nelif amount >= 200:\n    message = \"普通满额活动\"\nelse:\n    message = \"未达到活动门槛\"\n\nprint(message)",
        "title": "从异常情况到正常业务路径",
        "language": "python"
    },
    {
        "type": "practice",
        "title": "练习：订单运费计算",
        "description": "设计一个运费规则：订单金额达到 199 元免运费；会员订单满 99 元免运费；其他订单收取 12 元。金额小于 0 时输出错误提示。请按正确顺序组织分支，并测试 0、98、99、198、199。",
        "starterCode": "amount = 120\nis_member = True\n\n# 完成运费判断\n"
    },
    {
        "type": "thinking",
        "title": "分支顺序为什么重要？",
        "description": "如果把“订单金额大于等于 99”放在会员判断前面，会发生什么？请给出一个能够暴露错误的测试数据，并解释程序实际执行了哪个分支。"
    },
    {
        "type": "checklist",
        "items": [
            "能读懂 if、elif、else 的执行顺序。",
            "能正确使用冒号和缩进。",
            "知道多个条件同时成立时只执行第一个匹配分支。",
            "能设计没有重叠、没有遗漏的区间。",
            "能判断是否需要嵌套 if。",
            "能选择普通分支或条件表达式。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够编写 if、if / else 和 if / elif / else，根据条件选择执行路径。",
    "能够正确使用冒号、缩进和嵌套判断，说明每条语句属于哪个分支。",
    "能够为成绩等级、资格判断等任务设计完整分支，并使用测试检查边界情况。"
];

export const py_02_02 = section;

export default section;
