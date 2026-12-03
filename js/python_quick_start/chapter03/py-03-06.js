/* 第三章独立小节：内容块统一使用共享构造器。 */

import {
    paragraph,
    code as codeBlock,
    practice,
    thinking as createThinking,
    note,
    callout,
    concepts,
    checklist,
    lesson as createLesson
} from "../../shared/content_blocks.js";

const code = (...args) => codeBlock(...args);
const thinking = (title, description, items) => ({
    ...createThinking(title, description),
    ...(items ? { items } : {})
});

const section = createLesson(
            "py-03-06",
            "实战：用函数组织一个完整程序",
            "第一次使用函数组织一个完整的小程序。",
            [

                paragraph(
                    "前面的例子都是一个个独立的小任务。现在把第二章学习的变量、条件、循环，与本章学习的函数组合起来，真正组织一个完整的小程序。"
                ),

                paragraph(
                    "我们先从经典的猜数字游戏开始。为了方便直接运行，下面先提供一个不依赖 input() 的自动演示版本。之后再给出真正的交互版本。"
                ),

                code(
                    `import random


def check_guess(guess, answer):

    if guess == answer:
        return "正确"

    if guess < answer:
        return "太小"

    return "太大"


answer = 42

guesses = [20, 60, 35, 45, 42]

for guess in guesses:

    result = check_guess(
        guess,
        answer
    )

    print(
        "猜测：",
        guess,
        "结果：",
        result
    )

    if result == "正确":
        print("猜中了！")
        break`,

                    "函数化猜数字逻辑"
                ),

                paragraph(
                    "这里把“判断猜测结果”独立成了 check_guess()。主程序只负责组织流程。这样以后如果游戏规则改变，只需要修改对应函数。"
                ),

                code(
                    `import random


def generate_answer():

    return random.randint(1, 100)


def check_guess(guess, answer):

    if guess == answer:
        return "correct"

    if guess < answer:
        return "small"

    return "large"


answer = generate_answer()

guesses = [10, 30, 50, 70, 90]

for guess in guesses:

    result = check_guess(
        guess,
        answer
    )

    print("猜测：", guess)

    if result == "correct":
        print("猜对了！")
        break

    elif result == "small":
        print("太小了")

    else:
        print("太大了")

print("答案：", answer)`,

                    "拆分游戏逻辑"
                ),

                paragraph(
                    "真正的交互版本可以使用 input()。如果你的运行环境支持标准输入，可以直接运行下面的版本。"
                ),

                code(
                    `import random


def play_game():

    answer = random.randint(1, 100)

    attempts = 0

    while True:

        guess = int(
            input("请输入数字：")
        )

        attempts += 1

        if guess == answer:

            print("猜对了！")
            print("尝试次数：", attempts)

            break

        if guess < answer:
            print("太小了")

        else:
            print("太大了")


play_game()`,

                    "交互版猜数字游戏"
                ),

                paragraph(
                    "接下来进一步升级：把游戏规则拆成多个函数。这样以后增加“重新开始”“最多次数”“成绩”等功能会更加容易。"
                ),

                code(
                    `def check_guess(guess, answer):

    if guess == answer:
        return "correct"

    if guess < answer:
        return "small"

    return "large"


def calculate_score(attempts):

    score = 100 - attempts * 10

    if score < 0:
        score = 0

    return score


answer = 37

guesses = [
    10,
    20,
    30,
    37
]

attempts = 0

for guess in guesses:

    attempts += 1

    result = check_guess(
        guess,
        answer
    )

    print(
        "第",
        attempts,
        "次：",
        guess
    )

    if result == "correct":

        score = calculate_score(
            attempts
        )

        print("猜对了！")
        print("得分：", score)

        break

    elif result == "small":

        print("太小了")

    else:

        print("太大了")`,

                    "加入成绩系统"
                ),

                concepts([
                    "一个完整程序可以由多个函数组成",
                    "函数之间可以通过参数传递数据",
                    "函数之间可以通过 return 返回结果",
                    "主程序负责组织流程",
                    "具体任务交给独立函数完成",
                    "拆分函数后，程序更容易修改和测试"
                ]),

                practice(
                    "练习 35：升级猜数字",
                    "增加最多尝试次数、重新开始以及成绩统计功能。",

                    `def check_guess(guess, answer):

    if guess == answer:
        return "correct"

    if guess < answer:
        return "small"

    return "large"


def calculate_score(attempts):

    score = 100 - attempts * 10

    if score < 0:
        score = 0

    return score


answer = 50

guesses = [20, 30, 40, 50]

attempts = 0

for guess in guesses:

    attempts += 1

    result = check_guess(
        guess,
        answer
    )

    if result == "correct":

        print("猜对了！")

        score = calculate_score(
            attempts
        )

        print("得分：", score)

        break

    print("继续尝试：", guess)`
                ),

                practice(
                    "练习 36：成绩分析器",
                    "使用多个函数完成一个成绩分析程序：计算平均分、最高分、最低分、及格人数，并输出成绩等级。",

                    `def calculate_average(scores):

    total = 0

    for score in scores:
        total += score

    return total / len(scores)


def find_max(scores):

    largest = scores[0]

    for score in scores:

        if score > largest:
            largest = score

    return largest


def find_min(scores):

    smallest = scores[0]

    for score in scores:

        if score < smallest:
            smallest = score

    return smallest


def count_passed(scores):

    count = 0

    for score in scores:

        if score >= 60:
            count += 1

    return count


scores = [
    95,
    88,
    76,
    64,
    58,
    91,
    72
]


print(
    "平均分：",
    calculate_average(scores)
)

print(
    "最高分：",
    find_max(scores)
)

print(
    "最低分：",
    find_min(scores)
)

print(
    "及格人数：",
    count_passed(scores)
)`
                ),

                callout(
                    "本章核心",
                    "函数不是为了让代码看起来高级，而是为了让程序变得可以理解、可以复用、可以修改。真正开始写稍微复杂一点的程序以后，函数会成为组织代码最重要的工具之一。"
                ),

                checklist([
                    "我知道如何使用 def 定义函数",
                    "我知道如何调用函数",
                    "我理解参数和实参的区别",
                    "我知道 return 的作用",
                    "我知道 print 和 return 的区别",
                    "我会使用默认参数",
                    "我会使用关键字参数",
                    "我理解局部变量和全局变量",
                    "我能把一个大任务拆成多个函数",
                    "我知道函数应该尽量保持职责清晰",
                    "我可以使用函数组织一个完整的小程序"
                ]),

                note(
                    "下一章预告",
                    "函数解决了程序的组织问题，但函数之间还需要处理大量数据。下一章将进入 Python 最重要的数据结构：列表、元组、字典和集合。"
                )

                ]
);

section.outcomes = [
    "能够把条件、循环和多个函数组合成一个完整的小程序",
    "能够将猜数字或成绩分析任务拆分为逻辑函数与主流程"
];

section.content.push(
    paragraph("完整程序通常可以分成三层：底层函数负责单一计算或判断；业务函数组合这些能力完成一个任务；main() 负责安排程序执行顺序。这样的结构让程序入口清楚，也方便逐个测试函数。"),

    code(`def calculate_average(scores):
    if not scores:
        return 0

    return sum(scores) / len(scores)


def count_passed(scores):
    return sum(1 for score in scores if score >= 60)


def main():
    scores = [95, 82, 76, 58, 91]
    average = calculate_average(scores)
    passed = count_passed(scores)

    print(f"平均分：{average:.1f}")
    print(f"及格人数：{passed}")


if __name__ == "__main__":
    main()`, "使用 main() 组织程序入口"),

    note("为什么使用 main()？", "把主流程放进 main()，可以让文件导入时不自动执行交互或输出逻辑。if __name__ == \"__main__\" 只在文件作为程序直接运行时调用 main()；后续学习模块时会经常见到这种写法。")
);

export const py_03_06 = section;
export default section;
