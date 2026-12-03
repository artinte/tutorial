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


export const py_09_05 = lesson(
            "py-09-05",

            "else 与 finally",

            "理解完整的异常处理结构。",

            [

                paragraph(
                    "try / except 还可以配合 else 和 finally。它们分别表达不同的程序语义。"
                ),

                code(
                    `try:
    number = int("123")

except ValueError:
    print("转换失败")

else:
    print("转换成功：", number)`,
                    "else"
                ),

                code(
                    `file = None

try:
    file = open(
        "data.txt",
        encoding="utf-8"
    )

    content = file.read()

except FileNotFoundError:
    print("文件不存在")

finally:
    if file is not None:
        file.close()`,
                    "finally"
                ),

                diagram(
                    "完整异常流程",
                    `
                    <div class="exception-flow">

                        <div class="exception-flow-block">
                            <strong>try</strong>
                            <span>执行可能失败的代码</span>
                        </div>

                        <div class="exception-flow-arrow">↓</div>

                        <div class="exception-flow-branches">

                            <div>
                                <strong>异常</strong>
                                <span>except</span>
                            </div>

                            <div>
                                <strong>成功</strong>
                                <span>else</span>
                            </div>

                        </div>

                        <div class="exception-flow-arrow">↓</div>

                        <div class="exception-flow-finally">
                            <strong>finally</strong>
                            <span>无论如何都执行</span>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "try：尝试执行",
                    "except：处理指定异常",
                    "else：没有异常时执行",
                    "finally：无论是否异常都执行"
                ]),

                paragraph(
                    "实际开发中，with 通常比手动 finally 关闭文件更清晰。但理解 finally 依然非常重要，因为它体现了资源清理的思想。"
                ),

                practice(
                    "练习 69：文件处理",
                    "设计一个程序读取文件：文件存在时处理内容，不存在时提示错误，并思考哪些清理工作应该放在 finally。"
                )

            ]
        );


py_09_05.outcomes = [
    "正确使用 else 表达成功路径并用 finally 执行清理操作",
    "判断文件等资源应在哪个阶段关闭或释放"
];


export default py_09_05;
