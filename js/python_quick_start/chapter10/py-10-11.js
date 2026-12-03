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


export const py_10_11 = lesson(
            "py-10-11",
            "实例方法、类方法与静态方法",
            "理解不同类型的方法到底属于谁。",
            [

                paragraph(
                    "Python 中常见的方法可以分为实例方法、类方法和静态方法。重点不是背装饰器，而是理解它们需要什么上下文。"
                ),

                code(
                    `class Student:

    school = "Python Academy"

    def __init__(self, name):
        self.name = name

    def show(self):
        print(self.name)

    @classmethod
    def show_school(cls):
        print(cls.school)

    @staticmethod
    def add(a, b):
        return a + b


student = Student("Alice")

student.show()

Student.show_school()

print(Student.add(10, 20))`,
                    "三种方法"
                ),

                concepts([
                    "实例方法：需要当前实例 self",
                    "类方法：需要当前类 cls",
                    "静态方法：不依赖实例或类状态",
                    "选择方法类型时应该根据实际职责，而不是为了使用装饰器"
                ]),

                paragraph(
                    "在日常 Python 开发中，实例方法和普通函数非常常见。classmethod 和 staticmethod 是解决特定设计问题的工具，不需要为了“面向对象”而强行使用。"
                ),

                practice(
                    "练习 77：工厂方法",
                    "为 User 类设计一个 classmethod，从字典数据创建 User 对象。"
                )
            ]
        );


py_10_11.outcomes = [
    "区分实例方法、类方法和静态方法的使用场景",
    "使用 @classmethod 或 @staticmethod 表达合适的调用语义"
];


export default py_10_11;
