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
    "py-03-07",
    "可变参数：*args 与 **kwargs",
    "当函数接收的参数数量不固定时，使用可变参数编写更灵活的函数。",
    [
        paragraph("前面学习的函数通常有固定数量的参数，例如 add(a, b) 必须接收两个值。但有时调用者传入的数据数量并不固定，比如计算任意多个数字的总和，或者为不同配置项创建对象。Python 提供了 *args 和 **kwargs 来处理这种情况。"),
        heading("使用 *args 接收多个位置参数"),
        code(`def add_all(*args):
    total = 0

    for number in args:
        total += number

    return total


print(add_all(1, 2))
print(add_all(1, 2, 3, 4))
print(add_all(10, 20, 30, 40, 50))`, "用 *args 接收任意数量的位置参数"),
        paragraph("*args 中的星号表示把多余的位置参数收集起来。函数内部的 args 是一个元组，因此可以遍历、读取长度，但不能像列表一样直接修改元素。args 只是惯用名称，也可以换成其他名字；真正起作用的是星号。"),
        code(`def show_scores(name, *scores):
    print("学生：", name)
    print("成绩：", scores)

    if scores:
        print("平均分：", sum(scores) / len(scores))


show_scores("小林", 88, 92, 79)
show_scores("小周", 95, 86)`, "固定参数与 *args 一起使用"),
        heading("使用 **kwargs 接收多个关键字参数"),
        code(`def create_user(**kwargs):
    for key, value in kwargs.items():
        print(key, "=", value)


create_user(
    name="Alice",
    age=20,
    city="上海"
)`, "用 **kwargs 接收任意数量的关键字参数"),
        paragraph("**kwargs 会把额外的关键字参数收集成一个字典。函数内部可以使用 items() 遍历键和值，也可以通过键访问某个配置。kwargs 同样只是约定俗成的名称。"),
        code(`def build_profile(name, **details):
    profile = {"name": name}

    profile.update(details)

    return profile


user = build_profile(
    "小陈",
    city="杭州",
    member=True,
    level=3
)

print(user)`, "把关键字参数整理为字典"),
        concepts([
            "*args 收集额外的位置参数，函数内部得到元组",
            "**kwargs 收集额外的关键字参数，函数内部得到字典",
            "args 和 kwargs 是常用名称，不是 Python 关键字",
            "固定参数可以与可变参数一起使用",
            "可变参数适合参数数量确实不确定的场景"
        ]),
        note("调用时的星号也有作用", "在函数调用中，*list 可以把列表展开为多个位置参数，**dict 可以把字典展开为关键字参数。定义函数时的星号负责收集，调用函数时的星号负责展开。"),
        code(`def introduce(name, age, city):
    print(name, age, city)


values = ["小林", 21, "北京"]
options = {
    "name": "小周",
    "age": 22,
    "city": "深圳"
}

introduce(*values)
introduce(**options)`, "在调用时展开列表和字典"),
        callout("不要为了灵活而滥用", "如果函数始终只需要两个或三个明确参数，直接写出参数名通常更容易理解。只有当参数数量确实不固定，或需要接收可扩展配置时，再考虑 *args 和 **kwargs。"),
        practice("练习 37：任意数量求和", "编写 sum_numbers(*args)，接收任意数量的数字并返回总和。分别测试传入 0 个、2 个和多个数字的情况。", `def sum_numbers(*args):
    total = 0

    for number in args:
        total += number

    return total


print(sum_numbers())
print(sum_numbers(10, 20))
print(sum_numbers(1, 2, 3, 4, 5))`),
        practice("练习 38：用户资料", "编写 create_profile(name, **kwargs)，把姓名和额外资料合并成字典并返回。", `def create_profile(name, **kwargs):
    profile = {"name": name}
    profile.update(kwargs)
    return profile


print(create_profile(
    "Alice",
    age=20,
    city="上海",
    member=True
))`),
        thinking("思考", "如果函数只需要固定的三个参数，使用 **kwargs 会让接口更清楚，还是更难理解？请结合调用代码说明理由。")
    ]
);
section.outcomes = [
    "能够使用 *args 接收并遍历任意数量的位置参数",
    "能够使用 **kwargs 接收关键字参数并将其作为字典处理",
    "能够在函数调用时使用 * 和 ** 展开列表与字典"
];

export const py_03_07 = section;
export default section;
