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


export const py_10_14 = lesson(
            "py-10-14",
            "如何设计一个好类？",
            "从“会写 class”进入真正的对象设计。",
            [

                paragraph(
                    "写出一个 class 并不困难。困难的是：到底应该设计几个类？每个类负责什么？哪些功能应该放进去？"
                ),

                concepts([
                    "一个类应该有比较清晰的职责",
                    "不要让一个类同时负责数据库、网络、界面、业务和日志",
                    "优先考虑组合，再考虑继承",
                    "让对象之间通过清晰接口协作",
                    "避免为了封装而增加无意义的 class",
                    "如果函数和普通数据结构已经足够清晰，就不必强行使用 class"
                ]),

                diagram(
                    "复杂系统的组织方式",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>UserService</strong>
                                <span>用户业务</span>
                            </div>

                            <div class="diagram-box">
                                <strong>OrderService</strong>
                                <span>订单业务</span>
                            </div>

                            <div class="diagram-box">
                                <strong>PaymentService</strong>
                                <span>支付业务</span>
                            </div>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Repository</strong>
                                <span>数据访问</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Logger</strong>
                                <span>日志</span>
                            </div>
                        </div>
                    `,
                    "复杂程序可以通过多个职责清晰的对象组合起来。"
                ),

                paragraph(
                    "一个非常有用的问题是：如果删除某个类，其他代码是否立刻全部崩溃？如果答案是肯定的，说明它可能承担了太多职责，或者系统耦合过高。"
                ),

                thinking(
                    "设计问题",
                    "一个 User 类同时负责用户资料、发送邮件、保存数据库、生成 PDF、发送短信。你觉得这是一个好设计吗？为什么？"
                ),

                callout(
                    "不要过度设计",
                    "面向对象不是让程序拥有越多 class 越高级。真正好的设计，是让程序结构能够帮助人理解和修改代码。"
                )
            ]
        );


py_10_14.outcomes = [
    "根据职责、协作关系和变化原因设计类",
    "识别过大类、过度继承和不必要抽象等设计问题"
];


export default py_10_14;
