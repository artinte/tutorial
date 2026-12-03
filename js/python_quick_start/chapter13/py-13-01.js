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


export const py_13_01 = lesson(
            "py-13-01",

            "自动化到底是什么？",

            "自动化并不是“让 Python 帮我执行一个命令”，而是把原本需要人反复判断和执行的工作，变成一个可以稳定重复运行的流程。",

            [

                paragraph(
                    "很多初学者第一次接触自动化时，会想到批量改文件名、移动图片或者生成一个 CSV。这些确实属于自动化，但真正有价值的自动化程序往往比一个简单脚本复杂得多。"
                ),

                paragraph(
                    "一个真实任务通常不是一个动作，而是一条流水线：发现任务、读取输入、验证数据、执行处理、保存结果、记录状态、处理异常，最后还要能够再次运行。"
                ),

                diagram(
                    "从脚本到自动化系统",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            人工操作
                            <small>重复、容易出错</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Python 脚本
                            <small>自动执行一个任务</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            自动化流水线
                            <small>多个任务连续执行</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            自动化系统
                            <small>配置、日志、异常、恢复</small>
                        </div>

                    </div>
                    `,

                    "自动化的难点通常不是“怎么执行”，而是“怎么让它长期稳定地执行”。"
                ),

                concepts([
                    "自动化的核心是减少重复的人类决策",
                    "自动化程序必须考虑输入是否正确",
                    "自动化程序必须考虑任务失败",
                    "自动化程序应该可以重复运行",
                    "真正的工程自动化需要状态、日志和错误处理"
                ]),

                thinking(
                    "思考",

                    "如果一个程序第一次运行成功，但是第二次运行会把第一次生成的文件再次处理一遍，那么它算不算一个可靠的自动化程序？"
                )
            ]
        );


py_13_01.outcomes = [
    "解释一次性脚本与自动化系统在流程、状态和可靠性方面的区别",
    "把一个重复性任务拆解为输入、判断、处理、输出和记录等阶段"
];


export default py_13_01;
