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


export const py_13_04 = lesson(
            "py-13-04",

            "配置驱动：不要把规则全部写死",

            "真正可维护的自动化程序应该尽量把经常变化的规则从代码中分离出来。",

            [

                paragraph(
                    "假设你写了一个文件整理程序。今天需要整理图片，明天需要整理视频，后天又要修改目标目录。如果每次都修改 Python 源代码，自动化程序就失去了很大一部分价值。"
                ),

                paragraph(
                    "一个常见的解决方案是使用配置文件。JSON 是一个非常适合入门的选择。"
                ),

                code(
                    `{
    "rules": {
        ".jpg": "images",
        ".png": "images",
        ".mp4": "videos",
        ".pdf": "documents"
    },

    "overwrite": false
}`,
                    "config.json",
                    "json"
                ),

                code(
                    `import json
from pathlib import Path


config_path = Path("config.json")

with config_path.open(
    "r",
    encoding="utf-8"
) as f:

    config = json.load(f)


rules = config["rules"]

print(rules)`,
                    "读取配置"
                ),

                paragraph(
                    "这样以后修改自动化规则时，不一定需要修改程序本身。代码负责“怎么做”，配置负责“做什么”。"
                ),

                concepts([
                    "代码：执行机制",
                    "配置：业务规则",
                    "数据：需要处理的对象",
                    "日志：程序执行留下的记录"
                ]),

                practice(
                    "项目练习 88：配置驱动的文件整理器",

                    "把前面的文件整理器改造成配置驱动版本。要求：扩展名和目标目录全部来自 JSON 配置文件。"
                )
            ]
        );


py_13_04.outcomes = [
    "使用 json.load() 读取 JSON 配置并提取规则",
    "将扩展名与目标目录映射从代码迁移到配置文件"
];


export default py_13_04;
