/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 13
   标准库的“地图”：现在应该认识哪些模块？
========================================================= */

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

export const py_07_13 = lesson(
            "py-07-13",

            "标准库的“地图”：现在应该认识哪些模块？",

            "不要求全部学习，但要知道标准库大致覆盖哪些领域。",

            [

                paragraph(
                    "到这里，你不需要把标准库全部学完。实际上，标准库本身非常庞大。当前阶段更重要的是建立一张可以不断扩展的地图。"
                ),

                diagram(
                    "Python 标准库地图",
                    `
                    <div class="stdlib-overview">

                        <div class="stdlib-overview-group">
                            <div class="overview-title">文件与系统</div>
                            <span>pathlib</span>
                            <span>os</span>
                            <span>sys</span>
                            <span>shutil</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">数据格式</div>
                            <span>json</span>
                            <span>csv</span>
                            <span>configparser</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">日期与时间</div>
                            <span>datetime</span>
                            <span>zoneinfo</span>
                            <span>time</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">数据结构</div>
                            <span>collections</span>
                            <span>heapq</span>
                            <span>bisect</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">文本处理</div>
                            <span>re</span>
                            <span>textwrap</span>
                            <span>string</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">计算</div>
                            <span>math</span>
                            <span>statistics</span>
                            <span>decimal</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">迭代与函数</div>
                            <span>itertools</span>
                            <span>functools</span>
                            <span>operator</span>
                        </div>

                        <div class="stdlib-overview-group">
                            <div class="overview-title">网络与并发</div>
                            <span>urllib</span>
                            <span>socket</span>
                            <span>asyncio</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "这张地图不是考试范围。它更像一张城市地图：你不需要记住每一条街，但以后遇到问题时，你知道应该去哪个区域寻找答案。"
                ),

                concepts([
                    "pathlib：路径与文件系统",
                    "os：操作系统接口",
                    "sys：Python 运行环境",
                    "json / csv：数据交换",
                    "datetime / zoneinfo：时间",
                    "collections：常见数据结构",
                    "re：文本模式匹配",
                    "math / statistics：数学与统计",
                    "itertools / functools：通用计算模式",
                    "urllib / socket：网络基础",
                    "asyncio：异步程序"
                ]),

                note(
                    "以后继续扩展",
                    "当你学习 Web、数据分析、自动化、网络编程或并发编程时，会不断遇到新的标准库模块。现在只需要知道它们存在，以及大概属于哪个领域。"
                ),

                practice(
                    "练习 71：建立自己的标准库地图",
                    "选择 10 个标准库模块，为每个模块写一句“它主要解决什么问题”。"
                )

            ]
        );

py_07_13.outcomes = [
    "按功能领域归纳常见标准库模块，并在遇到新需求时提出合理的查找方向。",
    "从标准库模块地图中选择适合的候选工具，而不是把模块清单当作需要背诵的内容。"
];

export default py_07_13;
