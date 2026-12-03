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


export const py_10_10 = lesson(
            "py-10-10",
            "dataclass：数据对象的现代写法",
            "理解 Python 为常见对象模型提供的简化工具。",
            [

                paragraph(
                    "有些类的主要任务就是保存数据。例如 Student、Product、Point、User。对于这种情况，Python 提供了 dataclasses。"
                ),

                code(
                    `from dataclasses import dataclass


@dataclass
class Student:

    name: str
    score: float


student = Student(
    "Alice",
    95
)

print(student)`,
                    "dataclass"
                ),

                paragraph(
                    "dataclass 可以自动生成一些常见的对象方法，让数据模型更加简洁。"
                ),

                code(
                    `from dataclasses import dataclass


@dataclass
class Product:

    name: str
    price: float
    stock: int


product = Product(
    "Keyboard",
    299,
    20
)

print(product.name)
print(product.price)`,
                    "数据模型"
                ),

                concepts([
                    "适合表达主要由数据组成的对象",
                    "可以配合类型标注",
                    "减少大量样板代码",
                    "并不意味着所有 class 都应该改成 dataclass"
                ]),

                practice(
                    "练习 76：创建 Product",
                    "使用 dataclass 创建商品模型，加入 name、price、stock。"
                )
            ]
        );


py_10_10.outcomes = [
    "使用 dataclass 快速定义以数据承载为主的类",
    "根据对象行为复杂度判断是否适合使用 dataclass"
];


export default py_10_10;
