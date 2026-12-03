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


export const py_15_05 = lesson(
            "py-15-05",

            "测试的下一步：Mock 与边界",

            "测试不是简单地运行一次函数，而是验证程序在各种情况下是否仍然正确。",

            [

                paragraph(
                    "第 9 章已经介绍过测试。本节继续向工程实践推进。"
                ),

                paragraph(
                    "真实程序经常依赖文件系统、时间、网络、数据库等外部资源。如果每次测试都真的访问这些资源，测试会变慢、变得不稳定，也难以制造特定错误。"
                ),

                code(
                    `from unittest.mock import Mock


service = Mock()


service.get_user.return_value = {
    "name": "Alice"
}


user = service.get_user(
    123
)


print(user)

service.get_user.assert_called_once_with(
    123
)`,
                    "Mock 基础"
                ),

                concepts([
                    "测试纯函数",
                    "测试边界条件",
                    "模拟外部依赖",
                    "验证函数是否被正确调用",
                    "测试失败路径"
                ]),

                practice(
                    "练习 114：为服务添加 Mock",

                    "为一个依赖外部数据源的函数编写测试，并使用 Mock 模拟数据源。"
                )
            ]
        );


py_15_05.outcomes = [
    "使用 Mock 隔离外部依赖并测试边界行为",
    "为异常输入、外部服务失败和边界值设计自动化测试"
];


export default py_15_05;
