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


export const py_09_13 = lesson(
            "py-09-13",

            "常见 Bug：程序不报错也可能是错的",

            "学习识别真正危险的逻辑错误。",

            [

                paragraph(
                    "异常并不是唯一的问题。很多 Bug 不会产生任何 traceback。程序可以正常运行，却得到错误结果。"
                ),

                code(
                    `# Bug 1：边界条件

numbers = [10, 20, 30]

for i in range(len(numbers) - 1):
    print(numbers[i])`,
                    "边界错误"
                ),

                code(
                    `# Bug 2：可变对象

items = []

result = items

result.append("Python")

print(items)`,
                    "对象引用问题"
                ),

                code(
                    `# Bug 3：默认值理解错误

def add_item(item, items=[]):

    items.append(item)

    return items


print(add_item("A"))
print(add_item("B"))`,
                    "可变默认参数"
                ),

                code(
                    `# Bug 4：浮点数比较

value = 0.1 + 0.2

print(value == 0.3)`,
                    "浮点数问题"
                ),

                diagram(
                    "Bug 的冰山",
                    `
                    <div class="bug-iceberg">

                        <div class="bug-visible">
                            <strong>看到的</strong>
                            <span>Traceback / 报错</span>
                        </div>

                        <div class="bug-hidden">
                            <strong>更大的部分</strong>
                            <span>错误结果 / 边界条件 / 数据假设 / 状态问题</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "真正困难的 Bug 往往不是“程序崩溃”，而是程序悄悄产生错误结果。"
                ),

                practice(
                    "练习 81：Bug 修复",
                    "找出上面 4 个程序中的问题，并分别解释为什么程序可能不符合预期。"
                ),

                practice(
                    "练习 82：边界条件",
                    "设计一个函数，分别测试空列表、一个元素、两个元素和大量元素，寻找边界问题。"
                )

            ]
        );


py_09_13.outcomes = [
    "识别结果错误、边界遗漏、状态错误和类型假设等逻辑 Bug",
    "通过构造边界输入验证程序行为"
];


export default py_09_13;
