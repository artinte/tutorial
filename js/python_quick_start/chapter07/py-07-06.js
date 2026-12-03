/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 06
   文本处理：re 与字符串工具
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

export const py_07_06 = lesson(
            "py-07-06",

            "文本处理：re 与字符串工具",

            "当普通字符串方法不够用时，正则表达式提供了另一种描述文本模式的方法。",

            [

                paragraph(
                    "前面的章节已经学习过大量字符串方法，例如 split、replace、find、startswith 和 endswith。很多日常文本处理其实已经可以用这些方法解决。"
                ),

                paragraph(
                    "但是，当问题变成“寻找符合某种模式的文本”时，正则表达式（Regular Expression）会非常有用。Python 标准库通过 re 模块提供正则表达式支持。"
                ),

                diagram(
                    "字符串处理的层次",
                    `
                    <div class="text-tools-diagram">

                        <div class="text-tool-card">
                            <strong>第一层</strong>
                            <span>字符串方法</span>
                            <small>split / replace / find</small>
                        </div>

                        <div class="text-tool-arrow">→</div>

                        <div class="text-tool-card">
                            <strong>第二层</strong>
                            <span>结构化处理</span>
                            <small>列表 / 字典 / 循环</small>
                        </div>

                        <div class="text-tool-arrow">→</div>

                        <div class="text-tool-card highlight">
                            <strong>第三层</strong>
                            <span>模式匹配</span>
                            <small>re</small>
                        </div>

                    </div>
                    `
                ),

                code(
                    `import re

text = "联系邮箱：alice@example.com"

pattern = r"[\\w.-]+@[\\w.-]+"

match = re.search(pattern, text)

if match:
    print(match.group())`,
                    "寻找文本模式"
                ),

                code(
                    `import re

text = """
Alice: 18
Bob: 20
Charlie: 19
"""

numbers = re.findall(r"\\d+", text)

print(numbers)`,
                    "寻找所有数字"
                ),

                paragraph(
                    "正则表达式非常强大，但也容易写得复杂。因此一个重要原则是：如果普通字符串方法已经足够清晰，就不要为了使用 re 而使用 re。"
                ),

                note(
                    "工具选择原则",
                    "能用简单字符串操作解决的问题，优先保持简单；只有当问题确实是“模式匹配”时，再考虑正则表达式。"
                ),

                practice(
                    "练习 59：邮箱提取",
                    "从一段文本中提取可能出现的邮箱地址。"
                ),

                practice(
                    "练习 60：日志分析",
                    "从日志文本中找出所有数字状态码，例如 200、404、500。"
                ),

                thinking(
                    "为什么正则表达式不是越复杂越好？",
                    "代码首先应该服务于理解和维护。如果一个简单的 split 就可以完成任务，那么复杂的正则表达式反而降低了程序可读性。"
                )

            ]
        );

py_07_06.outcomes = [
    "使用字符串方法完成简单文本清洗，并使用 re 查找、提取和替换符合模式的文本。",
    "为邮箱、数字或文件名等文本需求编写并验证基础正则表达式。"
];

export default py_07_06;
