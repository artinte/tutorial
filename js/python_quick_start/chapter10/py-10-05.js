import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";


export const py_10_05 = lesson(
            "py-10-05",
            "封装：对象应该负责什么？",
            "真正理解面向对象设计中的职责。",
            [

                paragraph(
                    "封装并不只是“把属性写进 class”。更重要的是：一个对象应该对自己的内部状态负责，并通过清晰的行为与外部协作。"
                ),

                code(
                    `class BankAccount:

    def __init__(self, balance=0):
        self.balance = balance

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("金额必须大于 0")

        if amount > self.balance:
            raise ValueError("余额不足")

        self.balance -= amount`,
                    "让对象保护自己的状态"
                ),

                paragraph(
                    "如果所有代码都可以随意修改对象内部状态，那么对象的规则很容易被破坏。"
                ),

                code(
                    `account = BankAccount(1000)

account.withdraw(200)

print(account.balance)`,
                    "通过对象行为修改状态"
                ),

                callout(
                    "一个重要的设计问题",
                    "不要只问“这个变量放在哪里？”，更应该问：“谁应该负责维护这个变量始终处于正确状态？”"
                ),

                thinking(
                    "思考",
                    "订单的 total_price 如果可以被任何地方随意修改，会发生什么？是否应该让 Order 自己负责计算总价？"
                )
            ]
        );


py_10_05.outcomes = [
    "说明封装如何保护对象状态并明确职责边界",
    "判断一个类是否承担了过多不相关的工作"
];


export default py_10_05;
