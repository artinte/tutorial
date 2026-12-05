/* PYTHON QUICK START · 第 02 章 · py-02-06 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-06",
    "综合实战：构建成绩统计程序",
    "把条件、循环、输入校验、累加、计数、最值和结果输出组合起来，完成一个结构清晰、可验证的小型数据处理程序。",
    [
    {
        "type": "paragraph",
        "text": "前面的课程分别讲解了条件与循环。真正写程序时，它们通常会组合出现。本节通过一个成绩统计任务，练习从需求拆解、数据校验到统计汇总的完整过程。"
    },
    {
        "type": "heading",
        "text": "先明确程序需求"
    },
    {
        "type": "paragraph",
        "text": "程序接收一组学生成绩，忽略无效数据，统计有效人数、总分、平均分、最高分、最低分和及格人数，并根据平均分给出整体评价。为了让示例聚焦控制流，先把成绩放在列表中，后续学习文件和输入时再扩展数据来源。"
    },
    {
        "type": "list",
        "items": [
            "输入：一组成绩数据。",
            "校验：成绩必须是数字，并且处于 0 到 100。",
            "统计：人数、总分、最高分、最低分、及格人数。",
            "计算：平均分。",
            "输出：统计报告与无数据提示。"
        ],
        "ordered": true
    },
    {
        "type": "heading",
        "text": "先实现最小版本"
    },
    {
        "type": "code",
        "content": "scores = [82, 91, 67, 58, 105, -3, 76]\n\ntotal = 0\ncount = 0\npassed = 0\n\nfor score in scores:\n    if score < 0 or score > 100:\n        continue\n\n    total += score\n    count += 1\n\n    if score >= 60:\n        passed += 1\n\nif count > 0:\n    average = total / count\n    print(\"有效人数：\", count)\n    print(\"平均分：\", round(average, 2))\n    print(\"及格人数：\", passed)\nelse:\n    print(\"没有有效成绩\")",
        "title": "先完成核心统计",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "这里使用 continue 跳过无效成绩。total 和 count 只统计有效数据；passed 只对有效成绩进行判断。平均分必须在 count 大于 0 时计算，否则会出现除零错误。"
    },
    {
        "type": "heading",
        "text": "加入最高分和最低分"
    },
    {
        "type": "paragraph",
        "text": "最值统计需要一个初始值。最简单的方式是在确认至少有一个有效成绩后，用第一个有效成绩初始化最高分和最低分；也可以使用 None 表示尚未发现有效数据。下面采用 None，能清楚表达“目前还没有统计值”。"
    },
    {
        "type": "code",
        "content": "scores = [82, 91, 67, 58, 105, -3, 76]\n\ntotal = 0\ncount = 0\npassed = 0\nhighest = None\nlowest = None\n\nfor score in scores:\n    if not 0 <= score <= 100:\n        continue\n\n    total += score\n    count += 1\n    if score >= 60:\n        passed += 1\n\n    if highest is None or score > highest:\n        highest = score\n    if lowest is None or score < lowest:\n        lowest = score\n\nif count:\n    print(\"平均分：\", total / count)\n    print(\"最高分：\", highest)\n    print(\"最低分：\", lowest)\nelse:\n    print(\"没有有效成绩\")",
        "title": "安全初始化最值",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "把统计过程分成阶段"
    },
    {
        "type": "paragraph",
        "text": "一个循环可以同时统计多项指标，但当逻辑继续增长时，可以把程序拆成几个阶段：验证数据、遍历统计、汇总计算、格式化输出。每个阶段都应有明确的输入和输出。这样即使还没有把代码封装成多个函数，也能保持程序结构清晰。"
    },
    {
        "type": "code",
        "content": "scores = [82, 91, 67, 58, 105, -3, 76]\nvalid_scores = []\ninvalid_scores = []\n\n# 阶段 1：数据校验\nfor score in scores:\n    if isinstance(score, (int, float)) and 0 <= score <= 100:\n        valid_scores.append(score)\n    else:\n        invalid_scores.append(score)\n\n# 阶段 2：统计汇总\nif valid_scores:\n    total = sum(valid_scores)\n    average = total / len(valid_scores)\n    passed = 0\n    for score in valid_scores:\n        if score >= 60:\n            passed += 1\n\n    print(\"有效成绩：\", valid_scores)\n    print(\"无效数据：\", invalid_scores)\n    print(\"平均分：\", round(average, 2))\n    print(\"及格人数：\", passed)\nelse:\n    print(\"没有有效成绩\")",
        "title": "把校验与统计分开",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "分阶段的优点是可以单独检查 valid_scores 和 invalid_scores，确认数据校验是否正确。缺点是可能多遍历一次数据。对于初学者，清晰的流程通常比过早追求少一次循环更重要。"
    },
    {
        "type": "heading",
        "text": "用条件分支生成评价"
    },
    {
        "type": "code",
        "content": "average = 78.5\n\nif average >= 90:\n    comment = \"表现优秀\"\nelif average >= 80:\n    comment = \"表现良好\"\nelif average >= 60:\n    comment = \"达到基本要求\"\nelse:\n    comment = \"需要加强练习\"\n\nprint(comment)",
        "title": "根据平均分生成评价",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "加入二维数据：按班级统计"
    },
    {
        "type": "paragraph",
        "text": "如果有多个班级，可以用二维列表保存数据：外层列表表示班级，内层列表表示该班级的成绩。外层循环遍历班级，内层循环统计每个班级的成绩。"
    },
    {
        "type": "code",
        "content": "classes = {\n    \"一班\": [82, 91, 67, 58],\n    \"二班\": [75, 88, 93, 81],\n    \"三班\": [60, 55, 72, 90]\n}\n\nfor class_name, scores in classes.items():\n    if not scores:\n        print(class_name, \"暂无成绩\")\n        continue\n\n    total = 0\n    passed = 0\n    for score in scores:\n        total += score\n        if score >= 60:\n            passed += 1\n\n    average = total / len(scores)\n    print(class_name, \"平均分：\", round(average, 1), \"及格人数：\", passed)",
        "title": "嵌套统计多个班级",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "完整程序应该测试哪些情况？"
    },
    {
        "type": "list",
        "items": [
            "正常情况：包含多个有效成绩。",
            "边界情况：0、60、100。",
            "无效情况：负数、超过 100、文本或 None。",
            "空数据：列表为空。",
            "全部无效：没有任何成绩进入统计。",
            "单条数据：只有一个有效成绩。"
        ],
        "ordered": false
    },
    {
        "type": "paragraph",
        "text": "程序没有报错，并不代表结果正确。应为每类输入准备预期结果，尤其检查 count=0、恰好 60 分、最高分和最低分相同等情况。"
    },
    {
        "type": "practice",
        "title": "练习：完善成绩分析报告",
        "description": "在现有程序中增加优秀人数（成绩不低于 90）、不及格人数、及格率，并输出一个包含统计结果的报告。请确保空列表时不会除零，并且无效数据不参与任何统计。",
        "starterCode": "scores = [82, 91, 67, 58, 105, -3, 76]\n\n# 完善成绩分析程序\n"
    },
    {
        "type": "thinking",
        "title": "一次遍历和多次遍历如何取舍？",
        "description": "把校验和统计写在一个循环里，可以减少遍历次数；分成两个循环则更容易理解和测试。对于几百条数据，这两种方式差异通常不大。什么时候清晰度更重要？什么时候性能才值得优先考虑？"
    },
    {
        "type": "checklist",
        "items": [
            "能从需求中拆出输入、校验、统计和输出。",
            "能用 continue 跳过无效数据。",
            "能组合累加、计数和最值统计。",
            "能处理空列表与全部无效数据。",
            "能用嵌套循环统计多个班级。",
            "能设计覆盖正常值和边界值的测试。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够把条件判断和循环组合起来，拆解成绩分析任务的处理步骤。",
    "能够遍历成绩数据，计算有效数量、总分、平均分、最高分和最低分。",
    "能够使用条件分支生成评价并测试空数据、边界分数和多组班级数据。"
];

export const py_02_06 = section;

export default section;
