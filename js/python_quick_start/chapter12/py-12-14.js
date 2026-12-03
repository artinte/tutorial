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


export const py_12_14 = lesson(
            "py-12-14",
            "设计模式不是背诵题",
            "学习什么时候应该使用模式，什么时候不应该使用。",
            [

                paragraph(
                    "设计模式最大的误区就是：看到一个模式，就想办法把程序套进去。"
                ),

                code(
                    `class User:

    def __init__(self, name):
        self.name = name`,
                    "简单问题"
                ),

                paragraph(
                    "如果一个程序只有一个 User 类，就没有必要为了“体现 Factory Pattern”而增加 UserFactory、UserBuilder、UserManager 等大量结构。"
                ),

                concepts([
                    "先发现问题，再考虑模式",
                    "先保证简单，再处理真正出现的复杂度",
                    "组合通常比深层继承更加灵活",
                    "依赖注入可以降低耦合",
                    "模式应该帮助理解代码，而不是增加理解成本"
                ]),

                diagram(
                    "模式的正确使用方式",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>遇到问题</strong>
                            <span>代码难以扩展</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>分析变化点</strong>
                            <span>什么经常变化？</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>选择设计</strong>
                            <span>Strategy / Factory / Adapter...</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>保持简单</strong>
                            <span>不要过度设计</span>
                        </div>
                    `,
                    "模式应该解决问题，而不是制造问题。"
                ),

                thinking(
                    "设计判断",
                    "如果使用一个设计模式后，代码从 30 行增加到 300 行，但未来并没有任何扩展需求，这个模式是否真的值得？"
                ),

                callout(
                    "高级开发者的能力",
                    "真正成熟的程序员不仅知道什么时候使用设计模式，也知道什么时候不要使用设计模式。"
                )
            ]
        );


py_12_14.outcomes = [
    "根据真实变化点判断是否需要设计模式",
    "避免为了套用模式而引入不必要的抽象"
];


export default py_12_14;
