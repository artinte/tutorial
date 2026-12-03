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


export const py_10_16 = lesson(
            "py-10-16",
            "面向对象设计练习",
            "通过多个小问题训练“组合还是继承”的判断能力。",
            [

                paragraph(
                    "这一节不再重点考察 class 语法，而是考察设计判断。"
                ),

                practice(
                    "练习 80：汽车系统",
                    "Car、Engine、Wheel、GPS 之间应该如何组织？哪些关系应该使用组合？"
                ),

                practice(
                    "练习 81：游戏角色",
                    "Player、Weapon、Inventory、Skill 之间应该如何组合？不要急着使用继承。"
                ),

                practice(
                    "练习 82：通知系统",
                    "EmailNotifier、SMSNotifier、ConsoleNotifier 都提供 send()。设计一个不关心具体通知方式的 NotificationService。"
                ),

                practice(
                    "练习 83：图形系统",
                    "Circle、Rectangle、Triangle 是否应该继承 Shape？如果需要，应该共享什么接口？"
                ),

                practice(
                    "练习 84：文件处理系统",
                    "设计 TextFile、CSVFile、JSONFile，思考哪些行为应该共享，哪些行为应该组合或委托给其他对象。"
                ),

                thinking(
                    "最终问题",
                    "如果你发现自己正在创建一个五层甚至十层的继承树，是否应该停下来重新考虑组合？"
                ),

                checklist([
                    "我知道什么是 class 和 instance",
                    "我理解对象的状态与行为",
                    "我知道 __init__ 和 self 的作用",
                    "我能够设计基本的实例方法",
                    "我理解封装和职责",
                    "我理解组合（Composition）",
                    "我理解委托（Delegation）",
                    "我知道什么时候可以使用继承",
                    "我理解多态和鸭子类型",
                    "我知道 dataclass 适合解决什么问题",
                    "我理解实例属性与类属性",
                    "我知道特殊方法如何让对象融入 Python",
                    "我开始能够从系统角度设计对象"
                ]),

                callout(
                    "本章最重要的一句话",
                    "面向对象的核心不是“继承”，而是如何把复杂系统拆成职责清晰、能够相互协作的对象。"
                ),

                paragraph(
                    "下一章将进入 Pythonic 数据处理。前面我们已经学习了列表、字典、函数和对象，接下来将进一步学习如何使用推导式、迭代器、生成器等机制，以更加符合 Python 思维的方式处理数据。"
                )
            ]
        );


py_10_16.outcomes = [
    "分析不同场景并判断组合、委托、继承和多态的适用性",
    "为对象关系设计给出理由并说明可能的维护成本"
];


export default py_10_16;
