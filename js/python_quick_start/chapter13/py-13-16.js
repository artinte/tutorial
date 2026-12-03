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


export const py_13_16 = lesson(
            "py-13-16",

            "本章总结：从脚本到自动化系统",

            "自动化真正训练的是把 Python 知识组合成解决现实问题的能力。",

            [

                paragraph(
                    "到了这里，你应该已经能够明显感觉到：Python 的价值并不只是某个函数、某个语法或者某个库。真正重要的是把这些基础能力组合起来。"
                ),

                diagram(
                    "Python 自动化能力树",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            Python 基础
                            <small>变量 / 函数 / 循环</small>
                        </div>

                        <div class="diagram-node">
                            数据结构
                            <small>List / Dict / Set</small>
                        </div>

                        <div class="diagram-node">
                            文件与数据
                            <small>Path / CSV / JSON</small>
                        </div>

                        <div class="diagram-node">
                            异常
                            <small>失败处理</small>
                        </div>

                        <div class="diagram-node">
                            迭代器
                            <small>数据流</small>
                        </div>

                        <div class="diagram-node">
                            OOP
                            <small>组织复杂程序</small>
                        </div>

                        <div class="diagram-node">
                            设计模式
                            <small>控制复杂度</small>
                        </div>

                        <div class="diagram-node">
                            自动化
                            <small>解决真实问题</small>
                        </div>

                    </div>
                    `
                ),

                checklist([
                    "能够递归扫描文件系统",
                    "能够批量处理文件和数据",
                    "能够使用 JSON 管理配置",
                    "能够使用 logging 记录运行过程",
                    "能够设计异常处理和错误隔离",
                    "理解任务流水线",
                    "理解幂等性和重复运行",
                    "能够编写 CLI 工具",
                    "知道什么时候考虑并发",
                    "能够设计一个完整的自动化项目"
                ]),

                callout(
                    "下一步",

                    "如果你已经能够独立完成本章综合项目，那么你已经不再只是“会写 Python 语法”。下一步可以开始把 Python 用到真正的数据分析、机器学习和深度学习任务中。"
                ),

                paragraph(
                    "尤其值得注意的是：在机器学习和深度学习项目中，模型训练往往只是整个系统的一部分。数据读取、清洗、转换、批处理、缓存、预加载和训练流水线，同样需要扎实的 Python 工程能力。"
                ),

                paragraph(
                    "这也正是前面第 11 章迭代器、生成器、数据管道，以及本章自动化实践最终汇合的地方。"
                )
            ]
        );


py_13_16.outcomes = [
    "总结从脚本到自动化系统所需的核心工程能力",
    "制定下一步扩展自动化项目的模块边界与改进计划"
];


export default py_13_16;
