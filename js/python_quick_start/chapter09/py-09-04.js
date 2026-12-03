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


export const py_09_04 = lesson(
            "py-09-04",

            "try / except",

            "让程序面对可以预期的异常。",

            [

                paragraph(
                    "如果一个错误属于程序运行过程中可以预期的情况，那么我们可以使用 try / except 对它进行处理。"
                ),

                code(
                    `try:
    number = int("hello")
except ValueError:
    print("这不是一个有效的数字。")`,
                    "捕获 ValueError"
                ),

                paragraph(
                    "异常处理最重要的原则之一是：**捕获你真正知道如何处理的异常。**"
                ),

                code(
                    `try:
    number = int("hello")
except ValueError:
    print("输入格式不正确。")`,
                    "推荐：明确捕获"
                ),

                code(
                    `try:
    number = int("hello")
except Exception:
    print("发生错误。")`,
                    "不要滥用 Exception"
                ),

                diagram(
                    "try / except",
                    `
                    <div class="try-except-diagram">

                        <div class="try-block">
                            <strong>try</strong>
                            <span>尝试执行可能失败的代码</span>
                        </div>

                        <div class="try-arrow">↓</div>

                        <div class="try-branch">

                            <div class="try-success">
                                <strong>没有异常</strong>
                                <span>继续执行</span>
                            </div>

                            <div class="try-error">
                                <strong>发生异常</strong>
                                <span>进入 except</span>
                            </div>

                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 67：安全转换",
                    "编写一个函数，将字符串转换成整数。如果转换失败，返回 None。"
                ),

                practice(
                    "练习 68：安全除法",
                    "编写一个函数执行除法。当除数为 0 时，返回一个合理结果或提示。"
                ),

                thinking(
                    "为什么不应该捕获所有异常？",
                    "如果把所有错误都吞掉，真正的程序 Bug 也会被隐藏。异常处理应该解决“已知且可处理的问题”，而不是让所有错误消失。"
                )

            ]
        );


py_09_04.outcomes = [
    "使用 try/except 捕获指定异常并处理可恢复的问题",
    "避免用宽泛异常捕获掩盖未知程序缺陷"
];


export default py_09_04;
