import {
    paragraph,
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


export const py_13_08 = lesson(
            "py-13-08",

            "数据自动化：CSV → 分析 → 报告",

            "把前面学习的 CSV、字典、函数、异常、文件和日志组合起来。",

            [

                paragraph(
                    "现在开始做一个更接近真实工作的项目：程序每天收到一份 CSV 数据，自动读取、分析并生成报告。"
                ),

                code(
                    `name,score
Alice,91
Bob,78
Charlie,88
David,64
Eve,95`,
                    "scores.csv",
                    "csv"
                ),

                code(
                    `import csv


def load_scores(path):

    with open(
        path,
        "r",
        encoding="utf-8",
        newline=""
    ) as f:

        return list(
            csv.DictReader(f)
        )


rows = load_scores("scores.csv")

for row in rows:

    row["score"] = int(row["score"])

print(rows)`,
                    "读取并转换 CSV"
                ),

                code(
                    `def analyze(rows):

    scores = [
        row["score"]
        for row in rows
    ]

    return {
        "count": len(scores),
        "average": sum(scores) / len(scores),
        "highest": max(scores),
        "lowest": min(scores)
    }


result = analyze(rows)

print(result)`,
                    "数据分析"
                ),

                code(
                    `def build_report(result):

    return f"""
成绩分析报告
============

人数：{result["count"]}
平均分：{result["average"]:.2f}
最高分：{result["highest"]}
最低分：{result["lowest"]}
""".strip()


report = build_report(result)

print(report)`,
                    "生成报告"
                ),

                practice(
                    "项目练习 91：自动成绩报告系统",

                    "完成一个完整程序：读取 CSV → 转换数据 → 计算统计结果 → 生成 Markdown 或 TXT 报告 → 保存报告文件 → 写入日志。"
                )
            ]
        );


py_13_08.outcomes = [
    "读取 CSV 数据并完成清洗、统计或转换",
    "将分析结果写入结构化报告并检查输出数据"
];


export default py_13_08;
