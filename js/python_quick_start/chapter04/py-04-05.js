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
            "py-04-05",

            "Set：集合与去重",

            "理解集合的唯一性，并掌握去重、交集、并集和差集。",

            [

                paragraph(
                    "Set（集合）最大的特点之一是：元素不会重复。它特别适合处理“哪些元素出现过”“两个集合有哪些共同元素”这样的任务。"
                ),

                code(
`numbers = {1, 2, 3, 4}

print(numbers)`,
                    "创建 Set"
                ),

                paragraph(
                    "如果创建集合时提供了重复元素，重复值会被自动去掉。"
                ),

                code(
`numbers = {1, 2, 2, 3, 3, 3, 4}

print(numbers)`,
                    "Set 自动去重"
                ),

                paragraph(
                    "因此，如果一个列表中存在很多重复元素，可以非常方便地使用 set() 进行去重。"
                ),

                code(
`names = [
    "Alice",
    "Bob",
    "Alice",
    "Charlie",
    "Bob"
]

unique_names = set(names)

print(unique_names)`,
                    "List → Set"
                ),

                paragraph(
                    "集合可以使用 add() 添加元素，也可以使用 remove() 或 discard() 删除元素。"
                ),

                code(
`colors = {"red", "green"}

colors.add("blue")

print(colors)

colors.remove("green")

print(colors)`,
                    "Set 基本操作"
                ),

                paragraph(
                    "remove() 如果元素不存在会产生 KeyError，而 discard() 不会。因此当你不确定元素是否存在时，discard() 更安全。"
                ),

                code(
`numbers = {1, 2, 3}

numbers.discard(10)

print(numbers)`,
                    "discard()"
                ),

                paragraph(
                    "Set 真正强大的地方在于集合运算。两个集合可以求并集、交集和差集。"
                ),

                diagram(
                    "Set 集合关系",
                    `
<div class="ds-diagram set-diagram">

    <div class="set-circle set-left">
        <span>A</span>
        <small>Python</small>
    </div>

    <div class="set-circle set-right">
        <span>B</span>
        <small>Java</small>
    </div>

    <div class="set-center">
        共同元素
    </div>

</div>
                    `,
                    "两个集合重叠的部分就是交集。"
                ),

                code(
`python_users = {"Alice", "Bob", "Charlie"}
java_users = {"Bob", "Charlie", "David"}

print("交集：", python_users & java_users)
print("并集：", python_users | java_users)
print("Python 独有：", python_users - java_users)
print("Java 独有：", java_users - python_users)`,
                    "集合运算"
                ),

                paragraph(
                    "交集表示两个集合共同拥有的元素；并集表示两个集合中的全部元素；差集表示只属于某一个集合的元素。"
                ),

                paragraph(
                    "集合在数据清洗、标签系统、权限系统、用户分析等场景中非常有用。"
                ),

                code(
`frontend = {"Alice", "Bob", "Charlie"}
backend = {"Bob", "Charlie", "David"}

fullstack = frontend & backend

print("同时掌握前后端：", fullstack)`,
                    "实际应用"
                ),

                concepts([
                    "Set 中的元素具有唯一性",
                    "set() 可以快速去重",
                    "add() 添加元素",
                    "remove() 删除元素",
                    "discard() 安全删除",
                    "& 表示交集",
                    "| 表示并集",
                    "- 表示差集"
                ]),

                practice(
                    "练习 8：列表去重",
                    "将下面的列表转换成没有重复元素的结果。",
`numbers = [
    1, 2, 2, 3, 4, 4,
    5, 5, 5, 6
]

# 在这里完成去重
`
                ),

                practice(
                    "练习 9：共同用户",
                    "找出同时使用 Python 和 Java 的用户。",
`python_users = {
    "Alice",
    "Bob",
    "Charlie",
    "David"
}

java_users = {
    "Bob",
    "Charlie",
    "Eve"
}

# 在这里完成代码
`
                ),

                thinking(
                    "什么时候使用 Set？",
                    "当你关心的是“有哪些不同的元素”或者“两个数据集合之间有什么关系”，Set 往往比 List 更合适。"
                )
            ]
        );

section.outcomes = [
    "能够使用集合去重并判断元素是否存在",
    "能够使用交集、并集、差集和对称差集分析集合关系"
];

section.content.push(
        heading("创建空集合与集合元素限制"),

        paragraph("空集合必须使用 set() 创建，因为 {} 表示空字典。集合元素必须是可哈希对象，因此数字、字符串和元组通常可以放入集合，而列表和字典不能直接作为集合元素。"),

        code(`empty_set = set()
empty_dict = {}

tags = {"python", "data", "python"}
print(empty_set)
print(type(empty_dict))
print(tags)`, "空集合与自动去重"),

        heading("集合运算与关系判断"),

        code(`required = {"python", "sql", "git"}
completed = {"python", "git"}

print("并集：", required | completed)
print("交集：", required & completed)
print("差集：", required - completed)
print("对称差集：", required ^ completed)

print("是否子集：", completed <= required)
print("是否有交集：", required.isdisjoint({"java", "go"}))`, "并集、交集、差集与关系"),

        paragraph("集合没有索引，不能通过 set[0] 访问某个元素。它的用途是表达唯一元素以及集合之间的关系，而不是保持顺序。如果需要稳定的显示顺序，可以先使用 sorted() 得到列表。"),

        code(`members = {"Charlie", "Alice", "Bob"}

for name in sorted(members):
    print(name)`, "排序后遍历集合"),

        note("集合的顺序", "不要依赖集合的遍历顺序。集合用于去重和成员关系判断；如果程序需要按插入顺序保存数据，应使用列表或字典。"),

        practice("练习 17：课程报名分析", "给出两门课程的报名名单，找出同时报名的学生、只报名第一门课程的学生，以及所有不同学生。", `python_class = {"Alice", "Bob", "Charlie"}
sql_class = {"Bob", "David", "Alice"}

# 计算交集、差集和并集
`)
);

export const py_04_05 = section;
export default section;
