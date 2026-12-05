/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 16
   命令行参数与日志：让文件分析器更易用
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
    lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-07-16",
    "命令行参数与日志：让文件分析器更易用",
    "在独立的项目文件分析器基础上，认识 argparse、logging 和 shutil，让标准库工具更接近真实命令行程序。",
    [
        paragraph("上一节完成了项目文件分析器：它可以扫描目录、统计文件类型和大小，并生成 JSON 报告。现在继续改进这个独立工具。实际使用时，用户不应该只能修改源代码来改变扫描目录、报告位置或日志级别。Python 标准库提供 argparse 处理命令行参数，logging 记录程序运行过程。"),
        callout("本节不引入第三方依赖", "argparse、logging 和 shutil 都属于 Python 标准库。它们不需要 pip install，可以直接导入使用。"),
        heading("为什么不继续手动读取 sys.argv"),
        paragraph("第十一节认识过 sys.argv。它适合查看简单的命令行参数，但当程序参数变多，就需要自己处理参数顺序、缺失值、默认值和错误提示。argparse 专门解决这个问题，还能自动生成帮助信息。"),
        code(`import argparse

parser = argparse.ArgumentParser(
    description="扫描目录并生成项目文件分析报告"
)

parser.add_argument(
    "root",
    help="需要分析的目录"
)
parser.add_argument(
    "-o",
    "--output",
    default="project_report.json",
    help="JSON 报告保存路径"
)
parser.add_argument(
    "--top",
    type=int,
    default=5,
    help="报告中列出最大的文件数量"
)

args = parser.parse_args()

print(args.root)
print(args.output)
print(args.top)`, "argparse：定义命令行参数"),
        paragraph("位置参数 root 是必填的；--output 和 --top 是可选参数。type=int 让 argparse 在解析阶段把 top 转换成整数，输入不合法时会自动显示错误，而不是等到业务代码运行到一半才失败。"),
        heading("把命令行参数接入分析器"),
        paragraph("上一节的 analyze_project() 可以继续负责扫描和统计。我们只需要让它接收 top_n 参数，控制最大文件列表的长度；main() 则负责解析参数、调用函数和保存报告。"),
        code(`# 在 project_analyzer.py 中增加 argparse
import argparse
import json
import logging
from pathlib import Path

# analyze_project(root, output_file=None, top_n=5)
# 和 save_report(report, output_file) 沿用上一节的实现


def main():
    parser = argparse.ArgumentParser(
        description="分析项目目录并生成 JSON 报告"
    )
    parser.add_argument("root", help="待分析目录")
    parser.add_argument(
        "-o", "--output",
        default="project_report.json",
        help="报告输出路径"
    )
    parser.add_argument(
        "--top",
        type=int,
        default=5,
        help="列出最大的文件数量"
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="显示详细运行日志"
    )

    args = parser.parse_args()

    logging.basicConfig(
        level=logging.INFO if args.verbose else logging.WARNING,
        format="%(levelname)s: %(message)s"
    )

    if args.top < 0:
        parser.error("--top 不能小于 0")

    try:
        logging.info("开始扫描：%s", args.root)
        report = analyze_project(
            args.root,
            output_file=args.output,
            top_n=args.top
        )
        save_report(report, args.output)
        logging.info("扫描完成，共发现 %s 个文件", report["total_files"])
        print(f"报告已保存：{args.output}")

    except (OSError, ValueError) as error:
        logging.error("分析失败：%s", error)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())`, "改进后的命令行入口"),
        paragraph("这里假设你把上一节 analyze_project() 的函数签名扩展为 analyze_project(root, output_file=None, top_n=5)，并把 largest_files 的切片从固定的 [:5] 改成 [:top_n]。扫描与统计逻辑仍留在原函数中，不要把它们重新写进 main()。"),
        heading("运行时查看帮助"),
        paragraph("argparse 会根据参数定义自动生成帮助信息。用户不需要阅读源代码，也可以知道程序支持哪些选项。"),
        code(`# 查看帮助
python project_analyzer.py --help

# 分析指定目录
python project_analyzer.py ./my_project

# 自定义报告位置
python project_analyzer.py ./my_project -o ./reports/summary.json

# 只列出最大的 10 个文件，并显示运行日志
python project_analyzer.py ./my_project --top 10 --verbose`, "命令行使用示例", "bash"),
        heading("logging：记录程序运行过程"),
        paragraph("print() 适合向用户展示结果，但不适合承担所有运行记录。真实程序需要知道什么时候开始扫描、扫描了多少文件、报告写到了哪里，以及发生了什么错误。logging 提供不同级别的日志：DEBUG、INFO、WARNING、ERROR 和 CRITICAL。"),
        code(`import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s"
)

logging.debug("调试细节")
logging.info("开始扫描目录")
logging.warning("发现一个空目录")
logging.error("报告保存失败")`, "logging：不同级别的日志"),
        concepts([
            "DEBUG：开发调试时需要的细节",
            "INFO：程序正常运行的重要节点",
            "WARNING：出现值得注意但不一定中断的问题",
            "ERROR：某项操作失败",
            "CRITICAL：严重错误，程序可能无法继续"
        ]),
        note("不要用日志代替结果输出", "日志用于记录程序运行过程；面向用户的最终统计结果仍然可以使用 print() 展示。大型项目还可以把日志写入文件，并设置轮转策略。"),
        heading("shutil：文件与目录的高层操作"),
        paragraph("标准库中的 shutil 提供复制文件、复制目录、移动文件和删除目录树等高层操作。它并不是本分析器的必需模块，但在文件自动化任务中非常常见。涉及删除和覆盖时必须格外谨慎，先确认目标路径，再执行操作。"),
        code(`from pathlib import Path
import shutil

source = Path("reports/summary.json")
backup_dir = Path("backup")

backup_dir.mkdir(parents=True, exist_ok=True)

if source.is_file():
    destination = backup_dir / source.name
    shutil.copy2(source, destination)
    print(f"已备份到：{destination}")`, "使用 shutil 备份报告"),
        paragraph("copy2() 会尽可能保留文件元数据。这里先确认源文件存在，再创建备份目录并复制。不要在不理解目标路径的情况下使用 rmtree() 等递归删除操作。"),
        heading("把工具使用方式写进帮助信息"),
        paragraph("一个实用命令行程序不仅要能运行，还要能解释自己的用法。argparse 的 help、参数类型和默认值能降低使用门槛；logging 则帮助开发者定位运行问题。这些能力与业务计算相互独立，应该放在程序入口和运行配置附近。"),
        practice("练习 78：增加文件类型过滤", "给分析器增加 --extension 参数，只统计指定扩展名的文件。允许用户重复传入该参数，例如 --extension .py --extension .json。"),
        practice("练习 79：增加日志文件", "增加 --log-file 参数，把运行日志写入文件。注意不要让日志文件本身被统计进扫描结果。"),
        practice("练习 80：增加报告备份", "使用 shutil.copy2() 在覆盖已有报告前创建备份。测试目标文件不存在和目标目录不存在的情况。"),
        thinking("为什么 argparse、logging 不应该写进 analyze_project()？", "analyze_project() 的职责是分析目录并返回数据。命令行解析和日志配置属于程序运行入口。把这些关注点分开，函数就能在测试、其他脚本或图形界面中复用。"),
        checklist([
            "我能使用 argparse 定义位置参数和可选参数",
            "我能通过 --help 查看命令行帮助",
            "我能使用 type、default 和 action 配置参数",
            "我理解 logging 的常见日志级别",
            "我能区分日志记录与面向用户的结果输出",
            "我知道 shutil 可以执行常见文件复制操作",
            "我会在执行覆盖或删除操作前检查目标路径",
            "我能让命令行入口保持简洁，不把业务逻辑全部写进 main()"
        ]),
        note("下一步", "到这里，标准库已经不再只是模块清单：你可以组合路径、统计、时间、JSON、命令行参数、日志和文件操作，构建一个更完整的独立工具。")
    ]
);

section.outcomes = [
    "使用 argparse 定义位置参数、可选参数、默认值和参数类型，并生成命令行帮助。",
    "使用 logging 记录程序运行状态，并区分日志级别与用户结果输出。",
    "使用 shutil 复制文件并理解高风险文件操作需要进行路径检查。",
    "将命令行解析、日志配置与文件分析业务逻辑保持分离。"
];

export const py_07_16 = section;
export default py_07_16;
