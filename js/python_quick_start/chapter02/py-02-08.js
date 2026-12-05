/* PYTHON QUICK START · 第 02 章 · py-02-08 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-08",
    "嵌套循环：二维列表、表格与组合",
    "理解外层与内层循环的执行顺序，遍历矩阵和表格，进行行列统计、组合生成，并分析循环次数。",
    [
    {
        "type": "paragraph",
        "text": "当数据只有一列时，一个循环通常足够；当数据具有行和列，或者需要生成多种组合时，就会用到嵌套循环。嵌套循环就是在一个循环体内再放入另一个循环。外层循环每执行一轮，内层循环通常会完整执行一遍。"
    },
    {
        "type": "heading",
        "text": "先数清楚执行次数"
    },
    {
        "type": "code",
        "content": "for row in range(1, 4):\n    for column in range(1, 3):\n        print(row, column)",
        "title": "三行两列，共执行六次",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "外层 row 先取 1，内层 column 依次取 1、2；内层结束后，外层 row 变为 2，内层又从头执行；最后 row=3。总执行次数是 3 × 2 = 6。理解这一点，是阅读嵌套循环的关键。"
    },
    {
        "type": "heading",
        "text": "遍历二维列表"
    },
    {
        "type": "code",
        "content": "matrix = [\n    [3, 8, 12],\n    [5, 9, 14],\n    [7, 11, 18]\n]\n\nfor row in matrix:\n    for value in row:\n        print(value, end=\" \")\n    print()",
        "title": "逐行输出矩阵",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "matrix 的每个元素本身又是一个列表。外层循环取得一整行，内层循环读取这一行中的每个数字。内层结束后，print() 输出换行符，再开始处理下一行。"
    },
    {
        "type": "heading",
        "text": "同时取得行号、列号和值"
    },
    {
        "type": "code",
        "content": "matrix = [\n    [3, 8, 12],\n    [5, 9, 14],\n    [7, 11, 18]\n]\n\nfor row_index, row in enumerate(matrix):\n    for column_index, value in enumerate(row):\n        print(row_index, column_index, value)",
        "title": "追踪二维数据的位置",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "二维数据的位置通常由两个索引组成：行索引和列索引。Python 列表索引从 0 开始，因此第一行第一列的位置是 (0, 0)。enumerate 可以避免手动维护索引计数器。"
    },
    {
        "type": "heading",
        "text": "按行统计与按列统计"
    },
    {
        "type": "code",
        "content": "scores = [\n    [80, 90, 85],\n    [70, 88, 92],\n    [95, 91, 89]\n]\n\nfor row_index, row in enumerate(scores, start=1):\n    average = sum(row) / len(row)\n    print(f\"第 {row_index} 组平均分：{average:.1f}\")",
        "title": "按行计算平均分",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果每一行代表一名学生的多门成绩，按行统计很自然。如果每一列代表同一门课程，则需要固定列索引，再遍历每一行。进行列统计前，应确认每行长度一致，避免索引越界。"
    },
    {
        "type": "code",
        "content": "scores = [\n    [80, 90, 85],\n    [70, 88, 92],\n    [95, 91, 89]\n]\n\ncolumn_count = len(scores[0])\nfor column_index in range(column_count):\n    total = 0\n    for row in scores:\n        total += row[column_index]\n    print(f\"第 {column_index + 1} 门课程总分：{total}\")",
        "title": "按列汇总",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "处理不规则二维数据"
    },
    {
        "type": "paragraph",
        "text": "二维列表不一定是规则矩阵，每一行的长度可能不同。遍历每一行时使用 for value in row 通常更安全；如果按固定列索引访问，就要考虑某些行缺少该列的情况。"
    },
    {
        "type": "code",
        "content": "rows = [\n    [10, 20, 30],\n    [15, 25],\n    [8, 18, 28, 38]\n]\n\nfor row_index, row in enumerate(rows):\n    print(\"第\", row_index, \"行\")\n    for column_index, value in enumerate(row):\n        print(\"  列\", column_index, \"=\", value)",
        "title": "逐行处理长度不同的数据",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "生成组合与乘法表"
    },
    {
        "type": "code",
        "content": "for left in range(1, 4):\n    for right in range(1, 4):\n        print(f\"{left} × {right} = {left * right}\")",
        "title": "生成所有两两组合",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "两个循环分别控制两个维度，最终产生笛卡尔积式的组合。若外层有 m 个值，内层有 n 个值，通常会执行 m × n 次。若再增加第三层循环，次数可能变成 m × n × k，因此应关注数据规模。"
    },
    {
        "type": "heading",
        "text": "循环嵌套的性能直觉"
    },
    {
        "type": "paragraph",
        "text": "双层循环遍历 n 行、每行 m 个元素，工作量大致与 n×m 成正比。若两个列表长度都扩大为原来的 10 倍，组合数量可能扩大为 100 倍。嵌套循环并不一定慢，但应避免在大数据上进行不必要的重复遍历。"
    },
    {
        "type": "code",
        "content": "values = [2, 4, 6, 8]\n\npairs = []\nfor left in values:\n    for right in values:\n        pairs.append((left, right))\n\nprint(\"组合数量：\", len(pairs))  # 16",
        "title": "观察组合数量",
        "language": "python"
    },
    {
        "type": "note",
        "title": "先保证逻辑正确，再讨论优化",
        "content": "初学阶段不要为了减少循环层数而写难以理解的代码。先明确每层循环负责什么、执行多少次，再根据真实数据规模判断是否需要优化。",
        "variant": ""
    },
    {
        "type": "practice",
        "title": "练习：班级成绩表",
        "description": "给定一个二维成绩列表，每一行代表一名学生、每一列代表一门课程。输出每位学生的平均分，并统计每门课程的总分。请检查二维列表是否为空，以及每行长度是否一致。",
        "starterCode": "scores = [\n    [80, 90, 85],\n    [70, 88, 92],\n    [95, 91, 89]\n]\n\n# 完成行统计和列统计\n"
    },
    {
        "type": "thinking",
        "title": "为什么行统计和列统计的循环结构不同？",
        "description": "按行统计时，外层取得一行即可；按列统计时，需要固定列索引并访问每一行。尝试画出索引变化表，解释两种循环的不同。"
    },
    {
        "type": "checklist",
        "items": [
            "能解释嵌套循环的执行顺序。",
            "能计算两层循环的总迭代次数。",
            "能遍历规则与不规则二维列表。",
            "能使用 enumerate 获取行列索引。",
            "能分别完成行统计与列统计。",
            "理解循环层数与组合数量的关系。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够分析嵌套循环的执行次数，并解释外层循环与内层循环的职责。",
    "能够遍历二维列表，使用行列索引访问数据并完成按行、按列统计。",
    "能够处理不规则二维数据、生成组合，并估算嵌套循环的计算量。"
];

export const py_02_08 = section;

export default section;
