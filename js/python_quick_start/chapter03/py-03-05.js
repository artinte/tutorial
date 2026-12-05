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
            "py-03-05",
            "函数设计",
            "从“会写函数”进一步进入“写好函数”。",
            [

                paragraph(
                    "会定义函数只是开始。真正进入实际开发后，更重要的问题是：一个函数到底应该负责什么？参数应该是什么？返回值应该是什么？函数应该多大？"
                ),

                concepts([
                    "一个函数尽量只负责一个明确任务",
                    "参数应该表达函数需要什么",
                    "返回值应该表达函数产生什么",
                    "避免一个函数承担过多职责",
                    "给函数起有意义的名字",
                    "尽量避免隐藏的副作用",
                    "让函数容易测试和重复使用"
                ]),

                code(
                    `def calculate_total(price, quantity, discount=0):

    subtotal = price * quantity
    total = subtotal * (1 - discount)

    return total


print(calculate_total(100, 3))
print(calculate_total(100, 3, 0.2))`,

                    "拆分逻辑"
                ),

                paragraph(
                    "这个函数只负责计算订单金额。它不负责打印页面、不负责保存文件、不负责发送网络请求。职责越明确，函数越容易复用。"
                ),

                code(
                    `def calculate_subtotal(price, quantity):
    return price * quantity


def calculate_discount(subtotal, discount):
    return subtotal * (1 - discount)


subtotal = calculate_subtotal(100, 3)
total = calculate_discount(subtotal, 0.2)

print("小计：", subtotal)
print("最终价格：", total)`,

                    "把复杂任务拆成多个函数"
                ),

                paragraph(
                    "一个大任务通常可以继续拆成几个更小的任务。这样做并不是为了让代码看起来更复杂，而是让每个部分都有明确职责。"
                ),

                code(
                    `def calculate_average(scores):
    if not scores:
        raise ValueError("成绩列表不能为空")

    total = 0

    for score in scores:
        total += score

    return total / len(scores)


scores = [80, 90, 75, 95]

average = calculate_average(scores)

print("平均分：", average)`,

                    "函数接收数据并处理数据"
                ),

                code(
                    `def is_passed(score):

    if score >= 60:
        return True

    return False


scores = [45, 60, 72, 88]

for score in scores:

    if is_passed(score):
        print(score, "及格")
    else:
        print(score, "不及格")`,

                    "函数与循环组合"
                ),

                paragraph(
                    "注意这里已经出现了一个非常重要的编程思想：函数本身不一定完成整个程序，它可以成为更大程序中的一个零件。"
                ),

                code(
                    `def get_grade(score):

    if score >= 90:
        return "A"

    if score >= 80:
        return "B"

    if score >= 70:
        return "C"

    if score >= 60:
        return "D"

    return "F"


scores = [95, 82, 76, 63, 48]

for score in scores:

    grade = get_grade(score)

    print(score, "=>", grade)`,

                    "让主程序更容易阅读"
                ),

                paragraph(
                    "如果把所有判断都写在循环里面，主程序会越来越长。把“成绩转换为等级”单独变成 get_grade() 后，主程序几乎可以直接读成自然语言。"
                ),

                code(
                    `def format_price(price):

    return f"¥{price:,.2f}"


prices = [99, 1280, 35678.5]

for price in prices:
    print(format_price(price))`,

                    "函数也可以负责格式化"
                ),

                note(
                    "好函数的一个重要标准",
                    "看到函数名时，应该大致能够猜到它做什么。如果必须打开函数内部几十行代码才能知道它的作用，那么函数名或者函数职责通常需要重新考虑。"
                ),

                paragraph(
                    "函数名称通常使用小写字母和下划线，例如 calculate_total、get_grade、format_price。这是 Python 社区非常常见的命名风格。"
                ),

                code(
                    `def calculate_total(price, quantity):
    return price * quantity


def get_grade(score):
    if score >= 60:
        return "及格"

    return "不及格"


def format_price(price):
    return f"¥{price:.2f}"


price = calculate_total(99, 3)
grade = get_grade(82)

print(format_price(price))
print(grade)`,

                    "多个函数协作"
                ),

                practice(
                    "练习 32：重构",
                    "把一个 30 行左右的计算程序拆成多个小函数。建议至少拆成：输入数据处理、计算、结果格式化三个部分。",

                    `def calculate_total(price, quantity):
    return price * quantity


def format_price(price):
    return f"¥{price:.2f}"


total = calculate_total(99, 3)

print(format_price(total))`
                ),

                practice(
                    "练习 33：成绩分析",
                    "编写 get_grade(score)、is_passed(score)、calculate_average(scores) 三个函数，然后分析一组成绩。",

                    `def get_grade(score):

    if score >= 90:
        return "A"

    if score >= 80:
        return "B"

    if score >= 70:
        return "C"

    if score >= 60:
        return "D"

    return "F"


def is_passed(score):
    return score >= 60


def calculate_average(scores):
    if not scores:
        raise ValueError("成绩列表不能为空")

    total = 0

    for score in scores:
        total += score

    return total / len(scores)


scores = [95, 82, 76, 63, 48]

print("平均分：", calculate_average(scores))

for score in scores:

    print(
        score,
        get_grade(score),
        is_passed(score)
    )`
                ),

                practice(
                    "练习 34：购物车计算",
                    "设计一个函数计算商品小计，再设计一个函数计算折扣后的最终价格。",

                    `def calculate_subtotal(price, quantity):
    return price * quantity


def apply_discount(subtotal, discount):
    return subtotal * (1 - discount)


subtotal = calculate_subtotal(120, 4)

total = apply_discount(
    subtotal,
    0.15
)

print("小计：", subtotal)
print("最终价格：", total)`
                ),

                thinking(
                    "思考",
                    "下面两个函数哪个更容易复用？为什么？",

                    "一个函数同时负责读取数据、计算、打印、保存文件。\n\n另一个函数只负责计算，并通过 return 返回结果。"
                )

                ]
);

section.outcomes = [
    "能够把复杂任务拆分为职责单一的函数",
    "能够为函数设计清晰的名称、参数和返回值，并组合多个函数完成计算"
];

section.content.push(
    paragraph("设计函数时可以先用一句话描述它的职责，再确定输入和输出。若一句话里出现多个彼此独立的动作，例如读取、校验、计算、保存和展示，通常意味着可以进一步拆分。"),

    code(`def calculate_subtotal(price, quantity):
    return price * quantity


def apply_discount(subtotal, discount_rate):
    return subtotal * (1 - discount_rate)


def format_currency(amount):
    return f"¥{amount:.2f}"


subtotal = calculate_subtotal(89, 2)
total = apply_discount(subtotal, 0.1)
print(format_currency(total))`, "单一职责函数协作"),

    checklist(["函数名能说明动作或结果","参数只包含完成任务所需的数据","返回值明确且便于继续使用","函数不承担无关的输入、展示或存储工作","边界情况有清晰处理方式"])
);

export const py_03_05 = section;
export default section;
