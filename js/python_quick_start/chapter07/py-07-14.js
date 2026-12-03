/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 14
   标准库与第三方库有什么区别？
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

export const py_07_14 = lesson(
            "py-07-14",

            "标准库与第三方库有什么区别？",

            "理解 Python 生态的边界：什么时候用标准库，什么时候安装第三方包？",

            [

                paragraph(
                    "Python 世界里有大量第三方库，例如 requests、numpy、pandas、FastAPI 等。它们和标准库的一个重要区别是：通常需要通过包管理工具额外安装。"
                ),

                diagram(
                    "Python 工具生态",
                    `
                    <div class="python-ecosystem">

                        <div class="ecosystem-layer">
                            <strong>你的项目</strong>
                            <span>业务代码</span>
                        </div>

                        <div class="ecosystem-connector">↓</div>

                        <div class="ecosystem-columns">

                            <div class="ecosystem-column standard">
                                <strong>标准库</strong>
                                <span>Python 自带</span>
                                <small>pathlib</small>
                                <small>json</small>
                                <small>datetime</small>
                                <small>re</small>
                            </div>

                            <div class="ecosystem-column third">
                                <strong>第三方库</strong>
                                <span>额外安装</span>
                                <small>requests</small>
                                <small>numpy</small>
                                <small>pandas</small>
                                <small>FastAPI</small>
                            </div>

                        </div>

                        <div class="ecosystem-connector">↓</div>

                        <div class="ecosystem-layer">
                            <strong>Python 运行环境</strong>
                            <span>解释器 + 操作系统</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "例如，如果只需要读取 JSON，通常没有必要安装第三方 JSON 库，因为 Python 标准库已经提供 json 模块。"
                ),

                paragraph(
                    "但如果要进行大型矩阵计算、数据分析或者 Web 开发，第三方生态可能会提供远比标准库更专业的工具。"
                ),

                concepts([
                    "标准库：优先解决通用基础问题",
                    "第三方库：提供更专业、更丰富的能力",
                    "不要为了简单任务随意增加依赖",
                    "也不要为了避免依赖而重复造轮子",
                    "选择工具时要考虑功能、成熟度和项目需求"
                ]),

                thinking(
                    "什么时候应该安装第三方库？",
                    "当标准库无法很好解决问题，或者专业领域已经存在成熟生态时，使用第三方库通常更合理。"
                ),

                practice(
                    "练习 72：工具选择",
                    "分别思考：读取 JSON、矩阵运算、数据分析、Web API、路径处理。哪些问题标准库已经很好地覆盖？哪些通常会使用第三方库？"
                )

            ]
        );

py_07_14.outcomes = [
    "解释标准库、第三方包和项目内部模块的差异。",
    "根据功能覆盖、依赖成本和部署要求，判断何时使用标准库、何时引入第三方包。"
];

export default py_07_14;
