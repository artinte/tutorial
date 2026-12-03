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


export const py_09_01 = lesson(
            "py-09-01",

            "程序为什么会出错？",

            "先建立正确的错误观：Bug 不是异常情况，而是软件开发的一部分。",

            [

                paragraph(
                    "初学编程时，人很容易把错误理解成“我写错了，所以程序坏了”。但在真实软件开发中，错误是程序开发过程中的正常组成部分。"
                ),

                paragraph(
                    "程序可能面对错误的输入、缺失的文件、网络问题、数据格式变化、第三方服务异常，甚至开发者自己的逻辑错误。"
                ),

                diagram(
                    "程序运行中的错误来源",
                    `
                    <div class="error-source-diagram">

                        <div class="error-source">
                            <strong>代码错误</strong>
                            <span>Syntax / Logic</span>
                        </div>

                        <div class="error-source">
                            <strong>输入错误</strong>
                            <span>用户 / 数据</span>
                        </div>

                        <div class="error-source">
                            <strong>环境错误</strong>
                            <span>文件 / 权限 / 系统</span>
                        </div>

                        <div class="error-source">
                            <strong>外部错误</strong>
                            <span>网络 / 服务 / API</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "因此专业程序员并不是“不犯错误的人”，而是能够快速判断错误性质、定位原因，并决定应该修复、处理还是让错误继续暴露的人。"
                ),

                callout(
                    "一个重要转变",
                    "不要把“程序报错”理解成失败。报错本身就是程序提供的信息。真正的问题是：你有没有能力读懂它。"
                ),

                concepts([
                    "语法错误：代码无法被 Python 正确解析",
                    "运行时异常：程序运行过程中出现异常情况",
                    "逻辑错误：程序运行了，但结果不正确",
                    "环境错误：程序依赖的文件、权限或系统条件不存在",
                    "外部错误：网络、服务或其他程序出现问题"
                ]),

                practice(
                    "练习 63：错误分类",
                    "分别举一个 SyntaxError、运行时异常和逻辑错误的例子，并解释三者有什么不同。"
                )

            ]
        );


py_09_01.outcomes = [
    "识别程序中输入、环境、逻辑和外部依赖等常见错误来源",
    "区分可预期错误与需要修复的程序缺陷"
];


export default py_09_01;
