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


export const py_10_03 = lesson(
            "py-10-03",
            "__init__ 与对象状态",
            "学习对象如何保存自己的数据。",
            [

                paragraph(
                    "__init__ 是实例创建之后用于初始化对象状态的方法。最常见的用途就是把创建对象时传入的数据保存到实例属性中。"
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
                    "实例属性"
                ),

                paragraph(
                    "self.name 和 self.score 都属于这个具体的 Student 实例。"
                ),

                code(
                    `student1 = Student("Alice", 95)
student2 = Student("Bob", 82)

student1.score = 98

print(student1.score)
print(student2.score)`,
                    "每个实例拥有自己的状态"
                ),

                diagram(
                    "两个独立对象",
                    `
                    <div class="diagram-row">
                        <div class="diagram-box">
                            <strong>student1</strong>
                            <span>name = Alice</span>
                            <span>score = 98</span>
                        </div>

                        <div class="diagram-box">
                            <strong>student2</strong>
                            <span>name = Bob</span>
                            <span>score = 82</span>
                        </div>
                    </div>
                    `,
                    "修改一个实例不会自动修改另一个实例。"
                ),

                practice(
                    "练习 69：学生成绩系统",
                    "增加 age、courses 和多个成绩，并编写计算平均分的方法。"
                ),

                thinking(
                    "思考",
                    "如果一个 Student 有 name、age、scores、school 四个属性，你认为哪些属于学生自己的状态？哪些可能属于整个学校？"
                )
            ]
        );


py_10_03.outcomes = [
    "使用 __init__ 初始化对象状态",
    "为实例设置合理的初始属性并避免共享可变状态"
];


export default py_10_03;
