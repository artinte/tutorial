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
            "py-04-02",

            "List 方法：让列表真正工作起来",

            "掌握 append、insert、remove、pop、sort、reverse 等常见操作。",

            [

                paragraph(
                    "真正写程序时，我们不会只读取列表，还会不断增加、删除、排序和统计数据。Python 为 List 提供了大量内置方法。"
                ),

                paragraph(
                    "最常见的方法之一是 append()，它会把一个元素添加到列表末尾。"
                ),

                code(
`tasks = ["学习 Python", "写代码"]

tasks.append("做练习")

print(tasks)`,
                    "append()"
                ),

                paragraph(
                    "如果希望把元素插入到指定位置，可以使用 insert()。"
                ),

                code(
`numbers = [10, 30, 40]

numbers.insert(1, 20)

print(numbers)`,
                    "insert()"
                ),

                paragraph(
                    "删除元素时，可以根据值删除，也可以根据索引删除。remove() 删除指定值，pop() 删除指定位置并返回被删除的元素。"
                ),

                code(
`names = ["Alice", "Bob", "Charlie", "David"]

names.remove("Bob")

print(names)`,
                    "remove()"
                ),

                code(
`names = ["Alice", "Bob", "Charlie"]

removed = names.pop(1)

print("删除的是：", removed)
print("现在的列表：", names)`,
                    "pop()"
                ),

                paragraph(
                    "如果 pop() 不传参数，它默认删除最后一个元素。这个特性在实现“栈”结构时非常常见。"
                ),

                code(
`stack = []

stack.append("A")
stack.append("B")
stack.append("C")

print(stack)

item = stack.pop()

print("取出：", item)
print("剩余：", stack)`,
                    "使用 List 模拟栈"
                ),

                paragraph(
                    "列表还可以排序。sort() 会直接修改原来的列表，而 sorted() 会创建一个新的排序结果。"
                ),

                code(
`numbers = [5, 2, 9, 1, 7]

numbers.sort()

print(numbers)`,
                    "sort()"
                ),

                code(
`numbers = [5, 2, 9, 1, 7]

result = sorted(numbers)

print("原列表：", numbers)
print("排序结果：", result)`,
                    "sorted()"
                ),

                paragraph(
                    "这是一个非常重要的区别：sort() 修改原列表；sorted() 返回一个新的列表。"
                ),

                code(
`names = ["Charlie", "Alice", "David", "Bob"]

names.sort()

print(names)

names.reverse()

print(names)`,
                    "sort() + reverse()"
                ),

                paragraph(
                    "除了这些方法，还经常使用 len()、sum()、max()、min() 来统计列表。"
                ),

                code(
`scores = [88, 92, 76, 95, 84]

print("人数：", len(scores))
print("总分：", sum(scores))
print("最高分：", max(scores))
print("最低分：", min(scores))
print("平均分：", sum(scores) / len(scores))`,
                    "List 数据统计"
                ),

                paragraph(
                    "列表还可以判断某个元素是否存在。in 和 not in 是非常常用的成员运算符。"
                ),

                code(
`names = ["Alice", "Bob", "Charlie"]

print("Alice" in names)
print("David" in names)
print("David" not in names)`,
                    "成员判断"
                ),

                paragraph(
                    "index() 可以找到元素第一次出现的位置，count() 可以统计某个值出现了多少次。"
                ),

                code(
`numbers = [1, 2, 3, 2, 4, 2, 5]

print(numbers.index(3))
print(numbers.count(2))`,
                    "index() 与 count()"
                ),

                paragraph(
                    "实际开发中，经常需要把多个列表操作组合起来。例如先筛选数据，再排序，再取前几名。"
                ),

                code(
`scores = [72, 95, 88, 61, 97, 84, 90]

passed = []

for score in scores:
    if score >= 60:
        passed.append(score)

passed.sort(reverse=True)

print("及格成绩：", passed)
print("最高三名：", passed[:3])`,
                    "综合使用 List"
                ),

                concepts([
                    "append()：末尾添加",
                    "insert()：指定位置插入",
                    "remove()：按值删除",
                    "pop()：按位置删除并返回元素",
                    "sort()：原地排序",
                    "sorted()：生成新的排序结果",
                    "reverse()：反转列表",
                    "index()：查找位置",
                    "count()：统计出现次数"
                ]),

                practice(
                    "练习 3：管理购物车",
                    "创建一个购物车列表，完成添加商品、删除商品、排序并打印最终结果。",
`cart = ["键盘", "鼠标"]

# 添加商品
cart.append("显示器")
cart.append("耳机")

# 删除一个商品
cart.remove("鼠标")

# 排序
cart.sort()

print(cart)
`
                ),

                practice(
                    "练习 4：计算成绩",
                    "给定一组成绩，计算总分、平均分、最高分和最低分，并按照从高到低排序。",
`scores = [88, 76, 92, 65, 98, 84, 91]

# 在这里完成代码
`
                ),

                note(
                    "小心",
                    "remove() 如果找不到目标元素会产生 ValueError。实际程序中，删除之前经常先使用 in 判断元素是否存在。"
                )
            ]
        );

section.outcomes = [
    "能够根据需求选择 append、extend、insert、remove、pop 等列表方法",
    "能够区分 sort 与 sorted，并复制列表和解释浅拷贝的基本含义"
];

section.content.push(
        heading("区分会修改原列表的方法"),

        paragraph("append() 在列表末尾添加一个元素；extend() 把另一个可迭代对象中的元素逐个追加；insert() 在指定位置插入。特别注意：append([4, 5]) 会把整个列表作为一个元素放进去，而 extend([4, 5]) 会把两个元素分别加入。"),

        code(`numbers = [1, 2, 3]

numbers.append([4, 5])
print(numbers)

numbers = [1, 2, 3]
numbers.extend([4, 5])
print(numbers)`, "append 与 extend 的区别"),

        paragraph("remove(value) 按值删除第一个匹配项，元素不存在时会产生 ValueError；pop(index) 按索引删除并返回被删除的元素，不写索引时默认删除最后一个。del 也可以按索引或切片删除，但它不是列表方法。"),

        code(`tasks = ["read", "write", "test", "deploy"]

tasks.remove("write")
last_task = tasks.pop()

print("删除的任务：", last_task)
print("剩余任务：", tasks)

del tasks[0]
print(tasks)`, "remove、pop 与 del"),

        heading("排序、复制与原地修改"),

        code(`scores = [88, 72, 95, 81]

ordered = sorted(scores)
print("新列表：", ordered)
print("原列表：", scores)

scores.sort(reverse=True)
print("原地降序：", scores)

copied = scores.copy()
copied.append(100)

print("副本：", copied)
print("原列表：", scores)`, "sorted、sort 与 copy"),

        note("排序方法的返回值", "list.sort() 会直接修改原列表，返回值是 None；sorted() 不修改原序列，而是返回一个新的排序列表。不要写 scores = scores.sort()，否则 scores 会变成 None。"),

        paragraph("列表的 copy()、切片复制和 list() 都是浅拷贝。对于嵌套列表，外层容器被复制了，但里面的子列表仍可能是同一个对象。需要完全独立的嵌套副本时，要进一步学习 copy 模块中的 deepcopy()。"),

        practice("练习 14：待办事项管理", "完成添加任务、删除指定任务、弹出最后一项、按字母排序，并打印任务数量。", `tasks = ["learn Python", "write notes", "practice"]

# 在这里完成操作
`)
);

export const py_04_02 = section;
export default section;
