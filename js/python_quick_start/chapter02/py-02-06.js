/* PYTHON QUICK START · 第 02 章 · py-02-06 */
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
    "py-02-06",
    "综合实战：把控制流组合起来",
    "把比较、条件、for、while、break、continue 和数据处理组合成真正可以运行的小程序。",
    [

                paragraph(
                    "真正写程序时，我们很少只使用一个控制流结构。实际程序通常会把 if、for、while、break、continue 组合起来。"
                ),

                paragraph(
                    "这一节不再单独讲新语法，而是开始训练程序设计能力：先想清楚程序需要做什么，再决定控制流程。"
                ),
                paragraph(
                    "动手之前，先把需求拆成几个可以验证的小步骤。以成绩统计为例：第一步逐个读取成绩；第二步判断数据是否合法；第三步更新总人数、总分和分类计数；第四步在遍历结束后计算平均值；最后输出报告。每一步只负责一件事，程序就更容易检查。"
                ),

                callout(
                    "先设计流程，再写代码",
                    "遍历数据 → 校验数据 → 跳过无效项 → 更新统计状态 → 汇总结果 → 输出报告。遇到复杂需求时，先写出这条流程，再把每一步翻译成 if、for 或 while。"
                ),

                paragraph(
                    "这里还要考虑边界情况：列表可能为空，所有成绩都可能无效，平均值就不能直接用总分除以数量。程序不只要在示例数据上运行，还要在空数据和异常数据下保持合理行为。"
                ),

                code(
                    `scores = [92, 58, 76, 88, 45, 100, 67, -3, 120]

valid_scores = []
passed = 0
failed = 0

for score in scores:
    if not 0 <= score <= 100:
        print("跳过非法成绩：", score)
        continue

    valid_scores.append(score)

    if score >= 60:
        passed += 1
    else:
        failed += 1

if valid_scores:
    total = 0

    for score in valid_scores:
        total += score

    average = total / len(valid_scores)

    print("有效人数：", len(valid_scores))
    print("平均分：", round(average, 2))
    print("及格人数：", passed)
    print("不及格人数：", failed)
else:
    print("没有可统计的有效成绩。")`,
                    "先校验，再统计，并处理空数据"
                ),

                paragraph(
                    "注意 valid_scores 保存的是通过校验的数据。把原始数据和有效数据分开，可以避免非法成绩污染后续统计，也让后面的平均分、最高分和最低分只基于有效记录。真实项目中，这种“先清洗、再计算”的思路非常常见。"
                ),


                code(
                    `scores = [92, 58, 76, 88, 45, 100, 67]

passed = 0
failed = 0

for score in scores:

    if score < 0 or score > 100:
        print("发现非法成绩：", score)
        continue

    if score >= 60:
        passed += 1
    else:
        failed += 1

print("及格人数：", passed)
print("不及格人数：", failed)`,
                    "综合示例：成绩统计"
                ),

                paragraph(
                    "再看一个更加接近实际程序的例子：一个简单的命令行菜单。用户可以不断选择操作，直到主动退出。"
                ),

                code(
                    `while True:

    print()
    print("====== Python 小工具 ======")
    print("1. 查看欢迎信息")
    print("2. 计算 1 到 100 的总和")
    print("3. 输出 1 到 20 的偶数")
    print("4. 退出")

    choice = input("请选择：")

    if choice == "1":

        print("欢迎学习 Python！")

    elif choice == "2":

        total = 0

        for number in range(1, 101):
            total += number

        print("总和：", total)

    elif choice == "3":

        for number in range(1, 21):

            if number % 2 != 0:
                continue

            print(number)

    elif choice == "4":

        print("程序结束。")
        break

    else:

        print("无效选项，请重新输入。")`,
                    "综合实战：命令行菜单"
                ),

                callout(
                    "程序设计思维",

                    "看到一个问题时，不要马上开始写代码。先问自己：需要判断吗？需要重复吗？什么时候停止？哪些情况应该跳过？这些问题实际上就是在设计控制流程。"
                ),

                paragraph(
                    "最后完成一个真正的小程序：猜数字游戏。这个程序会综合使用变量、输入、比较、if、while、break 和计数。"
                ),

                code(
                    `import random

answer = random.randint(1, 100)

attempts = 0
max_attempts = 7

print("猜数字游戏")
print("我已经想好了一个 1～100 的数字。")
print(f"你最多有 {max_attempts} 次机会。")

while attempts < max_attempts:

    text = input("请输入你的猜测：")

    if not text.isdigit():
        print("请输入一个整数。")
        continue

    guess = int(text)

    attempts += 1

    if guess == answer:

        print(
            f"恭喜你，猜中了！"
            f"一共用了 {attempts} 次。"
        )

        break

    elif guess < answer:

        print("太小了。")

    else:

        print("太大了。")

else:

    print()
    print("机会已经用完。")
    print("正确答案是：", answer)`,
                    "综合实战：猜数字游戏"
                ),

                practice(
                    "练习 35：升级猜数字",

                    "在上面的猜数字游戏基础上增加功能：记录最佳成绩、允许用户重新开始、显示剩余次数，并在输入非法内容时不给程序造成错误。",

                    `import random

while True:

    answer = random.randint(1, 100)
    attempts = 0
    max_attempts = 7

    print()
    print("====== 猜数字游戏 ======")

    # 在这里完成游戏

    again = input("再玩一次？(y/n)：")

    if again.lower() != "y":
        break
`
                ),

                practice(
                    "练习 36：数字统计器",

                    "让用户不断输入数字。输入 quit 后结束。程序最后输出：输入数字的个数、总和、平均值、最大值和最小值。",

                    `numbers = []

while True:

    text = input(
        "请输入数字，输入 quit 结束："
    )

    if text.lower() == "quit":
        break

    # 在这里完成你的代码

print("输入数量：", len(numbers))

# 在这里继续完成统计
`
                ),

                practice(
                    "练习 37：简单 ATM",

                    "实现一个简单 ATM：初始余额为 1000 元。用户可以选择查询余额、存款、取款、退出。取款金额不能超过余额，输入金额必须大于 0。",

                    `balance = 1000

while True:

    print()
    print("====== ATM ======")
    print("1. 查询余额")
    print("2. 存款")
    print("3. 取款")
    print("4. 退出")

    choice = input("请选择：")

    # 在这里完成你的代码
`
                ),

                practice(
                    "练习 38：FizzBuzz",

                    "输出 1～100。如果数字能被 3 整除，输出 Fizz；能被 5 整除，输出 Buzz；同时能被 3 和 5 整除，输出 FizzBuzz；否则输出数字本身。",

                    `for number in range(1, 101):

    # 在这里完成你的代码
    pass
`
                )

            ]
);

section.objectives = [
    "能够把条件判断、for、while、break 和 continue 组合起来，将一段业务规则拆解为清晰的执行步骤。",
    "能够实现带有输入校验、菜单选择、余额更新、数据收集或分类统计的交互式小程序。",
    "能够独立分析综合任务的输入、状态、分支和结束条件，并通过多组测试数据检查程序结果。"
];

section.outcomes = [
    "组合条件判断和循环，独立完成一个带有输入校验、筛选或统计逻辑的小程序。"
];

export const py_02_06 = section;
export default section;
