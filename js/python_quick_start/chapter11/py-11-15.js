import {
    paragraph,
    code,
    practice,
    thinking,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";


export const py_11_15 = lesson(
            "py-11-15",
            "综合实践：构建一个小型数据管道",
            "综合使用推导式、生成器、batch 和统计。",
            [

                paragraph(
                    "最后做一个不依赖 PyTorch 的小型数据管道，先用纯 Python 理解思想。"
                ),

                code(
                    `def read_scores():

    data = [
        ("Alice", 95),
        ("Bob", 81),
        ("Charlie", 67),
        ("David", 92),
        ("Eva", 55),
        ("Frank", 88)
    ]

    for item in data:
        yield item


def filter_passed(records):

    for name, score in records:

        if score >= 60:
            yield name, score


def add_grade(records):

    for name, score in records:

        if score >= 90:
            grade = "A"

        elif score >= 80:
            grade = "B"

        elif score >= 70:
            grade = "C"

        else:
            grade = "D"

        yield {
            "name": name,
            "score": score,
            "grade": grade
        }


records = read_scores()

records = filter_passed(records)

records = add_grade(records)


for record in records:
    print(record)`,
                    "完整数据管道"
                ),

                paragraph(
                    "注意：每一个阶段都没有负责所有事情。"
                ),

                concepts([
                    "read_scores：负责产生数据",
                    "filter_passed：负责过滤",
                    "add_grade：负责转换",
                    "for：负责消费最终结果",
                    "每个阶段都可以独立修改"
                ]),

                paragraph(
                    "这就是数据管道思想。它和前面 PyTorch Dataset → DataLoader → Training Loop 的结构有很强的相似性。"
                ),

                practice(
                    "练习 98：加入统计",
                    "在数据管道最后增加统计逻辑，计算平均分、最高分、最低分和各等级人数。"
                ),

                practice(
                    "练习 99：加入 batch",
                    "自己实现一个 batch_generator，每次返回固定数量的数据。"
                ),

                code(
                    `def batch_generator(
    iterable,
    batch_size
):

    batch = []

    for item in iterable:

        batch.append(item)

        if len(batch) == batch_size:
            yield batch
            batch = []

    if batch:
        yield batch


numbers = range(10)

for batch in batch_generator(
    numbers,
    3
):
    print(batch)`,
                    "手写 Batch Generator"
                ),

                paragraph(
                    "现在你已经可以看到 DataLoader 的核心思想：从一个数据源持续获得样本，再按照 batch_size 组织成一批一批的数据。真正的框架会在这个基础上增加 shuffle、多进程加载、collate、预取等大量工程能力。"
                )
            ]
        );


py_11_15.outcomes = [
    "实现包含读取、清洗、转换和分批输出的数据管道",
    "通过迭代器按需消费处理结果"
];


export default py_11_15;
