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


export const py_10_08 = lesson(
            "py-10-08",
            "继承：什么时候真的需要？",
            "理解继承的价值，同时避免为了复用代码而滥用继承。",
            [

                paragraph(
                    "继承当然是面向对象的重要机制，但它并不是代码复用的唯一方式。"
                ),

                paragraph(
                    "当两个类型之间存在稳定、明确的“是一种（is-a）”关系时，继承通常比较自然。"
                ),

                code(
                    `class Animal:

    def speak(self):
        print("动物发出声音")


class Dog(Animal):

    def speak(self):
        print("汪汪")


class Cat(Animal):

    def speak(self):
        print("喵喵")`,
                    "继承"
                ),

                diagram(
                    "继承关系",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Animal</strong>
                            <span>共同接口</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Dog</strong>
                                <span>Animal 的一种</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Cat</strong>
                                <span>Animal 的一种</span>
                            </div>
                        </div>
                    `,
                    "继承描述的是一种类型关系。"
                ),

                paragraph(
                    "但如果两个对象只是“需要一起工作”，并不意味着它们应该存在继承关系。"
                ),

                code(
                    `class Engine:

    def start(self):
        print("发动机启动")


class Car:

    def __init__(self):
        self.engine = Engine()

    def start(self):
        self.engine.start()
        print("汽车启动")`,
                    "组合而不是继承"
                ),

                callout(
                    "判断标准",
                    "“Car 是一种 Engine”显然不成立，因此 Car 不应该继承 Engine。Car 拥有一个 Engine，这就是组合。"
                ),

                concepts([
                    "is-a：通常考虑继承",
                    "has-a：通常考虑组合",
                    "uses-a：通常考虑委托或依赖",
                    "不要为了复用几行代码就建立继承关系"
                ]),

                practice(
                    "练习 74：图形系统",
                    "设计 Shape、Circle、Rectangle。先思考哪些关系应该使用继承，哪些关系应该使用组合。"
                )
            ]
        );


py_10_08.outcomes = [
    "解释继承、重写和 is-a 关系",
    "判断继承是否真正表达稳定的类型关系而非代码复用需求"
];


export default py_10_08;
