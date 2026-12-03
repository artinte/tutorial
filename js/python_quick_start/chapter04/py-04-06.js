/* 第四章独立小节：统一使用共享内容构造器。 */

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

const section = lesson(
            "py-04-06",

            "嵌套数据结构：真实程序的数据长什么样",

            "学习 List、Dictionary、Tuple、Set 的组合使用，为真实项目中的 JSON、API 和数据处理打基础。",

            [

                paragraph(
                    "到目前为止，我们分别学习了 List、Tuple、Dictionary 和 Set。但真实项目中的数据通常不会只使用一种数据结构。"
                ),

                paragraph(
                    "例如一个电商系统可能有很多订单，每个订单又有订单号、用户信息、商品列表、金额等数据。这时就需要把多个数据结构组合起来。"
                ),

                diagram(
                    "嵌套数据结构",
                    `
<div class="ds-diagram nested-diagram">

    <div class="nested-root">
        orders
    </div>

    <div class="nested-line"></div>

    <div class="nested-list">
        <div class="nested-item">
            <strong>Order 1</strong>

            <div class="nested-fields">
                <span>id → 1001</span>
                <span>user → Alice</span>
                <span>total → 299</span>
            </div>
        </div>

        <div class="nested-item">
            <strong>Order 2</strong>

            <div class="nested-fields">
                <span>id → 1002</span>
                <span>user → Bob</span>
                <span>total → 599</span>
            </div>
        </div>
    </div>

</div>
                    `,
                    "真实项目中经常出现“List 里面放 Dictionary，Dictionary 里面又放 List”的结构。"
                ),

                paragraph(
                    "最常见的一种形式就是：List 中保存多个 Dictionary。"
                ),

                code(
`students = [
    {
        "name": "Alice",
        "age": 18,
        "score": 92
    },
    {
        "name": "Bob",
        "age": 17,
        "score": 86
    },
    {
        "name": "Charlie",
        "age": 18,
        "score": 95
    }
]

print(students[0]["name"])
print(students[1]["score"])`,
                    "List + Dictionary"
                ),

                paragraph(
                    "可以通过多层索引访问深层数据。"
                ),

                code(
`students = [
    {
        "name": "Alice",
        "scores": [90, 95, 88]
    },
    {
        "name": "Bob",
        "scores": [80, 86, 91]
    }
]

print(students[0]["scores"][1])
print(students[1]["scores"][2])`,
                    "List + Dictionary + List"
                ),

                paragraph(
                    "这已经非常接近真实的数据处理工作了。很多 API 返回的数据、JSON 文件和数据库查询结果，本质上都可以理解成类似的嵌套结构。"
                ),

                paragraph(
                    "例如我们可以计算每个学生的平均成绩。"
                ),

                code(
`students = [
    {
        "name": "Alice",
        "scores": [90, 95, 88]
    },
    {
        "name": "Bob",
        "scores": [80, 86, 91]
    },
    {
        "name": "Charlie",
        "scores": [95, 92, 97]
    }
]

for student in students:

    scores = student["scores"]

    average = sum(scores) / len(scores)

    print(
        student["name"],
        "平均分：",
        round(average, 2)
    )`,
                    "处理嵌套数据"
                ),

                paragraph(
                    "还可以继续增加筛选逻辑，例如只找平均分超过 90 的学生。"
                ),

                code(
`students = [
    {
        "name": "Alice",
        "scores": [90, 95, 88]
    },
    {
        "name": "Bob",
        "scores": [80, 86, 91]
    },
    {
        "name": "Charlie",
        "scores": [95, 92, 97]
    }
]

for student in students:

    scores = student["scores"]

    average = sum(scores) / len(scores)

    if average >= 90:
        print(
            student["name"],
            "平均分：",
            round(average, 2)
        )`,
                    "筛选嵌套数据"
                ),

                paragraph(
                    "再来看一个更接近实际业务的商品数据。"
                ),

                code(
`products = [
    {
        "name": "Keyboard",
        "price": 299,
        "tags": {"office", "wireless"}
    },
    {
        "name": "Mouse",
        "price": 99,
        "tags": {"office", "wireless"}
    },
    {
        "name": "Monitor",
        "price": 1299,
        "tags": {"office", "4k"}
    }
]

for product in products:

    print(
        product["name"],
        product["price"],
        product["tags"]
    )`,
                    "List + Dictionary + Set"
                ),

                paragraph(
                    "注意：这里已经同时出现了 List、Dictionary 和 Set。Python 数据结构真正强大的地方，并不是分别掌握四种容器，而是能够根据数据特点把它们组合起来。"
                ),

                paragraph(
                    "下面再看一个订单系统的例子。"
                ),

                code(
`orders = [
    {
        "id": 1001,
        "user": "Alice",
        "items": [
            {"name": "Keyboard", "price": 299},
            {"name": "Mouse", "price": 99}
        ]
    },
    {
        "id": 1002,
        "user": "Bob",
        "items": [
            {"name": "Monitor", "price": 1299}
        ]
    }
]

for order in orders:

    total = 0

    for item in order["items"]:
        total += item["price"]

    print(
        "订单：",
        order["id"],
        "用户：",
        order["user"],
        "总价：",
        total
    )`,
                    "订单数据"
                ),

                paragraph(
                    "这个例子非常值得认真理解。最外层是 List，因为我们有多个订单；每个订单是 Dictionary，因为订单包含多个字段；items 又是一个 List，因为一个订单可能包含多个商品；每个商品又是 Dictionary。"
                ),

                diagram(
                    "订单数据结构",
                    `
<div class="ds-diagram tree-diagram">

    <div class="tree-root">
        orders
        <small>List</small>
    </div>

    <div class="tree-branch"></div>

    <div class="tree-node">
        <strong>order</strong>
        <small>Dictionary</small>

        <div class="tree-children">

            <span>
                id
                <b>1001</b>
            </span>

            <span>
                user
                <b>Alice</b>
            </span>

            <span>
                items
                <b>List</b>
            </span>

        </div>
    </div>

    <div class="tree-branch"></div>

    <div class="tree-node small-node">
        <strong>item</strong>
        <small>Dictionary</small>

        <div class="tree-children">

            <span>
                name
                <b>Keyboard</b>
            </span>

            <span>
                price
                <b>299</b>
            </span>

        </div>
    </div>

</div>
                    `,
                    "理解嵌套结构的关键，是从最外层开始，一层一层看清楚每一层是什么数据结构。"
                ),

                paragraph(
                    "当你第一次看到复杂 JSON 数据时，不要试图一次看懂所有内容。先问三个问题：最外层是什么？当前这一层是什么？我想拿到的数据藏在哪一层？"
                ),

                callout(
                    "一个非常重要的思维方式",
                    "处理复杂数据时，不要死记索引。先判断每一层的数据结构，再决定使用索引、key、循环还是集合运算。"
                ),

                practice(
                    "练习 10：学生成绩系统",
                    "遍历下面的学生数据，计算每个学生的平均分，并输出平均分最高的学生。",
`students = [
    {
        "name": "Alice",
        "scores": [90, 92, 88]
    },
    {
        "name": "Bob",
        "scores": [82, 85, 91]
    },
    {
        "name": "Charlie",
        "scores": [95, 97, 94]
    }
]

# 在这里完成代码
`
                ),

                practice(
                    "练习 11：商品统计",
                    "计算所有商品的总价格，并找出价格最高的商品。",
`products = [
    {"name": "Keyboard", "price": 299},
    {"name": "Mouse", "price": 99},
    {"name": "Monitor", "price": 1299},
    {"name": "Headphones", "price": 499}
]

# 在这里完成代码
`
                ),

                practice(
                    "练习 12：订单统计",
                    "统计所有订单的总销售额。",
`orders = [
    {
        "id": 1001,
        "items": [
            {"name": "Keyboard", "price": 299},
            {"name": "Mouse", "price": 99}
        ]
    },
    {
        "id": 1002,
        "items": [
            {"name": "Monitor", "price": 1299}
        ]
    },
    {
        "id": 1003,
        "items": [
            {"name": "Headphones", "price": 499},
            {"name": "Mouse", "price": 99}
        ]
    }
]

# 在这里完成代码
`
                ),

                thinking(
                    "数据结构思维",
                    "看到一个复杂数据时，第一件事不是写代码，而是先画出它的结构：外层是什么？里面是什么？每个字段是什么类型？"
                ),

                checklist([
                    "我能创建和修改 List",
                    "我理解正索引和负索引",
                    "我会使用 List 切片",
                    "我会使用 append、insert、remove、pop",
                    "我理解 sort 和 sorted 的区别",
                    "我理解 Tuple 与 List 的区别",
                    "我会使用 Tuple 解包",
                    "我能创建和遍历 Dictionary",
                    "我理解 key-value",
                    "我会使用 get、keys、values、items",
                    "我知道 Set 可以自动去重",
                    "我会进行交集、并集和差集运算",
                    "我能处理 List + Dictionary 等嵌套结构"
                ]),

                note(
                    "下一章",
                    "掌握数据结构之后，下一步就是专门处理文本。下一章将学习字符串、字符串方法、格式化、切片、查找、替换以及文本处理。"
                )
            ]
        );

section.outcomes = [
    "能够读取和遍历列表、字典组合的嵌套数据",
    "能够从订单或销售记录中计算明细、分类汇总和总金额"
];

section.content.push(
        heading("访问嵌套数据前先判断结构"),

        paragraph("嵌套数据常来自 JSON、接口响应或文件。访问深层字段时，必须确认每一层的键或索引存在。可以使用 get() 为可选字典字段提供默认值；对于列表，也要注意它可能为空。"),

        code(`response = {
    "status": "ok",
    "data": {
        "users": [
            {"name": "Alice", "score": 92},
            {"name": "Bob", "score": 86}
        ]
    }
}

data = response.get("data", {})
users = data.get("users", [])

if users:
    print(users[0].get("name", "未知用户"))`, "逐层读取可选字段"),

        heading("把重复的数据处理逻辑拆成步骤"),

        paragraph("处理嵌套数据时，可以先取出当前层，再遍历下一层。不要把多层索引全部塞进一条很长的表达式；使用临时变量能让每一步更容易检查。"),

        code(`orders = [
    {
        "id": 1001,
        "items": [
            {"name": "Keyboard", "price": 299, "quantity": 1},
            {"name": "Mouse", "price": 99, "quantity": 2}
        ]
    },
    {
        "id": 1002,
        "items": [
            {"name": "Monitor", "price": 1299, "quantity": 1}
        ]
    }
]

for order in orders:
    total = 0
    items = order.get("items", [])

    for item in items:
        price = item.get("price", 0)
        quantity = item.get("quantity", 0)
        total += price * quantity

    print(f"订单 {order['id']}：¥{total}")`, "计算订单明细金额"),

        heading("使用字典建立统计结果"),

        code(`sales = [
    {"category": "book", "amount": 39},
    {"category": "food", "amount": 25},
    {"category": "book", "amount": 59},
    {"category": "food", "amount": 32},
    {"category": "device", "amount": 299}
]

totals = {}

for item in sales:
    category = item["category"]
    amount = item["amount"]

    totals[category] = totals.get(category, 0) + amount

print(totals)`, "按类别汇总销售额"),

        paragraph("这类“列表中放字典，再用字典聚合结果”的处理方式非常常见。它把原始记录转换成便于统计的汇总字典，是后续学习文件、JSON 和数据分析的重要基础。"),

        note("嵌套数据的调试方法", "遇到结构复杂的数据时，先 print(type(value))、print(value) 或查看某一层的 keys()，确认真实结构后再访问。不要凭想象假定 API 一定返回某个字段。"),

        practice("练习 18：订单汇总报表", "为每笔订单计算商品总件数和总金额，再汇总所有订单的销售额。注意每个商品可能有不同数量。", `orders = [
    {
        "id": 2001,
        "items": [
            {"name": "Book", "price": 45, "quantity": 2},
            {"name": "Pen", "price": 5, "quantity": 3}
        ]
    },
    {
        "id": 2002,
        "items": [
            {"name": "Bag", "price": 120, "quantity": 1}
        ]
    }
]

# 逐笔统计并汇总
`)
);

export const py_04_06 = section;
export default section;
