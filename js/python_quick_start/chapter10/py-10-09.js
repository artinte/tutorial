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


export const py_10_09 = lesson(
            "py-10-09",
            "多态：面向共同能力编程",
            "理解为什么调用方不一定需要知道具体对象类型。",
            [

                paragraph(
                    "多态可以理解为：不同对象可以提供相同的接口，而调用方只关心“它能做什么”，不必关心“它具体是什么类型”。"
                ),

                code(
                    `class Dog:

    def speak(self):
        return "汪汪"


class Cat:

    def speak(self):
        return "喵喵"


animals = [
    Dog(),
    Cat()
]

for animal in animals:
    print(animal.speak())`,
                    "多态"
                ),

                paragraph(
                    "这里的循环根本不需要判断：if animal is Dog、if animal is Cat。它只需要知道：这个对象可以调用 speak()。"
                ),

                diagram(
                    "共同接口",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Dog</strong>
                                <span>speak()</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Cat</strong>
                                <span>speak()</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Robot</strong>
                                <span>speak()</span>
                            </div>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>调用方</strong>
                            <span>只调用 speak()</span>
                        </div>
                    </div>
                    `,
                    "调用方依赖能力，而不是具体类型。"
                ),

                paragraph(
                    "这也是 Python 鸭子类型（Duck Typing）思想的重要体现：如果一个对象能够提供我们需要的行为，那么通常就可以使用它。"
                ),

                code(
                    `class FileLogger:

    def write(self, message):
        print("写入文件:", message)


class ConsoleLogger:

    def write(self, message):
        print("控制台:", message)


def save_log(logger, message):
    logger.write(message)


save_log(
    ConsoleLogger(),
    "程序启动"
)

save_log(
    FileLogger(),
    "程序结束"
)`,
                    "鸭子类型"
                ),

                practice(
                    "练习 75：统一支付接口",
                    "设计 Alipay、WeChatPay、BankPay，让它们都提供 pay(amount) 方法，再编写一个不关心具体支付类型的 checkout() 函数。"
                )
            ]
        );


py_10_09.outcomes = [
    "使用共同接口编写支持多种对象的代码",
    "解释多态和鸭子类型如何降低调用方对具体类的依赖"
];


export default py_10_09;
