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


export const py_13_02 = lesson(
            "py-13-02",

            "扫描文件系统：先发现任务",

            "自动化程序首先需要知道“现在有什么”。学习如何把目录扫描变成一个可处理的数据流。",

            [

                paragraph(
                    "前面的章节已经学习过 pathlib。现在我们不再只是介绍 Path 的方法，而是把文件系统当成自动化程序的数据源。"
                ),

                code(
                    `from pathlib import Path


root = Path("data")

for path in root.rglob("*"):

    if path.is_file():

        print(path)`,
                    "递归扫描目录"
                ),

                paragraph(
                    "rglob() 可以递归发现目录中的文件。这样一个目录就可以被转换成 Python 可以继续处理的数据流。"
                ),

                code(
                    `from pathlib import Path


root = Path("data")

files = (
    path
    for path in root.rglob("*")
    if path.is_file()
)

for path in files:

    print(path.name)`,
                    "把文件系统变成迭代器"
                ),

                callout(
                    "重要",

                    "这里开始把第 11 章的迭代器、生成器思想真正用于工程。不要急着把所有文件放进 list。面对大量文件时，惰性遍历可以减少不必要的内存占用。"
                ),

                practice(
                    "项目练习 86：文件扫描器",

                    "编写一个文件扫描器，递归遍历一个目录，并统计不同扩展名的文件数量。",

                    `from pathlib import Path


root = Path("data")

counts = {}

for path in root.rglob("*"):

    if not path.is_file():
        continue

    suffix = path.suffix.lower()

    counts[suffix] = counts.get(suffix, 0) + 1

print(counts)`
                )
            ]
        );


py_13_02.outcomes = [
    "使用 pathlib.rglob() 递归发现目录中的文件",
    "使用生成器表达式惰性筛选文件，并按扩展名统计数量"
];


export default py_13_02;
