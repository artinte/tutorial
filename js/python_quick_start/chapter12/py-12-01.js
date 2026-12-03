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


export const py_12_01 = lesson(
            "py-12-01",
            "当程序开始变复杂",
            "理解为什么需要软件设计。",
            [

                paragraph(
                    "前面的章节里，我们已经学会了函数、数据结构、模块、对象、组合和数据管道。对于几十行或者几百行的程序，这些知识通常已经足够。"
                ),

                paragraph(
                    "但真实项目可能拥有几十个模块、几百个函数、几十个类。此时真正困难的问题不再是“Python 语法怎么写”，而是“代码应该放在哪里”。"
                ),

                code(
                    `def create_user():
    ...


def save_user():
    ...


def send_email():
    ...


def create_order():
    ...


def pay_order():
    ...


def generate_report():
    ...


def send_sms():
    ...


def export_pdf():
    ...`,
                    "功能越来越多"
                ),

                paragraph(
                    "如果所有功能都堆在一个文件中，代码很快就会变得难以理解。修改一个功能，还可能意外影响另外几个功能。"
                ),

                diagram(
                    "程序复杂度增长",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>小程序</strong>
                            <span>几个函数</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>中型程序</strong>
                            <span>多个模块</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>大型程序</strong>
                            <span>大量对象与依赖</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>架构问题</strong>
                            <span>谁负责什么？</span>
                        </div>
                    </div>
                    `,
                    "程序越大，结构本身就越重要。"
                ),

                callout(
                    "本章的核心问题",
                    "我们不是为了学习几个漂亮的 class，而是要学习如何让越来越复杂的程序依然可以理解、修改和扩展。"
                ),

                thinking(
                    "思考",
                    "如果一个函数同时负责读取数据库、计算业务逻辑、发送邮件和生成 HTML，它出了问题，你会从哪里开始排查？"
                )
            ]
        );


py_12_01.outcomes = [
    "解释程序规模增长后结构设计的重要性",
    "识别把过多职责集中在单一模块中的维护风险"
];


export default py_12_01;
