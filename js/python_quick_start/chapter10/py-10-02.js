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


export const py_10_02 = lesson(
            "py-10-02",
            "class、实例与 self",
            "理解类和对象之间的关系。",
            [

                paragraph(
                    "class 可以理解为创建对象的“定义”。真正运行时，我们通常会根据这个定义创建一个个独立的实例。"
                ),

                code(
                    `class Dog:

    def bark(self):
        print("汪汪")


dog1 = Dog()
dog2 = Dog()

print(dog1)
print(dog2)`,
                    "创建两个实例"
                ),

                paragraph(
                    "dog1 和 dog2 都来自 Dog，但它们是两个不同的对象。类描述“这类对象有什么能力”，实例则代表某一个具体对象。"
                ),

                diagram(
                    "Class 与 Instance",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Dog class</strong>
                            <span>定义：如何创建 Dog</span>
                            <span>方法：bark()</span>
                        </div>

                        <div class="diagram-arrow">↙　↘</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>dog1</strong>
                                <span>实例 1</span>
                            </div>

                            <div class="diagram-box">
                                <strong>dog2</strong>
                                <span>实例 2</span>
                            </div>
                        </div>
                    </div>
                    `,
                    "一个 class 可以创建多个独立实例。"
                ),

                code(
                    `class Dog:

    def bark(self):
        print("汪汪")


dog = Dog()

dog.bark()`,
                    "self"
                ),

                paragraph(
                    "self 指向当前正在操作的实例。因此 self.name 表示“这个对象自己的 name”。"
                ),

                code(
                    `class Student:

    def show(self):
        print(self)


student = Student()

student.show()`,
                    "self 指向当前实例"
                ),

                note(
                    "不要把 self 当成关键字",
                    "self 是 Python 社区约定的参数名称。它不是特殊关键字，但实例方法通常应该把当前实例作为第一个参数，并按照约定写成 self。"
                ),

                practice(
                    "练习 68：两个学生",
                    "创建两个 Student 实例，让它们拥有不同的姓名和成绩，并观察它们为什么互不影响。"
                )
            ]
        );


py_10_02.outcomes = [
    "定义 class 并创建多个独立实例",
    "解释 self 如何让实例方法访问当前对象"
];


export default py_10_02;
