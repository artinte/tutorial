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
            "py-03-03",
            "默认参数与关键字参数",
            "让函数更加灵活，同时保持调用代码清晰。",
            [

                paragraph(
                    "函数参数不一定都必须由调用者提供。我们可以给参数设置默认值。如果调用者没有传入这个参数，Python 就使用默认值。"
                ),

                code(
                    `def greet(name, language="中文"):

    if language == "中文":
        return f"你好，{name}"

    return f"Hello, {name}"


print(greet("Alice"))
print(greet("Alice", language="English"))`,

                    "默认参数与关键字参数"
                ),

                paragraph(
                    "第一次调用没有提供 language，因此使用默认值“中文”。第二次调用明确写出 language=\"English\"，因此使用调用者提供的值。"
                ),

                code(
                    `def create_message(name, prefix="你好"):

    return f"{prefix}，{name}"


print(create_message("Alice"))
print(create_message("Bob", "欢迎"))
print(create_message("Charlie", prefix="Hello"))`,

                    "位置参数与关键字参数"
                ),

                concepts([
                    "位置参数按照参数出现顺序传值",
                    "关键字参数明确指定参数名",
                    "默认参数可以减少重复传值",
                    "关键字参数可以提高调用代码的可读性",
                    "默认参数应该放在必填参数之后"
                ]),

                code(
                    `def introduce(name, age, city="北京"):
    print("姓名：", name)
    print("年龄：", age)
    print("城市：", city)


introduce("Alice", 20)
introduce("Bob", 25, "上海")
introduce("Charlie", 30, city="深圳")`,

                    "混合使用参数"
                ),

                paragraph(
                    "函数调用时，位置参数通常放在前面，关键字参数可以让调用者明确表达每个值对应什么。"
                ),

                code(
                    `def calculate_price(price, quantity=1, discount=0):

    subtotal = price * quantity
    total = subtotal * (1 - discount)

    return total


print(calculate_price(100))
print(calculate_price(100, 3))
print(calculate_price(100, 3, 0.1))
print(calculate_price(
    price=100,
    quantity=3,
    discount=0.1
))`,

                    "订单计算"
                ),

                practice(
                    "练习 30：订单函数",
                    "编写 create_order(product, quantity=1, discount=0) 函数，返回订单的最终价格。",

                    `def create_order(product, quantity=1, discount=0):

    price = 100

    subtotal = price * quantity
    total = subtotal * (1 - discount)

    return {
        "product": product,
        "quantity": quantity,
        "total": total
    }


order = create_order(
    "Python 教程",
    quantity=3,
    discount=0.2
)

print(order)`
                ),

                code(
                    `def connect_database(
    host="localhost",
    port=3306,
    username="root"
):

    print("服务器：", host)
    print("端口：", port)
    print("用户：", username)


connect_database()

connect_database(
    host="127.0.0.1",
    port=5432
)`,

                    "默认参数的实际应用"
                ),

                note(
                    "默认参数的设计思想",
                    "默认值应该代表一个合理、常用的默认行为。这样调用者只需要修改真正需要修改的部分，而不必每次重复传入所有参数。"
                ),

                paragraph(
                    "参数越多，函数调用越容易变得难以阅读。因此在实际项目中，关键字参数不仅方便，而且能够帮助代码表达意图。"
                ),

                thinking(
                    "思考",
                    "下面两种调用方式，哪一种更容易理解？为什么？",

                    "calculate_price(100, 5, 0.2)\ncalculate_price(price=100, quantity=5, discount=0.2)"
                )

                ]
);

section.outcomes = [
    "能够为函数设置合理的默认参数",
    "能够使用位置参数和关键字参数调用函数，并编写简单的订单计算函数"
];

section.content.push(
    paragraph("默认参数在函数定义时设置，调用者可以省略它。默认参数应放在必需参数之后；调用时如果需要跳过前面的可选参数，使用关键字参数通常更清楚。"),

    code(`def create_profile(name, city="北京", member=False):
    return {
        "name": name,
        "city": city,
        "member": member
    }


print(create_profile("小林"))
print(create_profile("小周", member=True))
print(create_profile("小陈", city="杭州"))`, "跳过可选参数并明确指定关键字"),

    callout("默认参数注意事项", "不要把可变列表或字典直接作为默认值，例如 items=[]。默认值对象会在函数定义时创建，并可能被多次调用共享。")
);

export const py_03_03 = section;
export default section;
