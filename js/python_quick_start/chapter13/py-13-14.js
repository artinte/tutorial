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


export const py_13_14 = lesson(
            "py-13-14",

            "综合项目：自动化数据处理平台",

            "把本章以及前面章节的知识组合起来，完成一个真正具有工程结构的自动化项目。",

            [

                paragraph(
                    "现在开始本章最重要的项目。你将设计一个可以持续处理数据的小型自动化系统。"
                ),

                diagram(
                    "最终项目架构",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            CLI
                            <small>启动任务</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Config
                            <small>读取配置</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Scanner
                            <small>发现数据</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Pipeline
                            <small>处理数据</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Reporter
                            <small>生成结果</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "建议项目目录："
                ),

                code(
                    `automation_project/
│
├── main.py
├── config.json
│
├── pipeline/
│   ├── scanner.py
│   ├── loader.py
│   ├── processor.py
│   └── reporter.py
│
├── data/
│   ├── input/
│   └── output/
│
├── logs/
│
└── tests/
    └── test_processor.py`,
                    "项目结构",
                    "text"
                ),

                paragraph(
                    "这个项目不要求一次把所有内容写完。可以先完成最小版本，再逐步增加配置、日志、异常恢复、CLI、测试和并发。"
                ),

                concepts([
                    "Scanner：发现输入",
                    "Loader：读取数据",
                    "Processor：处理数据",
                    "Reporter：生成结果",
                    "Pipeline：组织流程",
                    "CLI：提供用户入口",
                    "Logger：记录执行过程"
                ]),

                practice(
                    "项目练习 95：完成自动化数据处理平台",

                    "任选一种现实数据作为输入，例如 CSV 成绩、商品数据、日志文件或文件目录。完成一个可以扫描数据、处理数据、生成结果、记录日志并通过 CLI 启动的自动化系统。"
                )
            ]
        );


py_13_14.outcomes = [
    "组织配置、扫描、处理、报告和日志模块完成自动化平台",
    "运行综合项目并检查成功、失败及重复运行场景"
];


export default py_13_14;
