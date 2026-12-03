/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-03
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

export const py_05_03 =         lesson(
            "py-05-03",

            "字符串格式化与 f-string",

            "掌握现代 Python 中最常用的字符串格式化方式。",

            [

                paragraph(
                    "程序经常需要把变量插入到字符串中。例如生成用户欢迎语、日志、报告和提示信息。"
                ),

                code(
                    `name = "Alice"
age = 18

print("姓名：", name)
print("年龄：", age)`,
                    "基础拼接"
                ),

                paragraph(
                    "可以使用 + 连接字符串，但变量较多时会越来越难读。"
                ),

                code(
                    `name = "Alice"
city = "Beijing"
language = "Python"

message = (
    "姓名：" + name +
    "，城市：" + city +
    "，语言：" + language
)

print(message)`,
                    "字符串拼接"
                ),

                paragraph(
                    "Python 推荐使用 f-string。只需要在字符串前加 f，然后在大括号中放入变量或表达式。"
                ),

                code(
                    `name = "Alice"
age = 18

message = f"我是 {name}，今年 {age} 岁。"

print(message)`,
                    "f-string"
                ),

                paragraph(
                    "大括号里面不仅可以放变量，也可以放表达式。"
                ),

                code(
                    `price = 299
quantity = 3

message = f"总价：{price * quantity} 元"

print(message)`,
                    "f-string 表达式"
                ),

                paragraph(
                    "数字还可以进行格式控制。例如保留两位小数。"
                ),

                code(
                    `price = 19.9999

print(f"{price:.2f}")`,
                    "数字格式化"
                ),

                paragraph(
                    "百分比也可以使用格式说明符。"
                ),

                code(
                    `rate = 0.856

print(f"{rate:.1%}")`,
                    "百分比格式化"
                ),

                paragraph(
                    "f-string 在生成日志、报告、调试信息时非常方便。"
                ),

                code(
                    `name = "Alice"
score = 95
rank = 3

print(
    f"学生 {name} 的成绩是 {score} 分，"
    f"排名第 {rank} 名。"
)`,
                    "生成报告"
                ),

                practice(
                    "练习 46：个人信息",
                    "使用 f-string 输出一个格式完整的个人信息。",
                    `name = "Tom"
age = 16
city = "Taipei"
score = 92

# 输出：
# Tom，16 岁，来自 Taipei，成绩 92 分。
`
                ),

                practice(
                    "练习 47：商品价格",
                    "使用 f-string 计算商品总价，并保留两位小数。",
                    `name = "Keyboard"
price = 299.5
quantity = 3

# 在这里完成代码
`
                ),

                concepts([
                    "f-string 是现代 Python 推荐的字符串格式化方式",
                    "变量可以直接放入 {}",
                    "{} 中可以写表达式",
                    "可以使用格式说明符控制数字显示",
                    "f-string 非常适合生成报告和日志"
                ])
            ]
        );

py_05_03.outcomes = [
    "能使用 f-string 将变量和表达式嵌入文本",
    "能使用格式说明符控制小数位数、对齐和数字显示",
    "能用 f-string 生成包含多项数据的可读报告"
];

export default py_05_03;
