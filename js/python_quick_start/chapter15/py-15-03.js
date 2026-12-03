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


export const py_15_03 = lesson(
            "py-15-03",

            "dataclass：更优雅地表示数据",

            "理解现代 Python 中数据对象的一种常见写法。",

            [

                paragraph(
                    "前面第 10 章已经学习了 class。但很多类实际上并没有复杂的行为，它们只是负责保存结构化数据。"
                ),

                code(
                    `class Student:

    def __init__(
        self,
        name,
        score
    ):

        self.name = name
        self.score = score`,
                    "传统数据类"
                ),

                code(
                    `from dataclasses import dataclass


@dataclass
class Student:

    name: str
    score: float`,
                    "dataclass"
                ),

                paragraph(
                    "dataclass 会自动帮助我们生成很多常见的数据对象方法，因此特别适合表示配置、记录、结果以及领域数据。"
                ),

                code(
                    `student = Student(
    "Alice",
    92
)


print(student)

print(student.name)

print(student.score)`,
                    "使用 dataclass"
                ),

                callout(
                    "设计思想",

                    "class 负责行为时，可以设计方法；dataclass 更适合表达结构化数据。不要为了使用 class 而使用 class。"
                ),

                practice(
                    "练习 112：重构数据对象",

                    "把前面某个项目中的普通数据字典改造成 dataclass，并比较两种设计的区别。"
                )
            ]
        );


py_15_03.outcomes = [
    "使用 dataclass 定义具有字段和默认值的数据对象",
    "根据数据职责判断何时使用 dataclass 而不是普通字典或复杂类"
];


export default py_15_03;
