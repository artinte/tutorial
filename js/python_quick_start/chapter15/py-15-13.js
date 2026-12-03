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


export const py_15_13 = lesson(
            "py-15-13",

            "Python Quick Start 完成之后",

            "这不是 Python 的终点，而是正式进入 Python 世界的起点。",

            [

                diagram(
                    "下一阶段路线",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            Python Web
                            <small>FastAPI / Django</small>
                        </div>

                        <div class="diagram-node">
                            数据分析
                            <small>Pandas / Jupyter</small>
                        </div>

                        <div class="diagram-node">
                            机器学习
                            <small>Scikit-learn</small>
                        </div>

                        <div class="diagram-node">
                            深度学习
                            <small>PyTorch</small>
                        </div>

                        <div class="diagram-node">
                            自动化
                            <small>CLI / Scheduler</small>
                        </div>

                        <div class="diagram-node">
                            工程开发
                            <small>Package / API / Testing</small>
                        </div>

                    </div>
                    `
                ),

                checklist([
                    "能够独立阅读 Python 程序",
                    "能够编写中等规模 Python 程序",
                    "理解模块和 Package",
                    "能够处理文件和真实数据",
                    "能够调试程序",
                    "理解面向对象和组合",
                    "理解迭代器和生成器",
                    "理解基本设计模式和架构",
                    "能够编写自动化程序",
                    "能够使用 NumPy 进行数值计算",
                    "能够使用 Matplotlib 观察数据",
                    "理解机器学习中的 X 和 y",
                    "知道如何继续学习 Python 生态"
                ]),

                paragraph(
                    "如果你能够完成前面章节的大部分实践，那么你已经不再只是“学过 Python”。你已经具备了继续进入软件开发、数据科学、机器学习和深度学习的基础。"
                ),

                callout(
                    "下一站",

                    "如果你的目标是 AI，可以继续进入机器学习与深度学习；如果你的目标是软件开发，可以进入 FastAPI、数据库、Web、异步编程和工程化；如果你的目标是数据分析，可以进入 Pandas、Jupyter 和统计分析。"
                ),

                paragraph(
                    "Python Quick Start 到这里结束。真正的学习，从这里开始。"
                )
            ]
        );


py_15_13.outcomes = [
    "总结 Python 工程实践的核心能力并规划下一步学习",
    "根据软件工程、自动化、数据科学或 AI 方向制定后续学习路线"
];


export default py_15_13;
