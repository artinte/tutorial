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


export const py_10_13 = lesson(
            "py-10-13",
            "类属性与实例属性",
            "理解共享数据和独立数据之间的区别。",
            [

                paragraph(
                    "实例属性属于某一个对象，而类属性通常属于整个类，可以被多个实例共享。"
                ),

                code(
                    `class Student:

    school = "Python Academy"

    def __init__(self, name):
        self.name = name


alice = Student("Alice")
bob = Student("Bob")

print(alice.name)
print(bob.name)

print(alice.school)
print(bob.school)`,
                    "类属性"
                ),

                diagram(
                    "类属性与实例属性",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Student class</strong>
                            <span>school = Python Academy</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Alice</strong>
                                <span>name = Alice</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Bob</strong>
                                <span>name = Bob</span>
                            </div>
                        </div>
                    `,
                    "实例数据独立，类属性可以共享。"
                ),

                paragraph(
                    "需要特别注意可变对象作为类属性时可能产生的共享状态问题。"
                ),

                code(
                    `class Team:

    members = []


a = Team()
b = Team()

a.members.append("Alice")

print(b.members)`,
                    "共享可变类属性的问题"
                ),

                callout(
                    "经验",
                    "如果数据应该属于每一个实例，就应该在 __init__ 中初始化实例属性，而不是随意放在 class 级别。"
                )
            ]
        );


py_10_13.outcomes = [
    "区分类属性与实例属性并解释属性查找行为",
    "避免通过实例意外修改共享的类级状态"
];


export default py_10_13;
