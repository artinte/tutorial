/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 01
   标准库是什么？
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

export const py_07_01 = lesson(
            "py-07-01",

            "标准库是什么？",

            "先不要记函数。先理解 Python 为什么自带这么多工具，以及“标准库”到底意味着什么。",

            [

                paragraph(
                    "学习 Python 到这里，你已经可以自己编写函数、组织数据结构、处理字符串、读写文件，并把程序拆分成多个模块。接下来会遇到一个非常现实的问题：很多事情其实不应该从零开始写。"
                ),

                paragraph(
                    "例如，你想计算平方根、处理日期、扫描目录、读取 JSON、统计词频、匹配文本、生成随机数据、处理命令行参数。Python 本身已经提供了大量经过长期使用和维护的工具。"
                ),

                paragraph(
                    "这些随 Python 一起提供的模块和包，构成了 Python 标准库（The Python Standard Library）。"
                ),

                diagram(
                    "Python 的三层工具世界",
                    `
                    <div class="stdlib-layer-diagram">

                        <div class="stdlib-layer">
                            <div class="stdlib-layer-title">你的程序</div>
                            <div class="stdlib-layer-desc">
                                你自己编写的业务代码
                            </div>
                        </div>

                        <div class="stdlib-arrow">↓</div>

                        <div class="stdlib-layer stdlib-highlight">
                            <div class="stdlib-layer-title">
                                Python 标准库
                            </div>
                            <div class="stdlib-layer-desc">
                                随 Python 提供的通用工具
                            </div>

                            <div class="stdlib-tags">
                                <span>pathlib</span>
                                <span>json</span>
                                <span>datetime</span>
                                <span>collections</span>
                                <span>re</span>
                                <span>itertools</span>
                            </div>
                        </div>

                        <div class="stdlib-arrow">↓</div>

                        <div class="stdlib-layer">
                            <div class="stdlib-layer-title">
                                Python 运行时
                            </div>
                            <div class="stdlib-layer-desc">
                                Python 本身提供的语言与运行环境
                            </div>
                        </div>

                    </div>
                    `
                ),

                callout(
                    "一个重要观念",
                    "标准库不是 Python 的“附加插件”。它是 Python 生态的重要组成部分。学习 Python 的过程中，真正重要的不是把标准库里的函数全部背下来，而是逐渐建立一张“工具地图”。"
                ),

                concepts([
                    "标准库：随 Python 提供的模块和包",
                    "第三方库：需要额外安装的 Python 包",
                    "自己的代码：针对具体业务编写的程序",
                    "标准库解决大量通用问题",
                    "真正重要的是建立问题 → 工具的映射"
                ]),

                code(
                    `# 不需要自己实现一个 JSON 解析器
import json

data = json.loads('{"name": "Alice", "age": 18}')

print(data["name"])
print(data["age"])`,
                    "标准库已经解决的问题"
                ),

                thinking(
                    "思考：为什么不应该重新造轮子？",
                    "如果 Python 已经提供了一个成熟的工具，那么自己重新实现通常意味着更多代码、更多测试工作以及更多潜在错误。专业开发中，知道什么时候复用已有工具，本身就是一种能力。"
                ),

                practice(
                    "练习 51：寻找标准库",
                    "下面这些问题，你觉得应该优先寻找哪个标准库？不要查函数名，只判断领域：计算平方根、读取 JSON、处理日期、扫描目录、统计词频、匹配文本。"
                )

            ]
        );

py_07_01.outcomes = [
    "解释标准库、第三方库和项目自身代码的区别，并判断常见任务是否已有标准库支持。",
    "根据问题领域为常见需求匹配标准库模块，而不是盲目记忆 API。"
];

export default py_07_01;
