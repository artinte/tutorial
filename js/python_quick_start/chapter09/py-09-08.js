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


export const py_09_08 = lesson(
            "py-09-08",

            "assert：验证程序自己的假设",

            "区分用户输入验证和开发阶段的程序内部检查。",

            [

                paragraph(
                    "assert 用于表达程序开发者认为应该成立的条件。如果条件不成立，Python 会抛出 AssertionError。"
                ),

                code(
                    `def average(numbers):

    assert len(numbers) > 0

    return sum(numbers) / len(numbers)


print(average([10, 20, 30]))`,
                    "assert"
                ),

                paragraph(
                    "assert 和 raise 并不是完全相同的用途。raise 更适合明确处理程序运行中的业务条件；assert 更适合表达开发者对程序内部状态的假设。"
                ),

                code(
                    `def get_first(items):

    assert items, "列表不能为空"

    return items[0]`,
                    "检查内部假设"
                ),

                diagram(
                    "raise 与 assert",
                    `
                    <div class="assert-compare">

                        <div class="assert-card">
                            <strong>raise</strong>
                            <span>业务条件 / 输入验证</span>
                            <small>“这个输入不合法”</small>
                        </div>

                        <div class="assert-card highlight">
                            <strong>assert</strong>
                            <span>开发者假设</span>
                            <small>“这里按设计应该成立”</small>
                        </div>

                    </div>
                    `
                ),

                note(
                    "不要把 assert 当作所有输入验证工具",
                    "用户输入、文件数据和外部数据通常应该使用明确的验证逻辑与 raise，而不是依赖 assert。"
                ),

                practice(
                    "练习 74：程序状态",
                    "为一个排序函数增加内部条件检查，确保输入满足你设计的前提。"
                )

            ]
        );


py_09_08.outcomes = [
    "使用 assert 检查开发阶段必须成立的内部假设",
    "区分断言与面向用户输入的正式校验"
];


export default py_09_08;
