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


export const py_09_07 = lesson(
            "py-09-07",

            "自定义异常",

            "当项目变大后，让错误拥有清晰的业务语义。",

            [

                paragraph(
                    "Python 提供了很多内置异常，但真实项目有时需要表达更具体的业务错误。例如库存不足、账户余额不足、课程不存在等。"
                ),

                code(
                    `class InsufficientStockError(Exception):
    pass


def buy(stock, quantity):

    if quantity > stock:
        raise InsufficientStockError(
            "库存不足"
        )

    return stock - quantity


print(buy(10, 3))`,
                    "自定义异常"
                ),

                code(
                    `class InvalidScoreError(ValueError):
    pass


def set_score(score):

    if not 0 <= score <= 100:
        raise InvalidScoreError(
            "成绩必须在 0 到 100 之间"
        )

    return score`,
                    "继承已有异常"
                ),

                paragraph(
                    "自定义异常的意义是让调用者可以根据业务语义进行处理，而不是所有问题都只能通过一个模糊的 ValueError 表达。"
                ),

                diagram(
                    "异常层次",
                    `
                    <div class="custom-exception-tree">

                        <div class="exception-root">
                            Exception
                        </div>

                        <div class="exception-tree-line">↓</div>

                        <div class="exception-middle">
                            ValueError
                        </div>

                        <div class="exception-tree-line">↓</div>

                        <div class="exception-custom">
                            InvalidScoreError
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 72：库存异常",
                    "创建 InsufficientStockError，并让购买函数在库存不足时抛出它。"
                ),

                practice(
                    "练习 73：用户异常",
                    "为用户注册系统创建一个 InvalidUsernameError。"
                )

            ]
        );


py_09_07.outcomes = [
    "定义继承自 Exception 的自定义异常类",
    "在业务代码中捕获并区分特定业务异常"
];


export default py_09_07;
