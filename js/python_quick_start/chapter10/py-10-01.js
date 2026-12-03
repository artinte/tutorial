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


export const py_10_01 = lesson(
            "py-10-01",
            "什么是对象？",
            "不要先记 class 语法，而是先理解对象到底解决了什么问题。",
            [

                paragraph(
                    "前面的章节中，我们已经学习了变量、列表、字典、函数以及模块。它们已经可以完成很多程序，但当程序越来越复杂时，一个新的问题会出现：数据和处理这些数据的代码开始散落在不同地方。"
                ),

                paragraph(
                    "面向对象提供了一种组织程序的方法：把一组相关的数据和操作这些数据的行为放到一起，形成一个对象。"
                ),

                concepts([
                    "对象通常拥有自己的状态（state）",
                    "对象通常提供操作自己状态的方法（behavior）",
                    "多个对象可以互相协作",
                    "复杂系统可以由多个简单对象组合而成"
                ]),

                code(
                    `student_name = "Alice"
student_score = 95

def show_student(name, score):
    print(name, score)

show_student(student_name, student_score)`,
                    "没有对象时"
                ),

                code(
                    `class Student:

    def __init__(self, name, score):
        self.name = name
        self.score = score

    def show(self):
        print(self.name, self.score)


student = Student("Alice", 95)

student.show()`,
                    "使用对象"
                ),

                paragraph(
                    "这里真正发生的变化并不是“代码变长了”，而是我们把 Student 相关的数据和行为放到了同一个概念里。"
                ),

                diagram(
                    "对象的基本结构",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Student 对象</strong>
                            <span>name = Alice</span>
                            <span>score = 95</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>行为</strong>
                            <span>show()</span>
                            <span>update_score()</span>
                        </div>
                    </div>
                    `,
                    "对象可以理解为状态与行为的组合。"
                ),

                thinking(
                    "思考",
                    "如果一个程序中同时存在 user_name、user_email、user_age，以及十几个处理用户的函数，代码越来越难维护，你会如何重新组织它？"
                ),

                practice(
                    "练习 67：创建 Student",
                    "创建一个 Student 类，保存姓名和成绩，并提供一个显示学生信息的方法。"
                )
            ]
        );


py_10_01.outcomes = [
    "用自己的话解释对象、属性和方法之间的关系",
    "把现实问题中的实体、数据和行为映射为对象模型"
];


export default py_10_01;
