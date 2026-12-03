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


export const py_15_07 = lesson(
            "py-15-07",

            "Python 与数据科学",

            "进入另一条非常重要的 Python 路线。",

            [

                diagram(
                    "数据科学路线",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Python
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            NumPy
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Pandas
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Matplotlib
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            数据分析
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "第 14 章已经系统学习 NumPy 和 Matplotlib。下一步可以进入 Pandas，学习 DataFrame、数据清洗、分组统计、连接和时间序列等内容。"
                ),

                paragraph(
                    "这条路线非常适合需要处理真实表格数据、业务数据和实验数据的人。"
                ),

                concepts([
                    "NumPy：数值计算",
                    "Pandas：表格数据",
                    "Matplotlib：可视化",
                    "Jupyter：交互式分析",
                    "数据清洗：把真实数据变成可分析的数据"
                ])
            ]
        );


py_15_07.outcomes = [
    "说明 Python 在数据分析流程中的角色及常见工具",
    "为一个数据分析任务描述数据获取、清洗、分析和呈现步骤"
];


export default py_15_07;
