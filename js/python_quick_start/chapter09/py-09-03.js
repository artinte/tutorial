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


export const py_09_03 = lesson(
            "py-09-03",

            "如何阅读 traceback",

            "不要只看最后一行。学习从 traceback 反向定位问题。",

            [

                paragraph(
                    "第一次看到 traceback 时，它可能看起来像一大段难懂的信息。实际上 traceback 是 Python 给开发者提供的一条“错误路线图”。"
                ),

                code(
                    `def calculate():
    numbers = [10, 20, 30]
    return numbers[10]


def main():
    return calculate()


main()`,
                    "观察 traceback"
                ),

                paragraph(
                    "traceback 通常会告诉你：调用链经过了哪些函数、错误发生在哪个文件和哪一行，以及最后发生了什么异常。"
                ),

                diagram(
                    "Traceback 的阅读方向",
                    `
                    <div class="traceback-diagram">

                        <div class="traceback-step">
                            <strong>main()</strong>
                            <span>调用 calculate()</span>
                        </div>

                        <div class="traceback-arrow">↓</div>

                        <div class="traceback-step">
                            <strong>calculate()</strong>
                            <span>访问列表</span>
                        </div>

                        <div class="traceback-arrow">↓</div>

                        <div class="traceback-step highlight">
                            <strong>numbers[10]</strong>
                            <span>真正出错的位置</span>
                        </div>

                        <div class="traceback-arrow">↓</div>

                        <div class="traceback-error">
                            <strong>IndexError</strong>
                            <span>最终异常类型</span>
                        </div>

                    </div>
                    `
                ),

                callout(
                    "阅读 traceback 的方法",
                    "先找到最后一行的异常类型，再向上看最后一个属于你自己代码的文件和行号，最后沿着调用链理解程序为什么走到了那里。"
                ),

                concepts([
                    "异常类型",
                    "异常消息",
                    "文件名",
                    "行号",
                    "函数调用链",
                    "最后一个属于自己代码的位置"
                ]),

                practice(
                    "练习 66：Traceback 阅读器",
                    "运行一个包含三层函数调用的错误程序，不修改代码，先只根据 traceback 找出最终错误发生在哪一行。"
                ),

                thinking(
                    "为什么不要直接看第一行？",
                    "调用链可能非常长。真正需要重点关注的是异常最终发生的位置，以及程序为什么会走到那里。"
                )

            ]
        );


py_09_03.outcomes = [
    "从 traceback 中定位异常类型、错误消息和最相关的代码行",
    "沿调用栈回溯函数调用关系并构造最小复现"
];


export default py_09_03;
