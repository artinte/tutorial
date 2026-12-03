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


export const py_12_11 = lesson(
            "py-12-11",
            "MVC：把应用分成不同职责",
            "从设计模式进入应用架构。",
            [

                paragraph(
                    "当程序继续变大，仅仅拆几个 class 可能仍然不够。我们还需要考虑整个应用的结构。"
                ),

                paragraph(
                    "MVC 是经典的应用架构思想之一：Model、View、Controller。"
                ),

                diagram(
                    "MVC",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>View</strong>
                                <span>界面</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Controller</strong>
                                <span>协调输入</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Model</strong>
                                <span>数据 / 业务</span>
                            </div>
                        </div>

                        <div class="diagram-arrow">↔</div>

                        <div class="diagram-box">
                            <strong>应用程序</strong>
                            <span>职责分离</span>
                        </div>
                    `,
                    "MVC 通过职责分离组织应用程序。"
                ),

                concepts([
                    "Model：数据和核心业务状态",
                    "View：展示信息",
                    "Controller：接收输入并协调流程",
                    "核心思想仍然是职责分离"
                ]),

                paragraph(
                    "MVC 并不是某种 Python 专属技术，而是一种可以迁移到很多语言和框架的架构思想。"
                ),

                thinking(
                    "思考",
                    "如果一个网页请求进入系统后，数据库查询、业务计算和 HTML 输出全部写在同一个函数中，会产生什么问题？"
                )
            ]
        );


py_12_11.outcomes = [
    "区分 MVC 中 Model、View 与 Controller 的职责",
    "将请求处理、业务状态和界面展示分配到合适部分"
];


export default py_12_11;
