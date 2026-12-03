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


export const py_13_07 = lesson(
            "py-13-07",

            "任务流水线：把多个步骤连接起来",

            "自动化真正强大的地方在于把多个简单操作组合成一个稳定的处理流程。",

            [

                paragraph(
                    "一个完整的数据处理任务通常包含多个阶段。例如：扫描文件 → 读取 → 清洗 → 分析 → 保存 → 归档。"
                ),

                diagram(
                    "自动化流水线",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Scan
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Load
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Validate
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Process
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Export
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Archive
                        </div>

                    </div>
                    `
                ),

                code(
                    `def scan():
    return ...


def load(files):
    return ...


def validate(data):
    return ...


def process(data):
    return ...


def export_result(result):
    ...


def archive(files):
    ...


files = scan()

data = load(files)

validate(data)

result = process(data)

export_result(result)

archive(files)`,
                    "最基本的任务流水线"
                ),

                paragraph(
                    "当每一步都有清晰的职责时，程序就开始具备架构。后面第 12 章学习的职责分离、组合、依赖注入，在这里会真正发挥作用。"
                ),

                practice(
                    "项目练习 90：设计数据处理 Pipeline",

                    "设计一个由多个步骤组成的数据处理流水线。每个步骤使用独立函数完成，主程序负责组织流程。"
                )
            ]
        );


py_13_07.outcomes = [
    "把多个处理步骤组织为具有明确输入输出的流水线",
    "为流水线设计步骤顺序、结果传递和失败隔离策略"
];


export default py_13_07;
