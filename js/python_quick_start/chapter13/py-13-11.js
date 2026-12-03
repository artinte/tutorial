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


export const py_13_11 = lesson(
            "py-13-11",

            "自动化程序的配置、状态与日志",

            "当程序越来越复杂时，需要开始区分配置、运行状态和执行结果。",

            [

                diagram(
                    "自动化系统的四类信息",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            Config
                            <small>程序应该怎么工作</small>
                        </div>

                        <div class="diagram-node">
                            Input
                            <small>程序需要处理什么</small>
                        </div>

                        <div class="diagram-node">
                            State
                            <small>程序处理到哪里</small>
                        </div>

                        <div class="diagram-node">
                            Output
                            <small>程序产生什么结果</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "这是从脚本进入系统设计的重要一步。"
                ),

                paragraph(
                    "配置不是输入数据，日志也不是输出数据，程序状态又和日志不同。把这些概念区分开，自动化程序才容易继续扩展。"
                ),

                concepts([
                    "Configuration：配置",
                    "Input：输入",
                    "State：状态",
                    "Output：输出",
                    "Log：执行记录"
                ]),

                thinking(
                    "架构问题",

                    "如果一个程序每天凌晨执行一次，你如何判断今天的任务是否已经成功完成？如果服务器在处理过程中突然断电呢？"
                )
            ]
        );


py_13_11.outcomes = [
    "区分配置、运行状态与日志各自承担的职责",
    "设计可持久化的任务状态，支持查看进度与处理结果"
];


export default py_13_11;
