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


export const py_09_16 = lesson(
            "py-09-16",

            "综合 Debug 项目：修复一个真正有问题的程序",

            "把 traceback、异常、日志、测试和调试思维全部组合起来。",

            [

                paragraph(
                    "最后不再学习新的语法，而是做一次真正的 Debug。下面的程序故意包含多个不同类型的问题。"
                ),

                code(
                    `import json


def load_scores(path):

    with open(path) as file:
        data = json.load(file)

    return data["scores"]


def average(scores):

    total = 0

    for score in scores:
        total += score

    return total / len(scores)


def main():

    scores = load_scores(
        "scores.json"
    )

    print(
        "平均分：",
        average(scores)
    )


main()`,
                    "Bug 程序"
                ),

                paragraph(
                    "现在不要立即修改。先问自己：这个程序有哪些潜在问题？"
                ),

                concepts([
                    "文件可能不存在",
                    "JSON 可能格式错误",
                    "scores 键可能不存在",
                    "scores 可能不是列表",
                    "scores 可能为空",
                    "成绩可能超出范围",
                    "数据类型可能不正确",
                    "程序没有日志",
                    "没有测试"
                ]),

                diagram(
                    "Debug 调查路线",
                    `
                    <div class="debug-investigation">

                        <div class="investigation-step">
                            <strong>① 复现</strong>
                            <span>准备输入数据</span>
                        </div>

                        <div class="investigation-step">
                            <strong>② 阅读 traceback</strong>
                            <span>确定第一处异常</span>
                        </div>

                        <div class="investigation-step">
                            <strong>③ 检查输入</strong>
                            <span>JSON 内容是否符合预期</span>
                        </div>

                        <div class="investigation-step">
                            <strong>④ 修复边界</strong>
                            <span>处理空数据和非法成绩</span>
                        </div>

                        <div class="investigation-step">
                            <strong>⑤ 加日志</strong>
                            <span>记录关键过程</span>
                        </div>

                        <div class="investigation-step">
                            <strong>⑥ 写测试</strong>
                            <span>防止 Bug 回归</span>
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 86：修复文件错误",
                    "让程序在 scores.json 不存在时给出清晰提示，而不是直接产生难以理解的 traceback。"
                ),

                practice(
                    "练习 87：修复数据错误",
                    "验证 scores 是否存在、是否为空，以及每个成绩是否处于 0～100。"
                ),

                practice(
                    "练习 88：增加自定义异常",
                    "创建 InvalidScoreError，让非法成绩拥有明确的异常类型。"
                ),

                practice(
                    "练习 89：增加 logging",
                    "记录程序开始读取文件、读取成功、开始计算以及出现错误等信息。"
                ),

                practice(
                    "练习 90：增加 unittest",
                    "为 average() 编写测试，包括正常数据、空列表以及非法成绩。"
                ),

                practice(
                    "练习 91：完整重构",
                    "将程序修改成一个更加可靠的成绩分析器，并保持 main() 简洁。"
                ),

                callout(
                    "真正的 Debug 能力",
                    "当你能够面对一个陌生程序，不慌张地复现问题、阅读 traceback、提出假设、验证假设、修改代码、增加测试，你就开始真正拥有 Debug 能力了。"
                ),

                checklist([
                    "我能区分 SyntaxError、运行时异常和逻辑错误",
                    "我能阅读 traceback",
                    "我知道如何使用 try / except",
                    "我理解 else 和 finally",
                    "我会使用 raise 主动报告错误",
                    "我知道什么时候可以使用自定义异常",
                    "我理解 assert 的用途",
                    "我知道 print 可以帮助观察程序状态",
                    "我知道如何使用 pdb / IDE 调试器",
                    "我知道 logging 和 print 的区别",
                    "我能识别常见逻辑 Bug",
                    "我知道测试为什么重要",
                    "我理解防御式编程",
                    "我能够系统地进行 Debug",
                    "我能够修复一个包含多个问题的真实程序"
                ]),

                note(
                    "下一章",
                    "下一章进入类与面向对象。你会开始学习如何把数据和操作这些数据的行为组织成自己的对象，从而构建更复杂的 Python 程序。"
                )

            ]
        );


py_09_16.outcomes = [
    "复现并定位综合项目中的多个独立 Bug",
    "修复异常处理、数据边界和逻辑问题并用测试验证回归"
];


export default py_09_16;
