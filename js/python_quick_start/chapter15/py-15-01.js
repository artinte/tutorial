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


export const py_15_01 = lesson(
            "py-15-01",

            "Python 到底能做什么？",

            "不要把 Python 理解成一门只会写脚本的语言。",

            [

                paragraph(
                    "经过前面的学习，你已经接触了 Python 很多不同的能力。但如果把这些内容全部放在一起，你可能会产生一个新的问题：Python 到底是一门什么样的语言？"
                ),

                diagram(
                    "Python 能力地图",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            软件开发
                            <small>CLI / Web / Backend</small>
                        </div>

                        <div class="diagram-node">
                            自动化
                            <small>文件 / 数据 / 任务</small>
                        </div>

                        <div class="diagram-node">
                            数据科学
                            <small>NumPy / Pandas</small>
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
                            工具开发
                            <small>API / CLI / Package</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "Python 的强大之处并不是语言本身拥有无穷多功能，而是它拥有非常庞大的生态系统。Python 本身负责提供一套优秀的语言基础，而不同领域的第三方库负责把这些能力扩展到现实世界。"
                ),

                callout(
                    "重要",

                    "真正的 Python 开发者不可能记住所有库的所有 API。更重要的能力是：知道问题属于什么领域，知道应该寻找什么工具，并且能够阅读文档和源码。"
                ),

                thinking(
                    "思考",

                    "如果一个问题你从来没有解决过，但你知道它大概属于“HTTP 请求”“图像处理”或者“数据分析”，这是否已经是一种编程能力？"
                )
            ]
        );


py_15_01.outcomes = [
    "列举 Python 在软件开发、自动化、数据科学和 AI 中的常见应用方向",
    "根据目标任务选择适合的 Python 技术路线并说明理由"
];


export default py_15_01;
