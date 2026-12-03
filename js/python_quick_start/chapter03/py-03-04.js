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
            "py-03-04",
            "作用域",
            "理解局部变量、全局变量以及函数内部的数据。",
            [

                paragraph(
                    "函数带来了一个非常重要的概念：作用域。简单来说，变量并不是在程序的任何地方都可以随意访问。变量在哪里创建，会影响它在哪里可以被使用。"
                ),

                code(
                    `x = 100


def test():

    x = 20

    print("函数内部：", x)


test()

print("函数外部：", x)`,

                    "局部变量"
                ),

                paragraph(
                    "函数内部创建的 x 是局部变量。它不会自动覆盖函数外部的 x。函数内部和函数外部可以存在同名变量，但它们并不是同一个变量。"
                ),

                code(
                    `name = "Alice"


def show():

    name = "Bob"

    print("函数内部：", name)


show()

print("函数外部：", name)`,

                    "同名变量"
                ),

                concepts([
                    "函数内部创建的变量通常属于局部作用域",
                    "函数外部创建的变量可以成为全局变量",
                    "局部变量通常只在函数内部使用",
                    "函数调用结束后，局部变量的生命周期也随之结束",
                    "尽量减少对全局变量的依赖"
                ]),

                code(
                    `def calculate():

    price = 100
    quantity = 3

    return price * quantity


result = calculate()

print(result)

# print(price)
# 上面这一行如果取消注释，
# 会因为 price 是函数内部变量而无法直接访问。`,

                    "局部变量的边界"
                ),

                paragraph(
                    "在函数内部使用参数和局部变量，通常比大量依赖全局变量更容易维护。函数应该尽量通过参数接收数据，通过返回值交出结果。"
                ),

                code(
                    `total = 100


def add_tax(price):

    tax = price * 0.13

    return price + tax


result = add_tax(total)

print(result)`,

                    "参数与局部变量配合"
                ),

                paragraph(
                    "如果确实需要修改全局变量，可以使用 global，但初学阶段不应该依赖它来组织程序。很多时候，把数据通过参数传入，再通过 return 返回，会让程序结构更加清晰。"
                ),

                code(
                    `count = 0


def increase():

    global count

    count += 1


increase()
increase()
increase()

print(count)`,

                    "global 示例"
                ),

                note(
                    "为什么不推荐滥用 global？",
                    "如果很多函数都直接修改同一个全局变量，那么程序中的数据流会变得难以追踪。一个函数可能悄悄改变另一个函数依赖的数据，调试会越来越困难。"
                ),

                code(
                    `def increase(count):
    count += 1
    return count


count = 0

count = increase(count)
count = increase(count)
count = increase(count)

print(count)`,

                    "更容易维护的写法"
                ),

                paragraph(
                    "这里没有修改全局变量，而是把 count 作为输入传入，再把新的 count 返回出来。虽然代码看起来多了一点，但数据如何流动非常清楚。"
                ),

                thinking(
                    "思考",
                    "如果一个函数需要使用某个外部变量，你更倾向于把它作为参数传进去，还是直接让函数读取全局变量？为什么？"
                ),

                practice(
                    "练习 31：作用域实验",
                    "创建一个全局变量和一个函数内部的同名局部变量，观察它们的区别。然后尝试把局部变量改成参数。",

                    `message = "外部消息"


def show_message():
    message = "内部消息"
    print(message)


show_message()

print(message)`
                )

                ]
);

section.outcomes = [
    "能够判断局部变量和全局变量的可见范围",
    "能够通过参数和返回值传递状态，避免不必要的 global"
];

section.content.push(
    paragraph("函数内部赋值的变量通常会被视为局部变量；如果要在函数中读取外部变量可以直接读取，但要重新绑定全局变量时需要声明 global。"),

    code(`rate = 0.13


def add_tax(price):
    tax = price * rate
    return price + tax


print(add_tax(100))`, "读取全局常量"),

    note("推荐的数据传递方式", "优先把函数依赖的数据写成参数，把计算结果通过 return 返回。这样函数不依赖隐藏的外部状态，更容易单独测试，也更容易在其他程序中复用。")
);

export const py_03_04 = section;
export default section;
