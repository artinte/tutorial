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


export const py_13_09 = lesson(
            "py-13-09",

            "幂等性：为什么自动化程序可以重复运行？",

            "一个优秀的自动化任务应该尽量做到重复执行不会产生灾难性的副作用。",

            [

                paragraph(
                    "这是很多初学者第一次接触自动化工程时容易忽略的问题。"
                ),

                paragraph(
                    "例如，一个程序把 input/report.csv 处理成 output/report.txt。如果程序执行了一半突然崩溃，再运行一次会发生什么？"
                ),

                paragraph(
                    "如果程序每次运行都会重复追加数据、重复移动文件或者覆盖重要结果，那么它就很难成为可靠的自动化任务。"
                ),

                concepts([
                    "检查目标是否已经存在",
                    "区分已处理和未处理的数据",
                    "使用临时文件避免生成半成品",
                    "任务完成后再标记状态",
                    "失败后可以重新运行",
                    "重复运行不会破坏已有结果"
                ]),

                code(
                    `from pathlib import Path


source = Path("input/data.csv")
target = Path("output/data.txt")


if target.exists():

    print("已经处理过，跳过")

else:

    text = source.read_text(
        encoding="utf-8"
    )

    target.write_text(
        text,
        encoding="utf-8"
    )

    print("处理完成")`,
                    "简单的幂等处理"
                ),

                callout(
                    "工程概念",

                    "幂等性是自动化系统非常重要的概念。因为真正的自动化环境中，失败、重试、重复执行都是正常情况。"
                ),

                practice(
                    "项目练习 92：可重复运行的数据处理器",

                    "改造成绩报告项目，使它可以重复运行。要求：已经生成且有效的报告不重复生成；处理中断后再次执行能够继续完成。"
                )
            ]
        );


py_13_09.outcomes = [
    "解释幂等性，并识别重复运行可能造成的副作用",
    "为文件或数据任务设计去重、状态检查和安全重跑策略"
];


export default py_13_09;
