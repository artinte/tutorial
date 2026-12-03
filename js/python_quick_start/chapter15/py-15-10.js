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


export const py_15_10 = lesson(
            "py-15-10",

            "阅读文档：程序员不可能记住所有东西",

            "真正的编程能力之一，是在不知道答案的时候找到答案。",

            [

                paragraph(
                    "Python 有大量标准库和第三方库。没有任何人能够记住所有函数、所有参数和所有细节。"
                ),

                paragraph(
                    "因此，阅读文档本身就是编程能力的一部分。"
                ),

                code(
                    `help(str)

help(list)

help(len)`,
                    "使用 help"
                ),

                code(
                    `import pathlib


print(
    dir(pathlib.Path)
)


print(
    pathlib.Path.__doc__
)`,
                    "探索对象"
                ),

                concepts([
                    "官方文档",
                    "函数签名",
                    "参数说明",
                    "返回值",
                    "异常说明",
                    "示例代码",
                    "版本差异"
                ]),

                thinking(
                    "真正的问题",

                    "当你第一次遇到一个完全陌生的 Python 库时，你应该怎么办？不要马上搜索一段代码复制下来，而是先确定：它解决什么问题？核心对象是什么？最小使用方式是什么？"
                ),

                practice(
                    "练习 116：学习一个陌生库",

                    "选择一个你从未使用过的 Python 库，只通过官方文档完成一个最小示例，并记录你找到核心 API 的过程。"
                )
            ]
        );


py_15_10.outcomes = [
    "通过官方文档查找 API 参数、返回值和使用示例",
    "根据文档和最小实验验证第三方库的实际行为"
];


export default py_15_10;
