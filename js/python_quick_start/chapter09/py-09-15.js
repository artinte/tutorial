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


export const py_09_15 = lesson(
            "py-09-15",

            "防御式编程：让错误尽早暴露",

            "建立更加可靠的程序设计习惯。",

            [

                paragraph(
                    "所谓防御式编程，不是让程序到处写 try/except，而是主动考虑：哪些输入可能不合法？哪些状态不应该出现？哪些外部条件可能失败？"
                ),

                diagram(
                    "错误越早发现越容易处理",
                    `
                    <div class="defensive-programming">

                        <div class="defensive-stage">
                            <strong>输入边界</strong>
                            <span>立即验证</span>
                        </div>

                        <div class="defensive-arrow">→</div>

                        <div class="defensive-stage">
                            <strong>函数边界</strong>
                            <span>检查参数</span>
                        </div>

                        <div class="defensive-arrow">→</div>

                        <div class="defensive-stage">
                            <strong>数据处理</strong>
                            <span>保持假设成立</span>
                        </div>

                        <div class="defensive-arrow">→</div>

                        <div class="defensive-stage highlight">
                            <strong>输出</strong>
                            <span>验证结果</span>
                        </div>

                    </div>
                    `
                ),

                code(
                    `def calculate_average(scores):

    if not scores:
        raise ValueError(
            "scores 不能为空"
        )

    for score in scores:

        if not 0 <= score <= 100:
            raise ValueError(
                "成绩必须在 0～100 之间"
            )

    return sum(scores) / len(scores)`,
                    "防御式设计"
                ),

                concepts([
                    "尽早验证输入",
                    "明确函数前置条件",
                    "不要让无效数据继续传播",
                    "错误信息应该清晰",
                    "只处理真正知道如何处理的异常",
                    "关键逻辑应该有测试"
                ]),

                practice(
                    "练习 85：成绩系统",
                    "完善一个成绩分析函数：检查列表不能为空、成绩必须在 0～100、输入必须是数字，并为这些条件编写测试。"
                )

            ]
        );


py_09_15.outcomes = [
    "在数据进入核心逻辑前验证类型、范围和结构",
    "将错误尽早暴露并为外部输入设置清晰的校验边界"
];


export default py_09_15;
