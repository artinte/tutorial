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


export const py_09_06 = lesson(
            "py-09-06",

            "raise：主动让程序报告错误",

            "异常不只是 Python 自动产生的，也可以由程序主动抛出。",

            [

                paragraph(
                    "有时候程序虽然没有发生 Python 层面的错误，但输入的数据已经不符合业务规则。这时候程序可以主动 raise 一个异常。"
                ),

                code(
                    `def set_age(age):

    if age < 0:
        raise ValueError(
            "年龄不能小于 0"
        )

    return age`,
                    "主动抛出异常"
                ),

                code(
                    `def divide(a, b):

    if b == 0:
        raise ValueError(
            "除数不能为 0"
        )

    return a / b`,
                    "验证参数"
                ),

                paragraph(
                    "raise 的意义不是“让程序崩溃”，而是明确告诉调用者：当前输入或者状态不符合函数要求。调用者可以决定是否捕获这个异常。"
                ),

                diagram(
                    "异常的传播",
                    `
                    <div class="raise-flow">

                        <div class="raise-function">
                            <strong>函数</strong>
                            <span>发现无效状态</span>
                        </div>

                        <div class="raise-arrow">↓ raise</div>

                        <div class="raise-error">
                            <strong>ValueError</strong>
                            <span>携带错误信息</span>
                        </div>

                        <div class="raise-arrow">↓</div>

                        <div class="raise-caller">
                            <strong>调用者</strong>
                            <span>决定处理还是继续抛出</span>
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 70：数据验证",
                    "为一个成绩函数添加验证：成绩必须在 0～100 之间，否则 raise ValueError。"
                ),

                practice(
                    "练习 71：参数验证",
                    "编写一个函数创建用户，要求用户名不能为空，年龄不能为负数。"
                ),

                thinking(
                    "为什么函数应该主动验证参数？",
                    "越靠近错误发生的位置发现问题，越容易定位。如果一个无效数据一路传到程序深处才出错，调试成本会大很多。"
                )

            ]
        );


py_09_06.outcomes = [
    "使用 raise 对非法参数和不满足的业务条件主动报错",
    "选择合适的内置异常类型表达错误原因"
];


export default py_09_06;
