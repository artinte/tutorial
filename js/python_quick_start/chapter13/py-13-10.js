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


export const py_13_10 = lesson(
            "py-13-10",

            "命令行工具：让程序真正成为工具",

            "把 Python 程序从一次性脚本提升为可以被别人调用的命令行工具。",

            [

                paragraph(
                    "当程序开始具有配置、日志、多个处理步骤之后，它已经不应该只依赖修改源码来运行。命令行接口可以让程序成为真正的小工具。"
                ),

                code(
                    `import argparse


parser = argparse.ArgumentParser(
    description="数据处理工具"
)


parser.add_argument(
    "input",
    help="输入文件"
)


parser.add_argument(
    "--output",
    default="report.txt",
    help="输出文件"
)


args = parser.parse_args()


print("输入：", args.input)
print("输出：", args.output)`,
                    "argparse"
                ),

                paragraph(
                    "相比直接读取 sys.argv，argparse 可以自动处理参数定义、帮助信息和错误提示，更适合真正的 CLI 程序。"
                ),

                code(
                    `python report.py scores.csv

python report.py scores.csv --output result.txt

python report.py --help`,
                    "命令行调用",
                    "bash"
                ),

                practice(
                    "项目练习 93：成绩分析 CLI",

                    "把成绩报告程序改造成 CLI 工具。支持输入文件、输出文件以及详细程度等参数。"
                )
            ]
        );


py_13_10.outcomes = [
    "使用 argparse 定义命令行参数、选项和帮助信息",
    "通过命令行参数控制输入目录、配置文件和输出位置"
];


export default py_13_10;
