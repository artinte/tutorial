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


export const py_13_05 = lesson(
            "py-13-05",

            "日志：让自动化程序留下证据",

            "一个自动运行的程序不能只依赖 print。日志是自动化系统理解过去发生了什么的重要手段。",

            [

                paragraph(
                    "人工运行程序时，可以盯着终端观察。但如果程序半夜自动运行，第二天才发现结果不对，你需要知道昨天到底发生了什么。"
                ),

                code(
                    `import logging


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s "
           "%(levelname)s "
           "%(message)s"
)


logging.info("任务开始")

logging.warning("发现一个未知文件")

logging.error("处理文件失败")`,
                    "logging 基础"
                ),

                paragraph(
                    "logging 比 print 更适合长期运行的程序，因为它可以区分日志级别，并进一步输出到文件、控制台或其他日志系统。"
                ),

                code(
                    `import logging


logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    encoding="utf-8"
)


logging.info("自动化任务开始")
logging.info("读取配置")
logging.info("处理数据")
logging.info("任务结束")`,
                    "记录到日志文件"
                ),

                concepts([
                    "DEBUG：调试信息",
                    "INFO：正常运行信息",
                    "WARNING：值得注意的问题",
                    "ERROR：处理失败",
                    "CRITICAL：严重错误"
                ]),

                practice(
                    "项目练习 89：带日志的自动化程序",

                    "为前面的文件整理器加入 logging。要求：记录开始时间、扫描数量、成功数量、跳过数量和失败数量。"
                )
            ]
        );


py_13_05.outcomes = [
    "使用 logging 配置日志级别、格式和输出位置",
    "为任务记录开始、成功、跳过和失败等关键事件"
];


export default py_13_05;
