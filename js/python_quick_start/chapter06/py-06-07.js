/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-07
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

export const py_06_07 =         lesson(
            "py-06-07",

            "pip 与第三方 Package",

            "理解 Python 标准库、第三方 Package、依赖和 requirements.txt。",

            [

                paragraph(
                    "Python 本身已经提供了非常丰富的标准库，例如 math、datetime、json、pathlib、random 等。"
                ),

                code(
                    `import math
import random
import datetime
import json

print(math.sqrt(16))
print(random.randint(1, 10))`,
                    "标准库"
                ),

                paragraph(
                    "但现实世界的 Python 项目通常还需要大量第三方 Package。例如 HTTP 请求、Web 开发、数据分析、机器学习、图像处理等领域都有大量优秀的社区库。"
                ),

                diagram(
                    "Python Package 生态",
                    `
<div class="ds-diagram package-ecosystem">

    <div class="ecosystem-center">
        Python
    </div>

    <div class="ecosystem-items">

        <span>标准库</span>
        <span>Web</span>
        <span>数据分析</span>
        <span>AI</span>
        <span>图像处理</span>
        <span>自动化</span>

    </div>

</div>
                    `,
                    "Python 的生态系统包含标准库和大量第三方 Package。"
                ),

                paragraph(
                    "pip 是 Python 生态中最常见的 Package 管理工具之一。"
                ),

                code(
                    `python -m pip install requests`,
                    "安装第三方 Package",
                    "bash"
                ),

                paragraph(
                    "安装以后，就可以在 Python 中使用。"
                ),

                code(
                    `import requests

print(requests.__version__)`,
                    "使用 requests"
                ),

                paragraph(
                    "可以查看已经安装的 Package。"
                ),

                code(
                    `python -m pip list`,
                    "查看已安装 Package",
                    "bash"
                ),

                paragraph(
                    "也可以查看某一个 Package 的详细信息。"
                ),

                code(
                    `python -m pip show requests`,
                    "查看 Package 信息",
                    "bash"
                ),

                paragraph(
                    "真实项目中最重要的问题之一，是如何告诉别人：这个项目到底依赖哪些 Package？"
                ),

                paragraph(
                    "一个常见的做法就是使用 requirements.txt。"
                ),

                code(
                    `requests==2.32.5
fastapi==0.116.1
uvicorn==0.35.0`,
                    "requirements.txt"
                ),

                paragraph(
                    "其他开发者拿到项目以后，就可以根据这个文件安装依赖。"
                ),

                code(
                    `python -m pip install -r requirements.txt`,
                    "安装项目依赖",
                    "bash"
                ),

                concepts([
                    "标准库：Python 自带",
                    "第三方 Package：社区提供",
                    "pip：常见 Package 管理工具",
                    "pip list：查看安装列表",
                    "pip show：查看 Package 信息",
                    "requirements.txt：记录项目依赖"
                ]),

                practice(
                    "练习 62：安装一个 Package",
                    "安装 requests，并查看它的版本。"
                ),

                practice(
                    "练习 63：创建 requirements.txt",
                    "创建一个 requirements.txt，记录你的项目需要的第三方 Package。"
                ),

                note(
                    "重要",
                    "requirements.txt 只是记录依赖的一种常见方式。现代 Python 项目还存在 pyproject.toml 等更现代的项目配置方式，后面的课程可以继续学习。"
                )
            ]
        );

py_06_07.outcomes = [
    "能区分 Python 内置功能、标准库和第三方 Package",
    "能使用 python -m pip 安装、升级和查看第三方依赖",
    "能通过 requirements.txt 导出和安装项目依赖"
];

export default py_06_07;
