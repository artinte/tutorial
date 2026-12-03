/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 06
   CSV：处理表格数据
========================================================= */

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

export const py_08_06 = lesson(
            "py-08-06",

            "CSV：处理表格数据",

            "理解 CSV 的结构，并使用标准库处理真实的表格数据。",

            [

                paragraph(
                    "如果 JSON 更像“树状结构”，那么 CSV 更像“表格”。学生成绩、商品价格、销售记录等数据经常可以用 CSV 表示。"
                ),

                code(
                    `import csv

with open(
    "students.csv",
    encoding="utf-8"
) as file:

    reader = csv.DictReader(file)

    for row in reader:
        print(row)`,
                    "读取 CSV"
                ),

                code(
                    `import csv

rows = [
    {
        "name": "Alice",
        "score": 92
    },
    {
        "name": "Bob",
        "score": 85
    }
]

with open(
    "scores.csv",
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.DictWriter(
        file,
        fieldnames=["name", "score"]
    )

    writer.writeheader()
    writer.writerows(rows)`,
                    "写入 CSV"
                ),

                diagram(
                    "CSV 的结构",
                    `
                    <div class="csv-diagram">

                        <div class="csv-row header">
                            <span>name</span>
                            <span>score</span>
                            <span>class</span>
                        </div>

                        <div class="csv-row">
                            <span>Alice</span>
                            <span>92</span>
                            <span>A</span>
                        </div>

                        <div class="csv-row">
                            <span>Bob</span>
                            <span>85</span>
                            <span>A</span>
                        </div>

                        <div class="csv-row">
                            <span>Charlie</span>
                            <span>96</span>
                            <span>B</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "CSV 看起来非常简单，但真实数据经常存在缺失值、额外空格、编码问题和格式错误。因此，处理 CSV 的关键不仅是读取，还包括数据清洗。"
                ),

                practice(
                    "练习 66：成绩统计",
                    "读取成绩 CSV，计算平均分、最高分和最低分。"
                ),

                practice(
                    "练习 67：数据清洗",
                    "读取一个包含姓名和成绩的 CSV，去掉姓名两端的空格，并跳过成绩为空的记录。"
                )

            ]
        );

py_08_06.outcomes = [
    "使用 csv.reader、csv.writer 或 DictReader、DictWriter 读写表格数据。",
    "正确处理表头、字段、换行和文件编码，避免把 CSV 简单当作逗号分割文本。"
];

export default py_08_06;
