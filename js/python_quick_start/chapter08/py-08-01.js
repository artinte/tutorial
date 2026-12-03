/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 01
   程序为什么需要文件？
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

export const py_08_01 = lesson(
            "py-08-01",

            "程序为什么需要文件？",

            "理解变量和文件之间的区别，以及程序为什么必须和外部数据打交道。",

            [

                paragraph(
                    "前面的章节中，我们处理的数据大部分都存在 Python 程序的变量里。但是变量有一个明显的问题：程序结束之后，内存中的数据通常也就消失了。"
                ),

                paragraph(
                    "真实程序需要长期保存数据。例如学习记录、用户信息、配置文件、日志、图片、模型数据、数据库备份等。于是程序必须和文件系统建立联系。"
                ),

                diagram(
                    "内存与文件",
                    `
                    <div class="data-storage-diagram">

                        <div class="storage-box">
                            <strong>Python 程序</strong>
                            <span>变量 / list / dict</span>
                        </div>

                        <div class="storage-arrow">
                            ↕
                        </div>

                        <div class="storage-box highlight">
                            <strong>文件</strong>
                            <span>长期保存的数据</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "可以把程序运行时的变量理解成“工作台”，而文件则更像“仓库”。程序从文件中取数据，处理完成后，再把结果保存回文件。"
                ),

                concepts([
                    "变量：程序运行期间的数据",
                    "文件：可以长期保存的数据",
                    "读取：从文件进入程序",
                    "写入：从程序保存到文件",
                    "文件格式：规定数据应该如何组织"
                ]),

                thinking(
                    "如果没有文件会怎么样？",
                    "程序每次启动都必须重新创建所有数据。用户信息、配置、学习记录等都无法长期保存。"
                ),

                practice(
                    "练习 58：生活中的数据",
                    "列出 5 种你每天使用的软件会保存到文件或其他持久化存储中的数据，并思考这些数据为什么不能只放在变量里。"
                )

            ]
        );

py_08_01.outcomes = [
    "说明变量与文件在生命周期和持久性上的区别。",
    "根据程序需求判断数据应保存在内存、普通文件还是其他持久化介质中。"
];

export default py_08_01;
