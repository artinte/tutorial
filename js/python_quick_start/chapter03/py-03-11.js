/* 第三章独立小节：内容块统一使用共享构造器。 */

import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-03-11",
    "匿名函数与高阶函数",
    "理解函数也可以作为数据传递，并使用 lambda 编写简单的匿名函数。",
    [
        paragraph("前面我们已经学会定义函数、传入参数和返回结果。Python 中，函数本身也是一种对象：可以把函数赋值给变量、作为参数传给另一个函数，也可以由一个函数返回另一个函数。能够接收函数作为参数，或返回函数的函数，通常称为高阶函数。"),
        heading("函数可以像普通数据一样传递"),
        code(`def say_hello(name):
    return f"你好，{name}"


greeting = say_hello

print(greeting("小林"))
print(say_hello("小周"))`, "把函数赋值给另一个变量"),
        paragraph("这里 greeting = say_hello 没有调用函数，因为 say_hello 后面没有括号。它只是让 greeting 也指向同一个函数。调用 greeting(“小林”) 时，才真正执行函数。注意区分函数对象 say_hello 和函数调用 say_hello(...)。"),
        heading("把函数作为参数传入"),
        code(`def apply_operation(number, operation):
    return operation(number)


def double(value):
    return value * 2


def add_ten(value):
    return value + 10


print(apply_operation(5, double))
print(apply_operation(5, add_ten))`, "把不同的处理逻辑传给同一个函数"),
        paragraph("apply_operation 不需要知道具体要执行哪一种计算。调用者把 double 或 add_ten 传进来，apply_operation 负责提供数据并调用它。这种设计可以把“流程”和“具体处理规则”分开。"),
        heading("使用 lambda 创建简单匿名函数"),
        code(`square = lambda number: number * number

print(square(5))
print(square(8))`, "lambda 表达式"),
        paragraph("lambda 用来创建一个简短的匿名函数。冒号左侧是参数，右侧是一个表达式，表达式的计算结果会自动作为返回值。lambda 只能写一个表达式，不能像 def 一样包含多条语句。"),
        code(`students = [
    {"name": "小林", "score": 86},
    {"name": "小周", "score": 95},
    {"name": "小陈", "score": 78}
]

ordered = sorted(
    students,
    key=lambda student: student["score"],
    reverse=True
)

for student in ordered:
    print(student["name"], student["score"])`, "用 lambda 指定排序规则"),
        paragraph("sorted() 可以接收 key 函数，用来决定比较每个元素时依据什么值。这里 lambda 从每个学生字典中取出 score，reverse=True 表示按从高到低排列。key 参数不仅可以接收 lambda，也可以接收普通函数。"),
        heading("优先使用有名称的函数表达复杂逻辑"),
        code(`def get_score(student):
    return student["score"]


students = [
    {"name": "小林", "score": 86},
    {"name": "小周", "score": 95},
    {"name": "小陈", "score": 78}
]

ordered = sorted(students, key=get_score)

for student in ordered:
    print(student["name"], student["score"])`, "用普通函数替代较复杂的 lambda"),
        note("lambda 不一定比 def 更好", "lambda 适合简单、短小、只在当前位置使用一次的表达式。如果逻辑需要多行、需要解释，或者会在多个地方复用，应该使用 def 定义有名称的函数。"),
        concepts([
            "函数是对象，可以赋值给变量并通过变量调用",
            "函数名不带括号表示函数对象，带括号才是调用",
            "函数可以作为参数传给另一个函数",
            "接收函数作为参数或返回函数的函数称为高阶函数",
            "lambda 用于创建只包含一个表达式的匿名函数",
            "sorted() 的 key 参数可以接收普通函数或 lambda"
        ]),
        callout("理解高阶函数的关键", "不必急着记忆复杂术语。先理解：一个函数可以把另一个函数当作参数，这样调用者就能把处理规则交给它，代码会更灵活。"),
        practice("练习 45：自定义处理规则", "编写 apply_twice(value, operation)，让 operation 对 value 连续执行两次。分别传入 double 函数和 lambda 表达式进行测试。", `def apply_twice(value, operation):
    return operation(operation(value))


def double(number):
    return number * 2


print(apply_twice(3, double))
print(apply_twice(3, lambda number: number + 5))`),
        practice("练习 46：按不同字段排序", "给定一组商品字典，分别按价格从低到高、按名称字母顺序排序。尝试使用 lambda 作为 sorted() 的 key。", `products = [
    {"name": "Keyboard", "price": 299},
    {"name": "Mouse", "price": 99},
    {"name": "Monitor", "price": 899}
]

by_price = sorted(products, key=lambda item: item["price"])
by_name = sorted(products, key=lambda item: item["name"])

print(by_price)
print(by_name)`),
        thinking("思考", "如果 lambda 中的表达式越来越长，或者需要写条件分支和多条语句，你会继续使用 lambda，还是改成 def？为什么？")
    ]
);

section.outcomes = [
    "能够区分函数对象与函数调用，并把函数赋值或传递给其他函数",
    "能够理解高阶函数的基本用途，并编写接收函数参数的函数",
    "能够使用 lambda 配合 sorted 的 key 参数完成简单排序"
];

export const py_03_11 = section;
export default section;
