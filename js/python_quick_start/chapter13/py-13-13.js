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


export const py_13_13 = lesson(
            "py-13-13",

            "任务调度：让程序自己运行",

            "自动化的最终目标之一，是让任务不再依赖人工启动。",

            [

                paragraph(
                    "当一个程序已经可以稳定完成任务后，下一个问题自然出现：能不能每天自动运行？"
                ),

                paragraph(
                    "在真实环境中，Python 程序通常不会自己负责“每天几点执行”。更常见的方式是由操作系统或外部调度系统负责启动 Python 程序。"
                ),

                concepts([
                    "Windows Task Scheduler",
                    "Linux cron",
                    "systemd timer",
                    "CI/CD 定时任务",
                    "外部任务调度系统"
                ]),

                code(
                    `python report.py data/scores.csv`,
                    "任务调度器最终执行的仍然是普通程序",
                    "bash"
                ),

                paragraph(
                    "因此，一个好的自动化程序应该尽量做到：启动方式清晰、参数明确、日志完整、失败状态可判断。"
                ),

                thinking(
                    "系统思维",

                    "真正的自动化不是“让程序自己跑起来”，而是建立一个从触发、执行、记录到失败恢复的完整闭环。"
                )
            ]
        );


py_13_13.outcomes = [
    "说明定时调度与任务执行逻辑之间的边界",
    "设计可重复触发且能记录执行结果的调度任务"
];


export default py_13_13;
