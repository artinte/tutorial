/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 09
   数学、随机、统计：不要自己实现基础工具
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

export const py_07_09 = lesson(
            "py-07-09",

            "数学、随机、统计：不要自己实现基础工具",

            "理解 math、random、statistics 的共同意义：标准库已经为大量通用计算提供了可靠实现。",

            [

                paragraph(
                    "math、random 和 statistics 看起来是三个不同模块，但从更高层看，它们都属于“通用计算工具”。"
                ),

                code(
                    `import math

print(math.sqrt(25))
print(math.floor(3.8))
print(math.ceil(3.2))
print(math.pi)`,
                    "math：数学工具"
                ),

                code(
                    `import statistics

numbers = [10, 20, 30, 40, 50]

print(statistics.mean(numbers))
print(statistics.median(numbers))`,
                    "statistics：统计工具"
                ),

                code(
                    `import random

items = ["A", "B", "C", "D"]

print(random.choice(items))`,
                    "random：随机工具"
                ),

                paragraph(
                    "这里最值得注意的不是记住 sqrt、floor、ceil、mean、median、choice 这些名字，而是理解：标准库已经把大量常见问题包装成可以直接使用的工具。"
                ),

                callout(
                    "一个程序员的习惯",
                    "当你准备自己实现一个数学算法、随机抽样算法或者统计计算时，先问一句：Python 标准库是否已经提供了成熟工具？"
                ),

                practice(
                    "练习 64：成绩报告",
                    "使用 statistics 对一组成绩计算平均值和中位数，再输出最高分和最低分。"
                ),

                practice(
                    "练习 65：随机模拟",
                    "模拟抛硬币 1000 次，统计正面和反面分别出现多少次。"
                )

            ]
        );

py_07_09.outcomes = [
    "使用 math 完成常见数学计算，使用 random 生成随机数或抽样，并用 statistics 计算描述性统计量。",
    "区分随机模拟与安全随机数需求，避免将 random 用于密码或令牌生成。"
];

export default py_07_09;
