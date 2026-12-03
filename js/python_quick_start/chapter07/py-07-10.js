/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 10
   datetime：时间不是一个数字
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

export const py_07_10 = lesson(
            "py-07-10",

            "datetime：时间不是一个数字",

            "时间处理看似简单，实际上包含日期、时间、时区、时间间隔等多个概念。",

            [

                paragraph(
                    "初学者经常把时间理解成一个数字，例如“2026 年 10 月 5 日”。但程序中的时间远不只是一个数字。它涉及日期、时刻、时间间隔、格式化以及时区等概念。"
                ),

                code(
                    `from datetime import datetime

now = datetime.now()

print(now)
print(now.year)
print(now.month)
print(now.day)`,
                    "当前日期和时间"
                ),

                code(
                    `from datetime import date, timedelta

today = date.today()

tomorrow = today + timedelta(days=1)

print("今天：", today)
print("明天：", tomorrow)`,
                    "日期与时间间隔"
                ),

                code(
                    `from datetime import datetime

text = "2026-10-05"

value = datetime.strptime(
    text,
    "%Y-%m-%d"
)

print(value)`,
                    "文本 → 日期时间"
                ),

                diagram(
                    "时间问题的几个维度",
                    `
                    <div class="datetime-diagram">

                        <div class="datetime-card">
                            <strong>date</strong>
                            <span>哪一天？</span>
                        </div>

                        <div class="datetime-card">
                            <strong>datetime</strong>
                            <span>哪一天的几点？</span>
                        </div>

                        <div class="datetime-card">
                            <strong>timedelta</strong>
                            <span>相差多长时间？</span>
                        </div>

                        <div class="datetime-card">
                            <strong>timezone</strong>
                            <span>在哪个时区？</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "当程序涉及国际化、服务器、数据库或者跨地区用户时，时间和时区会变得更加重要。这里先建立概念，不要求一次掌握所有时间 API。"
                ),

                practice(
                    "练习 66：日期计算",
                    "计算某个日期之后 30 天是哪一天。"
                ),

                practice(
                    "练习 67：日期解析",
                    "把字符串“2026-12-25”转换成日期对象，并计算距离今天还有多少天。"
                )

            ]
        );

py_07_10.outcomes = [
    "创建日期和时间对象，计算时间间隔，格式化时间，并理解带时区时间的基本意义。",
    "使用 datetime 解析或输出时间文本，并区分 naive 与 aware datetime。"
];

export default py_07_10;
