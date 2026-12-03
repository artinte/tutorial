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


export const py_09_11 = lesson(
            "py-09-11",

            "断点与 pdb",

            "从 print 调试进入真正的交互式调试。",

            [

                paragraph(
                    "当程序很小时，print 已经足够。但当程序有几十个函数、多个模块和复杂的数据流时，到处写 print 会变得非常混乱。"
                ),

                paragraph(
                    "Python 标准库提供了 pdb，这是一个交互式调试器。它可以让程序在指定位置暂停，然后检查变量、继续执行或者逐步运行。"
                ),

                code(
                    `import pdb


def calculate(a, b):

    result = a + b

    pdb.set_trace()

    return result


print(calculate(10, 20))`,
                    "进入 pdb"
                ),

                concepts([
                    "断点：让程序暂停在指定位置",
                    "查看变量：检查当前状态",
                    "单步执行：一步一步观察程序",
                    "继续运行：离开当前断点继续执行",
                    "调试器：帮助开发者观察程序运行过程"
                ]),

                diagram(
                    "调试器的视角",
                    `
                    <div class="debugger-view">

                        <div class="debugger-code">
                            <div>line 10</div>
                            <div>line 11</div>
                            <div class="current-line">→ line 12</div>
                            <div>line 13</div>
                            <div>line 14</div>
                        </div>

                        <div class="debugger-panel">
                            <strong>Variables</strong>
                            <span>a = 10</span>
                            <span>b = 20</span>
                            <span>result = 30</span>
                        </div>

                    </div>
                    `
                ),

                note(
                    "IDE 中的调试器",
                    "PyCharm、VS Code 等开发工具通常提供图形化断点和变量查看界面。它们本质上是在帮助你完成与 pdb 类似的调试工作。"
                ),

                practice(
                    "练习 78：断点调试",
                    "给一个包含多个函数调用的程序设置断点，观察变量在不同函数中的变化。"
                ),

                thinking(
                    "为什么断点比大量 print 更好？",
                    "因为断点允许你在程序运行过程中动态观察状态，而不需要为了调试永久修改代码。"
                )

            ]
        );


py_09_11.outcomes = [
    "使用断点逐步执行代码并检查局部变量",
    "使用 pdb 的常用命令控制程序执行"
];


export default py_09_11;
