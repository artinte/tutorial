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


export const py_09_02 = lesson(
            "py-09-02",

            "认识 Python 错误",

            "学会区分 SyntaxError、Exception 和逻辑错误。",

            [

                paragraph(
                    "Python 中最先需要认识的是：不是所有错误都属于同一种类型。不同错误需要完全不同的处理方式。"
                ),

                code(
                    `# SyntaxError

if True
    print("hello")`,
                    "语法错误"
                ),

                code(
                    `# NameError

print(username)`,
                    "NameError"
                ),

                code(
                    `# TypeError

print("10" + 5)`,
                    "TypeError"
                ),

                code(
                    `# ValueError

number = int("hello")`,
                    "ValueError"
                ),

                code(
                    `# ZeroDivisionError

result = 10 / 0`,
                    "ZeroDivisionError"
                ),

                code(
                    `# IndexError

items = [1, 2, 3]

print(items[10])`,
                    "IndexError"
                ),

                code(
                    `# KeyError

user = {
    "name": "Alice"
}

print(user["age"])`,
                    "KeyError"
                ),

                diagram(
                    "常见异常",
                    `
                    <div class="exception-map">

                        <div class="exception-card">
                            <strong>ValueError</strong>
                            <span>值不符合要求</span>
                        </div>

                        <div class="exception-card">
                            <strong>TypeError</strong>
                            <span>类型使用错误</span>
                        </div>

                        <div class="exception-card">
                            <strong>IndexError</strong>
                            <span>索引不存在</span>
                        </div>

                        <div class="exception-card">
                            <strong>KeyError</strong>
                            <span>字典键不存在</span>
                        </div>

                        <div class="exception-card">
                            <strong>FileNotFoundError</strong>
                            <span>文件不存在</span>
                        </div>

                        <div class="exception-card">
                            <strong>ZeroDivisionError</strong>
                            <span>除数为零</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "不要只记异常名字。更重要的是看到异常后能够反问：程序当时在做什么？输入是什么？这个值为什么不符合预期？"
                ),

                practice(
                    "练习 64：错误侦探",
                    "运行几段故意出错的代码，为每段代码记录异常类型、错误位置以及你认为的根本原因。"
                ),

                practice(
                    "练习 65：制造不同异常",
                    "自己编写至少 5 段代码，分别制造 ValueError、TypeError、IndexError、KeyError 和 ZeroDivisionError。"
                )

            ]
        );


py_09_02.outcomes = [
    "识别 SyntaxError、NameError、TypeError、ValueError、IndexError 和 KeyError",
    "根据错误类型与触发代码提出针对性的排查方向"
];


export default py_09_02;
