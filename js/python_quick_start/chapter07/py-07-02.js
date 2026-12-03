/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 02
   不要背函数：建立标准库地图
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

export const py_07_02 = lesson(
            "py-07-02",

            "不要背函数：建立标准库地图",

            "从“记 API”升级到“按问题寻找工具”。这是学习标准库最重要的一步。",

            [

                paragraph(
                    "标准库非常大。即使是经验丰富的 Python 开发者，也不会试图记住每一个函数、参数和类。更合理的方法是记住不同模块解决什么类型的问题。"
                ),

                paragraph(
                    "例如，当你看到“路径”这个问题时，会想到 pathlib；看到“JSON”时，会想到 json；看到“正则表达式”时，会想到 re；看到“词频统计”时，会想到 collections。具体函数叫什么，可以在需要的时候查文档。"
                ),

                diagram(
                    "问题 → 标准库",
                    `
                    <div class="stdlib-map">

                        <div class="stdlib-map-column">
                            <div class="stdlib-map-title">我遇到的问题</div>

                            <div class="stdlib-map-item">处理文件路径</div>
                            <div class="stdlib-map-item">处理日期</div>
                            <div class="stdlib-map-item">读取 JSON</div>
                            <div class="stdlib-map-item">统计频率</div>
                            <div class="stdlib-map-item">匹配文本</div>
                            <div class="stdlib-map-item">生成随机数据</div>
                            <div class="stdlib-map-item">遍历目录</div>
                        </div>

                        <div class="stdlib-map-arrow">
                            →
                        </div>

                        <div class="stdlib-map-column">
                            <div class="stdlib-map-title">想到的模块</div>

                            <div class="stdlib-map-item strong">pathlib</div>
                            <div class="stdlib-map-item strong">datetime</div>
                            <div class="stdlib-map-item strong">json</div>
                            <div class="stdlib-map-item strong">collections</div>
                            <div class="stdlib-map-item strong">re</div>
                            <div class="stdlib-map-item strong">random</div>
                            <div class="stdlib-map-item strong">pathlib</div>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "路径 → pathlib",
                    "文件系统与环境 → os",
                    "程序参数与解释器环境 → sys",
                    "日期时间 → datetime",
                    "JSON → json",
                    "CSV → csv",
                    "正则表达式 → re",
                    "词频和计数 → collections",
                    "统计 → statistics",
                    "数学 → math",
                    "随机与抽样 → random",
                    "高效迭代 → itertools",
                    "函数工具 → functools"
                ]),

                note(
                    "不要追求“全记住”",
                    "标准库的正确学习方式更接近地图导航：知道目的地属于哪个区域，到了以后再看具体道路。"
                ),

                practice(
                    "练习 52：标准库地图",
                    "为下面的问题选择合适的标准库领域：扫描目录、读取 JSON、计算平均值、查找文本模式、处理日期、统计元素出现次数。"
                ),

                practice(
                    "练习 53：反向思考",
                    "看到 pathlib、json、datetime、re、collections 这些名字时，分别说出它们主要解决什么问题。"
                ),

                thinking(
                    "为什么经验丰富的程序员仍然查文档？",
                    "因为软件开发中的知识不是“永远记住所有 API”，而是知道问题在哪里、如何搜索、如何验证，以及如何阅读官方文档。"
                )

            ]
        );

py_07_02.outcomes = [
    "把一个实际需求分类到文件、时间、文本、数据结构、统计或系统等领域，并选出候选模块。",
    "使用标准库文档目录和模块页面定位 API，确认参数、返回值及适用条件。"
];

export default py_07_02;
