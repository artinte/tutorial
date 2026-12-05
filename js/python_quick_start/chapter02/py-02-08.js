/* PYTHON QUICK START · 第 02 章 · py-02-08 */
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

    formula,
    list,
    animation
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-08",
    "本章总结与挑战",
    "把控制流知识整理成自己的思维模型，并完成一个综合挑战。",
    [

                paragraph(
                    "第二章是 Python 入门阶段非常重要的一章。第一章让你能够让 Python 执行代码，而这一章开始让你决定代码应该什么时候执行、执行多少次以及什么时候停止。"
                ),

                concepts([
                    "比较运算产生 True / False",
                    "and / or / not 组合条件",
                    "if / elif / else 选择执行路径",
                    "for 遍历可迭代对象",
                    "range() 产生数字序列",
                    "while 根据条件重复执行",
                    "break 提前结束循环",
                    "continue 跳过当前迭代",
                    "for...else 可以表达搜索失败",
                    "while...else 可以处理正常结束",
                    "嵌套循环可以解决二维或多层重复任务"
                ]),

                checklist([
                    "我能正确区分 = 和 ==",
                    "我能使用 and / or / not",
                    "我理解 Python 的真值测试",
                    "我能写 if / elif / else",
                    "我理解 range() 的 stop 不包含规则",
                    "我能使用 for 遍历列表和字符串",
                    "我能使用 while 写条件循环",
                    "我知道什么时候使用 break",
                    "我知道什么时候使用 continue",
                    "我能理解 for...else",
                    "我能够分析一个简单程序的执行流程"
                ]),

                callout(
                    "最终挑战",

                    "不要照抄前面的例子。自己完成一个“学生成绩分析器”。"
                ),
                paragraph(
                    "完成挑战前，先把输入、处理和输出分开考虑。输入是成绩列表；处理包括过滤非法值、累计总分、统计及格人数以及更新最高分和最低分；输出则是有效人数、平均分、最高分、最低分和整体评价。把问题拆开后，再选择合适的控制流结构。"
                ),

                concepts([
                    "for：逐个检查成绩，适合遍历已有列表",
                    "if / continue：发现非法数据时跳过本轮",
                    "if / else：把有效成绩分成及格和不及格",
                    "计数器：记录有效成绩数量和分类数量",
                    "累加器：逐项累加总分",
                    "None：表示最高分或最低分尚未初始化",
                    "if count > 0：避免空数据时发生除零错误"
                ]),

                paragraph(
                    "最高分和最低分可以先设置为 None，表示目前还没有有效成绩。遇到第一条有效数据时，同时初始化最高分和最低分；之后再逐条比较并更新。这样即使输入列表为空，程序也不会把 0 错当成真实的最低分。"
                ),

                code(
                    `scores = [92, 58, 76, 88, 45, 100, 67, -5, 120]

total = 0
count = 0
passed = 0
failed = 0
highest = None
lowest = None

for score in scores:
    if not 0 <= score <= 100:
        print("忽略非法成绩：", score)
        continue

    total += score
    count += 1

    if score >= 60:
        passed += 1
    else:
        failed += 1

    if highest is None or score > highest:
        highest = score

    if lowest is None or score < lowest:
        lowest = score

if count == 0:
    print("没有有效成绩，无法生成报告。")
else:
    average = total / count
    print("有效人数：", count)
    print("总分：", total)
    print("平均分：", round(average, 2))
    print("最高分：", highest)
    print("最低分：", lowest)
    print("及格人数：", passed)
    print("不及格人数：", failed)`,
                    "学生成绩分析器：完整参考实现"
                ),

                paragraph(
                    "参考实现用于核对思路，不建议一开始就照着抄。可以先独立完成练习，再对照检查：非法数据是否被排除？count 是否只统计有效成绩？最高分和最低分是否正确初始化？空列表是否会导致除零错误？"
                ),

                checklist([
                    "空列表时程序能给出合理提示",
                    "负数和大于 100 的成绩不会进入统计",
                    "有效人数与及格、不及格人数相加关系正确",
                    "总分只累计有效成绩",
                    "最高分和最低分来自有效成绩",
                    "平均分只在有效人数大于 0 时计算",
                    "输出结果与手工计算的结果一致"
                ]),


                paragraph(
                    "程序要求：准备一组学生成绩，例如 [92, 58, 76, 88, 45, 100, 67]。程序需要遍历所有成绩，过滤非法数据，统计有效成绩数量、总分、平均分、最高分、最低分、及格人数和不及格人数。最后根据平均分给出整体评价。"
                ),

                practice(
                    "最终挑战：学生成绩分析器",

                    "要求尽量使用本章学习的控制流。不要直接调用现成的 max()、min()、sum() 完成全部工作，而是练习使用循环自己完成统计。",

                    `scores = [
    92,
    58,
    76,
    88,
    45,
    100,
    67
]

total = 0
count = 0
passed = 0
failed = 0

highest = None
lowest = None

for score in scores:

    # 1. 检查非法数据


    # 2. 更新总分和数量


    # 3. 判断及格


    # 4. 更新最高分


    # 5. 更新最低分


# 6. 计算平均分


# 7. 输出最终报告
`
                ),

                paragraph(
                    "完成这个挑战之后，你应该能够开始阅读大量简单 Python 程序。下一章会进入一个非常重要的主题：函数。"
                ),

                callout(
                    "下一章",

                    "第三章：函数——把程序组织起来。我们会开始学习如何设计函数、传递参数、返回结果、理解作用域，并使用函数完成真正的小型程序。"
                )

            ]
);

section.objectives = [
    "能够把本章的条件、循环和循环控制知识整理成解决问题的步骤，先明确数据范围、处理规则和统计指标。",
    "能够遍历成绩数据，过滤无效输入，并通过循环计算有效数量、总分、平均分、最高分、最低分及分类人数。",
    "能够将多个统计结果组织成清晰的分析报告，并使用普通值、边界值和异常值验证最终程序。"
];

section.outcomes = [
    "不依赖 max()、min()、sum() 等现成统计函数，独立完成学生成绩分析器。"
];

export const py_02_08 = section;
export default section;
