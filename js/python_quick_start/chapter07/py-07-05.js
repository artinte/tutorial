/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 05
   数据交换：json 与 csv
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

export const py_07_05 = lesson(
            "py-07-05",

            "数据交换：json 与 csv",

            "程序很少只处理自己内部的数据。标准库提供了大量数据交换工具，其中 JSON 和 CSV 是非常重要的两个领域。",

            [

                paragraph(
                    "当程序需要把数据保存下来，或者和其他程序交换数据时，就需要一种共同的数据格式。JSON 和 CSV 是实际开发中非常常见的格式。"
                ),

                diagram(
                    "程序内部数据与外部文件",
                    `
                    <div class="data-format-diagram">

                        <div class="data-format-box">
                            <strong>Python 对象</strong>
                            <small>dict / list / str / int</small>
                        </div>

                        <div class="data-format-arrow">↔</div>

                        <div class="data-format-box highlight">
                            <strong>JSON</strong>
                            <small>适合结构化数据交换</small>
                        </div>

                        <div class="data-format-arrow">↔</div>

                        <div class="data-format-box">
                            <strong>其他程序</strong>
                            <small>Web / 服务 / 配置</small>
                        </div>

                    </div>
                    `
                ),

                code(
                    `import json

user = {
    "name": "Alice",
    "age": 18,
    "courses": ["Python", "Math"]
}

text = json.dumps(user, ensure_ascii=False)

print(text)`,
                    "Python 对象 → JSON"
                ),

                code(
                    `import json

text = '{"name": "Alice", "age": 18}'

user = json.loads(text)

print(user["name"])
print(user["age"])`,
                    "JSON → Python 对象"
                ),

                code(
                    `import json

data = {
    "name": "Alice",
    "scores": [90, 85, 92]
}

with open("student.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)`,
                    "保存 JSON 文件"
                ),

                paragraph(
                    "CSV 则更适合表格型数据。例如学生成绩、商品列表、销售记录等。标准库中的 csv 模块可以帮助我们读取和写入这类数据。"
                ),

                code(
                    `import csv

rows = [
    ["name", "score"],
    ["Alice", 92],
    ["Bob", 85],
    ["Charlie", 96]
]

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(rows)`,
                    "写入 CSV"
                ),

                concepts([
                    "JSON：结构化、层级化的数据",
                    "CSV：表格型、行列式的数据",
                    "json.dumps：Python 对象转换成 JSON 字符串",
                    "json.loads：JSON 字符串转换成 Python 对象",
                    "json.dump：写入 JSON 文件",
                    "csv：处理表格数据"
                ]),

                practice(
                    "练习 57：学生数据",
                    "创建一个包含多名学生姓名、年龄和成绩的列表，将它保存为 JSON。"
                ),

                practice(
                    "练习 58：成绩 CSV",
                    "读取一个 CSV 成绩表，计算所有学生的平均分。"
                )

            ]
        );

py_07_05.outcomes = [
    "使用 json 读写 Python 数据与 JSON 文件，并使用 csv 读取和写出表格记录。",
    "选择适合数据结构的 JSON 或 CSV 格式，并处理常见的编码与字段问题。"
];

export default py_07_05;
