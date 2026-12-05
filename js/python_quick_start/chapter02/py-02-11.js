/* PYTHON QUICK START · 第 02 章 · py-02-11 */
import {
    lesson, paragraph, heading, code, practice,
    thinking, note, concepts, checklist
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-11",
    "嵌套循环：处理表格与二维数据",
    "理解循环嵌套的执行顺序，学会遍历二维列表、统计行列数据，并分析循环次数与常见性能问题。",
    [
        paragraph("当数据不再是一条简单列表，而是由多行、多列组成的表格时，一个循环往往不够。嵌套循环就是在一个循环内部再放入另一个循环。外层循环负责行，内层循环负责当前行中的元素。"),
        heading("先观察两层循环的执行顺序"),
        code("for row in range(1, 4):\n    for column in range(1, 3):\n        print(row, column)", "每一行都会完整执行内层循环"),
        paragraph("外层 row 取 1 时，内层 column 会依次取 1、2；内层循环结束后，外层才进入 row=2，再完整执行一次内层循环。总共执行 3 × 2 = 6 次 print。"),
        heading("遍历二维列表"),
        code("matrix = [\n    [3, 8, 12],\n    [5, 9, 14],\n    [7, 11, 18]\n]\n\nfor row in matrix:\n    for value in row:\n        print(value, end=' ')\n    print()", "逐行、逐列读取矩阵"),
        paragraph("matrix 的每个元素本身又是一个列表。外层循环拿到一整行，内层循环再读取这一行中的每个数字。内层循环结束后调用 print() 换行，下一行数据才会显示在新的一行。"),
        heading("同时取得行号、列号和值"),
        code("matrix = [\n    [3, 8, 12],\n    [5, 9, 14],\n    [7, 11, 18]\n]\n\nfor row_index, row in enumerate(matrix):\n    for column_index, value in enumerate(row):\n        print(row_index, column_index, value)", "用 enumerate() 追踪二维数据的位置"),
        paragraph("二维数据中的位置通常由两个索引表示：第几个列表（行号）和这一行中的第几个元素（列号）。Python 列表索引从 0 开始，所以第一行第一列的位置是 (0, 0)。"),
        heading("按行统计与按列统计"),
        code("scores = [\n    [80, 90, 85],\n    [70, 88, 92],\n    [95, 91, 89]\n]\n\nfor row_index, row in enumerate(scores):\n    average = sum(row) / len(row)\n    print('第', row_index + 1, '组平均分：', average)", "按行计算平均值"),
        paragraph("如果每一行代表一名学生的多门成绩，按行统计就很自然。如果每一列代表同一门课程，则需要固定列索引，再遍历每一行。进行列统计前，要确认每一行长度一致，否则某些行可能没有对应列。"),
        code("scores = [\n    [80, 90, 85],\n    [70, 88, 92],\n    [95, 91, 89]\n]\n\ncolumn_count = len(scores[0])\n\nfor column_index in range(column_count):\n    total = 0\n    for row in scores:\n        total += row[column_index]\n    print('第', column_index + 1, '门课程总分：', total)", "固定列号，遍历每一行"),
        heading("用嵌套循环生成组合"),
        code("for hour in range(0, 24):\n    for minute in range(0, 60):\n        if hour < 1 and minute < 3:\n            print(hour, minute)", "小时与分钟的组合"),
        paragraph("两个范围组合时，执行次数是两个范围长度的乘积。24 个小时和 60 分钟组合会产生 1440 种情况。嵌套循环非常直观，但当数据规模增大时，也要意识到循环次数可能快速增加。"),
        note("性能提醒", "如果外层有 n 次、内层有 m 次，内层语句大约执行 n × m 次。不要在大数据上无意间写出数十亿次循环；先估算数据规模，再决定算法。"),
        concepts([
            "外层循环控制行或第一层任务",
            "内层循环在每一轮外层循环中完整执行",
            "二维列表通常使用 matrix[row_index][column_index] 访问元素",
            "enumerate() 可以同时提供行号、列号和值",
            "按行统计与按列统计的遍历方式不同",
            "嵌套循环总次数通常是各层迭代次数的乘积"
        ]),
        practice("练习 1：打印矩形", "使用两个 for 循环打印 4 行、每行 6 个星号的矩形。", "rows = 4\ncolumns = 6\n\n# 在这里完成嵌套循环\n"),
        practice("练习 2：二维列表求和", "遍历二维列表，计算所有数字的总和。不要直接使用 sum(matrix) 作为答案。", "matrix = [[1, 2, 3], [4, 5, 6]]\ntotal = 0\n\n# 在这里完成嵌套循环\n"),
        practice("练习 3：查找坐标", "在二维列表中查找数字 11，找到后输出它的行索引和列索引。", "matrix = [[2, 4, 6], [8, 10, 11], [13, 15, 17]]\ntarget = 11\n\n# 在这里完成搜索\n"),
        practice("练习 4：按列统计", "给定一个每行长度相同的成绩表，分别计算每一列的平均分。", "scores = [[80, 90], [70, 88], [95, 91]]\n\n# 在这里完成按列统计\n"),
        checklist([
            "能准确描述外层和内层循环的执行顺序",
            "能遍历二维列表并保留行列结构",
            "能使用两个索引定位一个元素",
            "能区分按行统计与按列统计",
            "能估算嵌套循环的大致执行次数"
        ]),
        thinking("想一想", "如果一个二维列表有 100 行、每行 200 列，最内层语句会执行多少次？如果再增加一层循环，次数会怎样变化？")
    ]
);
section.objectives = [
    "能够使用嵌套 for 循环遍历二维列表，理解外层循环控制行、内层循环控制列的执行关系。",
    "能够通过行索引和列索引访问、查找和更新二维数据，并完成按行或按列的求和、平均值等统计任务。",
    "能够估算多层循环的执行次数，识别不必要的嵌套，并根据数据规模判断循环结构是否清晰合理。"
];

section.outcomes = ["能够使用嵌套循环遍历二维数据、完成行列统计，并估算循环规模。"];
export const py_02_11 = section;
export default section;
