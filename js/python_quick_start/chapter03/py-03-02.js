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
            "py-03-02",
            "参数与返回值",
            "真正掌握函数的输入和输出。",
            [

                paragraph(
                    "如果一个函数只能完成完全固定的任务，那么它的复用能力仍然有限。真正有价值的函数通常可以接收数据，并把处理后的结果返回出去。参数解决输入问题，return 解决输出问题。"
                ),

                code(
                    `def add(a, b):
    return a + b


result = add(10, 20)

print(result)`,

                    "参数与返回值"
                ),

                paragraph(
                    "这里的 a 和 b 是参数。调用 add(10, 20) 时，10 和 20 会分别传给 a 和 b。return 把计算结果交给调用者。"
                ),

                code(
                    `def square(number):
    return number * number


result1 = square(5)
result2 = square(10)

print(result1)
print(result2)`,

                    "函数返回计算结果"
                ),

                code(
                    `def calculate_area(width, height):
    return width * height


area = calculate_area(12, 8)

print("面积：", area)`,

                    "用函数表达一个任务"
                ),

                concepts([
                    "参数是函数接收的数据",
                    "调用函数时传入的具体值叫实参",
                    "return 把结果交给调用者",
                    "return 会结束当前函数的执行",
                    "函数可以没有参数",
                    "函数也可以没有返回值",
                    "返回值可以继续参与后面的计算"
                ]),

                code(
                    `def multiply(a, b):
    result = a * b
    return result


value = multiply(6, 7)

print(value)
print(value + 10)
print(value * 2)`,

                    "返回值可以继续使用"
                ),

                code(
                    `def check_age(age):
    if age >= 18:
        return "成年人"

    return "未成年人"


print(check_age(20))
print(check_age(15))`,

                    "条件中的 return"
                ),

                paragraph(
                    "return 不一定只能放在函数最后。只要函数已经得到需要的结果，就可以提前返回。"
                ),

                code(
                    `def get_level(score):
    if score >= 90:
        return "优秀"

    if score >= 80:
        return "良好"

    if score >= 60:
        return "及格"

    return "不及格"


print(get_level(95))
print(get_level(82))
print(get_level(68))
print(get_level(40))`,

                    "多个返回路径"
                ),

                code(
                    `def divide(a, b):
    if b == 0:
        return None

    return a / b


print(divide(10, 2))
print(divide(10, 0))`,

                    "特殊情况也可以通过返回值表达"
                ),

                note(
                    "return 与 print 不一样",
                    "print() 是把内容显示到屏幕上，而 return 是把结果交给调用者。真正需要被其他代码继续使用的计算结果，通常应该使用 return。"
                ),

                code(
                    `def add(a, b):
    print(a + b)


result = add(10, 20)

print("result =", result)`,

                    "为什么不能把 print 当成 return"
                ),

                paragraph(
                    "上面的程序会打印 30，但 result 实际上是 None。因为 add() 没有使用 return。"
                ),

                code(
                    `def add(a, b):
    return a + b


result = add(10, 20)

print("result =", result)`,

                    "正确返回结果"
                ),

                practice(
                    "练习 27：计算平均值",
                    "写一个 average(a, b, c) 函数，返回三个数字的平均值。",

                    `def average(a, b, c):
    return (a + b + c) / 3


result = average(80, 90, 100)

print(result)`
                ),

                practice(
                    "练习 28：最大值",
                    "自己实现一个函数，返回三个数字中的最大值。先不要直接使用 max()，尝试使用 if。",

                    `def maximum(a, b, c):
    largest = a

    if b > largest:
        largest = b

    if c > largest:
        largest = c

    return largest


print(maximum(10, 30, 20))`
                ),

                practice(
                    "练习 29：判断质数",
                    "写 is_prime(number)，判断一个数字是否为质数。可以使用 for 循环和 return。",

                    `def is_prime(number):

    if number < 2:
        return False

    for i in range(2, number):
        if number % i == 0:
            return False

    return True


print(is_prime(7))
print(is_prime(12))
print(is_prime(97))`
                ),

                thinking(
                    "思考",
                    "如果一个函数计算出了结果，但调用者还需要继续使用这个结果，那么应该使用 print 还是 return？为什么？"
                )

                ]
);

section.outcomes = [
    "能够编写接收多个参数并使用 return 返回结果的函数",
    "能够区分 print 输出与 return 返回，并处理条件分支中的返回值"
];

section.content.push(
    paragraph("参数是函数运行所需的数据入口。参数名只在函数内部使用；调用时提供的具体值称为实参。位置传递按顺序对应，初学阶段要特别留意参数数量和顺序。"),

    code(`def calculate_total(price, quantity):
    subtotal = price * quantity
    return subtotal


amount = calculate_total(39.9, 3)
print(f"应付金额：{amount:.2f}")`, "参数参与计算并返回结果"),

    note("return 的执行效果", "函数执行到 return 时会立即结束当前函数，并把表达式的结果交还给调用者。return 后面的语句不会继续执行；没有显式 return 的函数默认返回 None。")
);

export const py_03_02 = section;
export default section;
