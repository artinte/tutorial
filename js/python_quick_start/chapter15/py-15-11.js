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


export const py_15_11 = lesson(
            "py-15-11",

            "AI 时代，Python 学习方式也在改变",

            "AI 可以帮助你写代码，但不能替代程序设计能力。",

            [

                paragraph(
                    "现在使用 Python 开发时，你很可能会使用 AI 辅助编程。AI 可以生成代码、解释错误、重构函数、编写测试甚至帮助设计项目结构。"
                ),

                paragraph(
                    "但这并不意味着 Python 基础不重要。恰恰相反，当代码越来越容易生成时，理解代码为什么这样设计会越来越重要。"
                ),

                concepts([
                    "能够阅读代码",
                    "能够判断代码是否正确",
                    "能够描述需求",
                    "能够拆解问题",
                    "能够验证 AI 生成的结果",
                    "能够定位错误",
                    "能够进行架构决策"
                ]),

                callout(
                    "重要能力",

                    "未来真正有价值的能力，不是“能不能让 AI 写出 100 行 Python”，而是“能不能准确告诉 AI 要解决什么问题，并判断它写出来的东西是否可靠”。"
                ),

                thinking(
                    "最后一个思考",

                    "如果 AI 可以在几秒钟内生成一个函数，那么你真正应该学习的是什么？"
                )
            ]
        );


py_15_11.outcomes = [
    "评估 AI 辅助编程生成代码的正确性与安全性",
    "使用测试、文档和代码审查验证 AI 生成的实现"
];


export default py_15_11;
