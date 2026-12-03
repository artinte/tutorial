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


export const py_09_12 = lesson(
            "py-09-12",

            "logging：让程序自己留下线索",

            "从开发阶段 Debug 进入真实程序运行时的日志系统。",

            [

                paragraph(
                    "print 非常适合临时调试，但正式程序通常需要 logging。日志可以记录程序什么时候运行、做了什么、出现了什么问题。"
                ),

                code(
                    `import logging

logging.basicConfig(
    level=logging.INFO
)

logging.info("程序开始")

value = 20

logging.info(
    "当前 value = %s",
    value
)`,
                    "基础 logging"
                ),

                code(
                    `import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s "
           "%(levelname)s "
           "%(message)s"
)

logging.info("开始处理数据")
logging.warning("发现缺失数据")
logging.error("读取文件失败")`,
                    "不同日志级别"
                ),

                diagram(
                    "日志级别",
                    `
                    <div class="logging-levels">

                        <div class="log-level">
                            <strong>DEBUG</strong>
                            <span>详细调试信息</span>
                        </div>

                        <div class="log-level">
                            <strong>INFO</strong>
                            <span>正常运行信息</span>
                        </div>

                        <div class="log-level">
                            <strong>WARNING</strong>
                            <span>值得注意的问题</span>
                        </div>

                        <div class="log-level">
                            <strong>ERROR</strong>
                            <span>发生错误</span>
                        </div>

                        <div class="log-level">
                            <strong>CRITICAL</strong>
                            <span>严重问题</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "日志和异常处理是两件不同的事情。异常描述“程序发生了什么问题”，日志则帮助开发者记录“程序运行过程中发生了什么”。两者经常一起使用。"
                ),

                practice(
                    "练习 79：程序日志",
                    "给一个文件处理程序增加 logging，记录开始处理、处理成功、文件不存在以及异常情况。"
                ),

                practice(
                    "练习 80：日志分析",
                    "读取一份日志文件，统计 INFO、WARNING 和 ERROR 分别出现了多少次。"
                )

            ]
        );


py_09_12.outcomes = [
    "配置 logging 并使用不同日志级别记录运行信息",
    "为异常记录上下文而不是只输出模糊提示"
];


export default py_09_12;
