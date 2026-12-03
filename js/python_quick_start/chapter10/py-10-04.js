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


export const py_10_04 = lesson(
            "py-10-04",
            "方法：让对象拥有行为",
            "对象不仅保存数据，还应该负责与这些数据直接相关的行为。",
            [

                paragraph(
                    "如果一个对象只是一个装数据的容器，那么它并没有充分发挥面向对象的价值。真正重要的是：让对象负责与自身状态直接相关的行为。"
                ),

                code(
                    `class BankAccount:

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            return False

        self.balance -= amount
        return True

    def show_balance(self):
        print(self.balance)


account = BankAccount("Alice", 1000)

account.deposit(500)
account.withdraw(200)

account.show_balance()`,
                    "银行账户"
                ),

                paragraph(
                    "deposit() 和 withdraw() 都直接操作账户状态，因此把它们放在 BankAccount 中非常自然。"
                ),

                concepts([
                    "数据属于谁？",
                    "谁应该负责修改这些数据？",
                    "这个行为是否高度依赖对象自己的状态？",
                    "如果把行为放到外部函数，会不会产生大量参数传递？"
                ]),

                practice(
                    "练习 70：购物车",
                    "创建 ShoppingCart，实现添加商品、删除商品、计算总价和清空购物车。"
                ),

                practice(
                    "练习 71：播放器",
                    "创建 MusicPlayer，实现 play、pause、stop 和当前播放状态。"
                )
            ]
        );


py_10_04.outcomes = [
    "定义实例方法并通过 self 访问对象数据",
    "把属于对象的行为放入对应类中"
];


export default py_10_04;
