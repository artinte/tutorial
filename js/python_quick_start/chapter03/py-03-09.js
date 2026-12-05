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
    "py-03-09",
    "参数传递与可变默认值陷阱",
    "理解函数接收的是对象引用，避免意外修改数据和共享默认值。",
    [
        paragraph("调用函数时，我们把数据传给参数。对于初学者来说，最重要的不是背诵某个术语，而是弄清楚：函数内部修改数据，会不会影响函数外面的变量？答案取决于对象本身是否可变，以及函数执行的是修改对象还是让局部变量指向另一个对象。"),
        heading("修改可变对象，会影响调用者"),
        code(`def add_item(items, item):
    items.append(item)


shopping_list = ["牛奶", "面包"]

add_item(shopping_list, "鸡蛋")

print(shopping_list)`, "列表是可变对象"),
        paragraph("列表可以原地修改。append() 修改的是原来的列表对象，所以函数调用结束后，外面的 shopping_list 也能看到新增元素。字典、集合也属于可变对象，类似的操作同样会影响原对象。"),
        heading("重新绑定参数，不等于修改原对象"),
        code(`def replace_list(items):
    items = ["新的", "列表"]
    print("函数内部：", items)


original = ["原来的", "列表"]

replace_list(original)

print("函数外部：", original)`, "给参数重新赋值"),
        paragraph("上例中的赋值让局部变量 items 指向了一个新列表，并没有改变 original 原来指向的列表。要区分两种操作：items.append(...) 是修改对象；items = [...] 是让局部变量重新绑定。"),
        concepts([
            "列表、字典和集合是可变对象，可以在原对象上修改",
            "整数、浮点数、字符串和元组等常见对象不可变",
            "修改可变对象可能让调用者观察到变化",
            "给参数重新赋值，只会改变函数内部这个局部变量的绑定",
            "需要保护原数据时，可以先复制再修改"
        ]),
        code(`def add_item_safely(items, item):
    result = items.copy()
    result.append(item)
    return result


original = ["牛奶", "面包"]
updated = add_item_safely(original, "鸡蛋")

print("原列表：", original)
print("新列表：", updated)`, "复制后再修改"),
        heading("不要使用可变对象作为默认参数"),
        code(`def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags


print(add_tag("python"))
print(add_tag("beginner"))
print(add_tag("tutorial"))`, "有问题的默认参数写法"),
        paragraph("这段代码看起来像是每次调用都会得到一个新列表，但实际不是。默认参数表达式在函数定义时求值，列表只创建一次；后续省略 tags 的调用会继续使用同一个列表，因此结果会不断累积。"),
        code(`def add_tag(tag, tags=None):
    if tags is None:
        tags = []

    tags.append(tag)
    return tags


print(add_tag("python"))
print(add_tag("beginner"))
print(add_tag("tutorial"))

custom_tags = ["course"]
print(add_tag("advanced", custom_tags))
print(custom_tags)`, "使用 None 作为默认值"),
        note("为什么用 None？", "None 是一个明确的“没有提供值”标记。函数每次发现 tags is None，就创建一个新的列表；如果调用者确实传入自己的列表，函数才会向那个列表追加内容。"),
        callout("设计函数时先想清楚数据归属", "函数是否应该修改调用者传入的数据？如果应该，就在函数说明中明确写出；如果不应该，就复制数据或返回一个新对象。默认参数尤其要避免使用 []、{} 这样的可变对象。"),
        practice("练习 41：安全添加标签", "实现 add_label(label, labels=None)。连续调用两次且都不传 labels，确认两次结果互不影响；再传入已有列表，观察函数是否按设计修改它。", `def add_label(label, labels=None):
    if labels is None:
        labels = []

    labels.append(label)
    return labels


first = add_label("Python")
second = add_label("入门")

print(first)
print(second)`),
        practice("练习 42：保留原始数据", "编写 add_score(scores, score)，返回添加新成绩后的列表，但不要改变调用者传入的原列表。", `def add_score(scores, score):
    result = scores.copy()
    result.append(score)
    return result


scores = [80, 90]
updated = add_score(scores, 95)

print("原成绩：", scores)
print("新成绩：", updated)`),
        thinking("思考", '如果函数接收一个字典，并执行 profile["level"] = 2，调用者传入的字典会发生什么变化？如果不希望外部数据被修改，你会怎样设计函数？')
    ]
);

section.outcomes = [
    "能够区分修改可变对象与重新绑定局部参数",
    "能够解释可变默认参数为什么会在多次调用之间共享",
    "能够使用 None 默认值或复制策略避免意外共享和修改数据"
];

export const py_03_09 = section;
export default section;
