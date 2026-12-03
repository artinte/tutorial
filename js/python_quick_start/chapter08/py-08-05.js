/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 05
   JSON：保存结构化数据
========================================================= */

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

export const py_08_05 = lesson(
            "py-08-05",

            "JSON：保存结构化数据",

            "理解现代程序中最常见的数据交换格式之一。",

            [

                paragraph(
                    "文本文件可以保存一段文字，但真实程序经常需要保存结构化数据，例如用户、商品、课程、配置和 API 返回结果。JSON 就非常适合这种场景。"
                ),

                code(
                    `import json

data = {
    "name": "Alice",
    "age": 20,
    "courses": [
        "Python",
        "Math"
    ]
}

text = json.dumps(
    data,
    ensure_ascii=False,
    indent=2
)

print(text)`,
                    "Python 对象 → JSON"
                ),

                code(
                    `import json

text = '''
{
    "name": "Alice",
    "age": 20
}
'''

data = json.loads(text)

print(data["name"])
print(data["age"])`,
                    "JSON → Python 对象"
                ),

                code(
                    `import json

data = {
    "name": "Alice",
    "scores": [90, 85, 92]
}

with open(
    "student.json",
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        data,
        file,
        ensure_ascii=False,
        indent=2
    )`,
                    "保存 JSON 文件"
                ),

                diagram(
                    "JSON 数据流",
                    `
                    <div class="json-flow">

                        <div class="json-flow-box">
                            <strong>dict / list</strong>
                            <span>Python 数据</span>
                        </div>

                        <div class="json-flow-arrow">→</div>

                        <div class="json-flow-box highlight">
                            <strong>JSON</strong>
                            <span>文本格式</span>
                        </div>

                        <div class="json-flow-arrow">→</div>

                        <div class="json-flow-box">
                            <strong>其他程序</strong>
                            <span>Web / 服务 / 文件</span>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "dumps：对象 → JSON 字符串",
                    "loads：JSON 字符串 → Python 对象",
                    "dump：对象 → JSON 文件",
                    "load：JSON 文件 → Python 对象"
                ]),

                practice(
                    "练习 64：用户数据",
                    "创建一个包含姓名、年龄、爱好和课程列表的字典，将它保存为 JSON，然后再次读取。"
                ),

                practice(
                    "练习 65：配置文件",
                    "创建一个 config.json，保存程序名称、版本号、窗口宽度和窗口高度。"
                )

            ]
        );

py_08_05.outcomes = [
    "使用 json.loads/json.dumps 处理 JSON 字符串，并使用 json.load/json.dump 读写 JSON 文件。",
    "在 JSON 与 Python 字典、列表等数据结构之间转换，并处理缩进和中文显示。"
];

export default py_08_05;
