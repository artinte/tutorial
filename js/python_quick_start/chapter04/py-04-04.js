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
            "py-04-04",

            "Dictionary：键值结构",

            "理解 key-value 数据结构，并掌握 get、items、keys、values 等操作。",

            [

                paragraph(
                    "现实世界中的很多数据并不是简单的“第几个元素”。例如一个用户有姓名、年龄、城市、邮箱等属性。此时如果使用 list，就必须记住每个位置代表什么。"
                ),

                code(
`user = ["Alice", 18, "Beijing"]

print(user[0])
print(user[1])
print(user[2])`,
                    "List 表示用户"
                ),

                paragraph(
                    "这种方式不够直观。Dictionary（字典）可以使用一个 key（键）对应一个 value（值）。"
                ),

                diagram(
                    "Dictionary：Key → Value",
                    `
<div class="ds-diagram dictionary-diagram">

    <div class="dict-row">
        <div class="dict-key">name</div>
        <div class="dict-arrow">→</div>
        <div class="dict-value">Alice</div>
    </div>

    <div class="dict-row">
        <div class="dict-key">age</div>
        <div class="dict-arrow">→</div>
        <div class="dict-value">18</div>
    </div>

    <div class="dict-row">
        <div class="dict-key">city</div>
        <div class="dict-arrow">→</div>
        <div class="dict-value">Beijing</div>
    </div>

</div>
                    `,
                    "Dictionary 的核心思想就是：通过 key 找到对应的 value。"
                ),

                code(
`user = {
    "name": "Alice",
    "age": 18,
    "city": "Beijing"
}

print(user["name"])
print(user["age"])
print(user["city"])`,
                    "创建 Dictionary"
                ),

                paragraph(
                    "Dictionary 的 key 通常是字符串，也可以是其他满足要求的不可变对象。最常见的场景就是使用字符串描述数据字段。"
                ),

                paragraph(
                    "字典中的值可以修改，也可以新增新的 key。"
                ),

                code(
`user = {
    "name": "Alice",
    "age": 18
}

user["age"] = 19
user["city"] = "Shanghai"

print(user)`,
                    "修改和新增"
                ),

                paragraph(
                    "如果直接使用不存在的 key，会产生 KeyError。实际开发中，如果某个字段可能不存在，可以使用 get()。"
                ),

                code(
`user = {
    "name": "Alice",
    "age": 18
}

print(user.get("name"))
print(user.get("city"))
print(user.get("city", "Unknown"))`,
                    "get()"
                ),

                paragraph(
                    "keys() 可以得到所有键，values() 可以得到所有值，items() 则可以同时得到 key 和 value。"
                ),

                code(
`user = {
    "name": "Alice",
    "age": 18,
    "city": "Beijing"
}

print(user.keys())
print(user.values())
print(user.items())`,
                    "keys / values / items"
                ),

                paragraph(
                    "遍历 Dictionary 时，最推荐的方式之一就是使用 items()。"
                ),

                code(
`user = {
    "name": "Alice",
    "age": 18,
    "city": "Beijing"
}

for key, value in user.items():
    print(key, "=", value)`,
                    "遍历 Dictionary"
                ),

                paragraph(
                    "Dictionary 非常适合做统计。例如统计一组单词出现的次数。"
                ),

                code(
`words = ["python", "java", "python", "go", "python", "java"]

counter = {}

for word in words:
    if word not in counter:
        counter[word] = 0

    counter[word] += 1

print(counter)`,
                    "频率统计"
                ),

                paragraph(
                    "这类“key → value”的结构在数据分析、配置文件、API 数据、数据库结果等场景中非常常见。"
                ),

                diagram(
                    "四种常见数据结构",
                    `
<div class="ds-diagram structures-overview">

    <div class="structure-card">
        <div class="structure-name">List</div>
        <div class="structure-symbol">[ ]</div>
        <div class="structure-description">
            有序<br>
            可修改<br>
            按位置访问
        </div>
    </div>

    <div class="structure-card">
        <div class="structure-name">Tuple</div>
        <div class="structure-symbol">( )</div>
        <div class="structure-description">
            有序<br>
            不可修改<br>
            固定结构
        </div>
    </div>

    <div class="structure-card">
        <div class="structure-name">Dictionary</div>
        <div class="structure-symbol">{ }</div>
        <div class="structure-description">
            Key → Value<br>
            按键访问<br>
            适合描述对象
        </div>
    </div>

    <div class="structure-card">
        <div class="structure-name">Set</div>
        <div class="structure-symbol">{ }</div>
        <div class="structure-description">
            元素唯一<br>
            自动去重<br>
            集合运算
        </div>
    </div>

</div>
                    `,
                    "选择哪种数据结构，取决于你需要表达什么样的数据关系。"
                ),

                concepts([
                    "Dictionary 使用 key-value 保存数据",
                    "通过 key 获取 value",
                    "可以修改已有 value",
                    "可以新增 key",
                    "get() 可以安全读取可能不存在的 key",
                    "items() 适合遍历 key 和 value",
                    "Dictionary 非常适合描述结构化对象"
                ]),

                practice(
                    "练习 6：学生信息",
                    "创建一个学生 Dictionary，包含姓名、年龄、成绩和城市，并把所有字段打印出来。",
`student = {
    "name": "Tom",
    "age": 16,
    "score": 92,
    "city": "Taipei"
}

# 在这里完成代码
`
                ),

                practice(
                    "练习 7：统计单词",
                    "统计列表中每个单词出现的次数。",
`words = [
    "python",
    "java",
    "python",
    "go",
    "python",
    "java",
    "rust"
]

# 在这里完成统计
`
                ),

                thinking(
                    "思考",
                    "如果一个用户有 20 个属性，使用 user[0]、user[1]……访问数据会发生什么问题？Dictionary 解决了什么问题？"
                )
            ]
        );

section.outcomes = [
    "能够创建字典并使用键访问、增加、修改和删除键值对",
    "能够使用 get、update、items 和字典推导式处理键值数据"
];

section.content.push(
        heading("安全读取：get() 与默认值"),

        paragraph("使用 dict[key] 读取不存在的键会产生 KeyError。get(key) 在键不存在时返回 None；get(key, default) 则返回你指定的默认值。这适合处理字段可能缺失的数据。"),

        code(`user = {
    "name": "Alice",
    "city": "Shanghai"
}

print(user["name"])
print(user.get("age"))
print(user.get("age", 0))`, "使用 get() 安全读取"),

        heading("增加、修改、合并与删除"),

        code(`user = {"name": "Alice", "age": 20}

user["city"] = "Beijing"
user["age"] = 21
user.update({"member": True, "level": 2})

removed = user.pop("level")

print("删除的等级：", removed)
print(user)`, "字典的常见修改操作"),

        paragraph("in 可以判断某个键是否存在于字典中。注意，直接使用 name in user 检查的是键，而不是值；如果要检查值，需要使用 user.values()。"),

        code(`user = {"name": "Alice", "city": "Shanghai"}

print("name" in user)
print("Alice" in user)
print("Alice" in user.values())

for key, value in user.items():
    print(key, "=>", value)`, "字典成员判断与遍历"),

        heading("字典推导式"),

        code(`numbers = [1, 2, 3, 4, 5]

squares = {
    number: number ** 2
    for number in numbers
}

print(squares)`, "从列表构建字典"),

        note("字典键必须可哈希", "字符串、数字和元组（其中元素也可哈希）可以作为字典键；列表和字典本身不能作为键，因为它们是可变对象。实际使用时，最常见的键通常是字符串。"),

        practice("练习 16：商品库存字典", "使用字典保存商品名称和库存数量。完成查询、补货、扣减库存，并在库存不足时给出提示。", `stock = {
    "keyboard": 12,
    "mouse": 20,
    "monitor": 5
}

# 查询库存
# 补货或扣减库存
`)
);

export const py_04_04 = section;
export default section;
