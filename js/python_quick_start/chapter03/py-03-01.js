/* 第三章独立小节：内容块统一使用共享构造器。 */

import {
    paragraph,
    code as codeBlock,
    practice,
    thinking as createThinking,
    note,
    callout,
    concepts,
    checklist,
    lesson as createLesson
} from "../../shared/content_blocks.js";

const code = (...args) => codeBlock(...args);
const thinking = (title, description, items) => ({
    ...createThinking(title, description),
    ...(items ? { items } : {})
});

const section = createLesson(
            "py-03-01",
            "为什么需要函数？",
            "理解函数解决的真正问题：重复、复杂和难以维护。",
            [

                paragraph(
                    "前两章我们已经可以写出包含变量、条件和循环的程序。但是当程序越来越长时，一个新的问题会出现：代码开始重复，逻辑开始混在一起，修改一个地方可能还要修改很多地方。函数就是解决这个问题的重要工具。"
                ),

                paragraph(
                    "函数可以理解为一个被命名的任务。我们把完成某件事情所需要的代码放进函数里，然后通过函数名调用它。这样，同一个任务就不需要反复复制代码。"
                ),

                code(
                    `def say_hello():
    print("Hello!")


say_hello()
say_hello()
say_hello()`,

                    "第一个函数"
                ),

                paragraph(
                    "def 是定义函数的关键字。say_hello 是函数名。括号 () 表示这个函数暂时不需要外部数据。冒号后面的缩进代码，就是函数真正执行的内容。"
                ),

                code(
                    `def show_message():
    print("Python")
    print("is")
    print("fun")


show_message()`,

                    "一个函数可以包含多条语句"
                ),

                concepts([
                    "def 用来定义函数",
                    "函数名应该表达函数要完成的任务",
                    "() 用来放参数",
                    ": 表示函数代码块开始",
                    "缩进代码属于函数主体",
                    "定义函数不会自动执行函数主体",
                    "调用函数时才会执行函数中的代码"
                ]),

                code(
                    `def test():
    print("函数开始执行")


print("第一步")

test()

print("第三步")`,

                    "定义与调用是两件事"
                ),

                paragraph(
                    "注意：def 本身不是在执行函数，而是在创建一个函数。只有写出 test() 这样的调用语句之后，函数内部的代码才会真正运行。"
                ),

                code(
                    `def print_line():
    print("--------------------")


print_line()
print("Python")
print_line()`,

                    "重复使用函数"
                ),

                practice(
                    "练习 24：封装问候",
                    "编写 hello() 函数，每次调用都输出一条问候语。至少调用 3 次。",

                    `def hello():
    print("你好，欢迎学习 Python")


hello()
hello()
hello()`
                ),

                practice(
                    "练习 25：打印标题",
                    "编写 print_title() 函数，输出一个简单的课程标题区域。",

                    `def print_title():
    print("====================")
    print("Python 快速入门")
    print("====================")


print_title()`
                ),

                practice(
                    "练习 26：重复输出",
                    "编写一个函数，用来输出三行分隔线和标题，观察函数如何减少重复代码。",

                    `def show_section_title():
    print("--------------------")
    print("函数练习")
    print("--------------------")


show_section_title()`
                ),

                note(
                    "函数的第一个价值",
                    "函数最直接的价值不是“代码更短”，而是“代码有名字”。当一段代码被赋予一个清晰的名字以后，阅读程序的人可以直接理解这段代码负责什么。"
                )

                ]
);

section.outcomes = [
    "能够说明函数如何减少重复代码并改善程序结构",
    "能够定义无参数函数并通过多次调用完成重复任务"
];

section.content.push(
    paragraph("当一段逻辑需要重复使用、拥有一个可以清楚命名的目的，或者让主流程显得过长时，就可以考虑提取为函数。不要为了拆分而拆分；函数名应当准确概括这段逻辑。"),

    code(`def print_receipt():
    print("商品：Python 入门课")
    print("数量：1")
    print("金额：99 元")


def main():
    print("订单确认")
    print_receipt()
    print("感谢购买")


main()`, "用函数表达程序步骤"),

    note("定义函数与调用函数", "定义函数是在建立一段可复用的操作；调用函数是在程序运行到该语句时执行它。函数可以先定义、后调用，也可以被多个位置重复调用。")
);

export const py_03_01 = section;
export default section;
