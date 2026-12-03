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


export const py_12_16 = lesson(
            "py-12-16",
            "本章总结：从写代码到设计系统",
            "建立面向工程的 Python 思维。",
            [

                paragraph(
                    "这一章真正学习的不是几个设计模式的名字，而是一种面对复杂程序的方法。"
                ),

                diagram(
                    "Python 工程思维",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>函数</strong>
                            <span>解决局部问题</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>对象</strong>
                            <span>组织状态与行为</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>组合</strong>
                            <span>组织对象</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>模块</strong>
                            <span>组织代码</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>架构</strong>
                            <span>组织整个系统</span>
                        </div>
                    `,
                    "程序设计是逐层解决复杂度。"
                ),

                concepts([
                    "职责分离",
                    "高内聚",
                    "低耦合",
                    "组合优先",
                    "依赖注入",
                    "Strategy：封装可变化的算法",
                    "Factory：集中复杂对象创建",
                    "Adapter：统一不同接口",
                    "Facade：隐藏复杂子系统",
                    "Observer：通过事件进行松耦合通信",
                    "Singleton：控制唯一实例，但需要谨慎使用",
                    "MVC：应用职责分离",
                    "MVP：让界面与业务逻辑分离",
                    "Repository / Service：常见业务分层"
                ]),

                checklist([
                    "我知道为什么程序需要架构",
                    "我理解职责分离",
                    "我理解高内聚和低耦合",
                    "我理解组合优先的思想",
                    "我理解依赖注入",
                    "我知道 Strategy 解决什么问题",
                    "我知道 Factory 解决什么问题",
                    "我知道 Adapter 解决什么问题",
                    "我知道 Facade 解决什么问题",
                    "我理解 Observer / Event 的思想",
                    "我理解 Singleton 的价值和风险",
                    "我理解 MVC",
                    "我理解 MVP",
                    "我能够设计简单的 Service / Repository",
                    "我知道设计模式不能为了使用而使用"
                ]),

                callout(
                    "本章最重要的一句话",
                    "好的代码不是把功能全部写出来，而是让未来的人——包括未来的自己——能够继续修改它。"
                ),

                paragraph(
                    "到这里，Python 基础已经开始从“学习语言”进入“学习如何使用语言构建软件”。接下来可以继续进入自动化、数据处理、Web、人工智能等真实应用领域。"
                )
            ]
        );


py_12_16.outcomes = [
    "总结从函数、对象、模块到应用架构的设计层次",
    "根据程序复杂度选择足够简单且可维护的结构"
];


export default py_12_16;
