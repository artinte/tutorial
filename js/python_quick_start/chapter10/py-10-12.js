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


export const py_10_12 = lesson(
            "py-10-12",
            "特殊方法：让对象融入 Python",
            "理解 __str__、__len__、__eq__ 等特殊方法。",
            [

                paragraph(
                    "Python 的对象模型非常强大。我们可以通过特殊方法，让自己创建的对象表现得像 Python 内置对象一样。"
                ),

                code(
                    `class Book:

    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def __str__(self):
        return self.title

    def __len__(self):
        return self.pages


book = Book(
    "Python Book",
    300
)

print(book)
print(len(book))`,
                    "特殊方法"
                ),

                paragraph(
                    "这里 print(book) 会调用 __str__，而 len(book) 会调用 __len__。"
                ),

                code(
                    `class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return (
            self.x == other.x
            and self.y == other.y
        )


p1 = Point(1, 2)
p2 = Point(1, 2)

print(p1 == p2)`,
                    "__eq__"
                ),

                concepts([
                    "__str__：对象的字符串表示",
                    "__repr__：对象更适合调试的表示",
                    "__len__：支持 len()",
                    "__eq__：定义 == 的行为",
                    "__lt__：定义 < 的行为",
                    "__contains__：支持 in"
                ]),

                thinking(
                    "思考",
                    "为什么 Python 不要求我们调用 book.get_length()，而可以直接使用 len(book)？"
                ),

                practice(
                    "练习 78：设计 Point",
                    "为 Point 增加 __str__ 和 __eq__，让它能够自然地打印和比较。"
                )
            ]
        );


py_10_12.outcomes = [
    "实现 __str__、__repr__ 等常见特殊方法",
    "解释特殊方法如何接入 Python 的内置操作"
];


export default py_10_12;
