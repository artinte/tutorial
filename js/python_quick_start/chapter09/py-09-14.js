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


export const py_09_14 = lesson(
            "py-09-14",

            "测试：如何防止 Bug 再回来？",

            "从“修复 Bug”进一步走向“验证修复”。",

            [

                paragraph(
                    "如果你修复了一个 Bug，却没有测试，很可能过几天修改另一部分代码时，这个 Bug 又重新出现。"
                ),

                paragraph(
                    "测试的核心思想是：给程序准备明确的输入，并检查它是否产生预期结果。"
                ),

                code(
                    `def add(a, b):
    return a + b


assert add(2, 3) == 5
assert add(-1, 1) == 0`,
                    "最简单的测试"
                ),

                code(
                    `import unittest


def add(a, b):
    return a + b


class TestAdd(unittest.TestCase):

    def test_positive(self):
        self.assertEqual(
            add(2, 3),
            5
        )

    def test_negative(self):
        self.assertEqual(
            add(-1, 1),
            0
        )


if __name__ == "__main__":
    unittest.main()`,
                    "unittest"
                ),

                diagram(
                    "测试与 Debug",
                    `
                    <div class="testing-debug-loop">

                        <div class="testing-step">
                            <strong>发现 Bug</strong>
                        </div>

                        <div class="testing-arrow">→</div>

                        <div class="testing-step">
                            <strong>修复</strong>
                        </div>

                        <div class="testing-arrow">→</div>

                        <div class="testing-step highlight">
                            <strong>加入测试</strong>
                        </div>

                        <div class="testing-arrow">→</div>

                        <div class="testing-step">
                            <strong>以后自动验证</strong>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "一个非常重要的开发习惯是：修复一个容易复发的 Bug 后，考虑为它增加一个测试。"
                ),

                practice(
                    "练习 83：测试计算函数",
                    "为 add、subtract、multiply、divide 编写 unittest。"
                ),

                practice(
                    "练习 84：测试边界条件",
                    "为一个计算平均值的函数测试空列表、单元素列表和正常列表。"
                ),

                thinking(
                    "为什么测试不是“写完程序之后才做”？",
                    "测试不仅用于最终检查，也可以帮助开发者设计更清晰的函数接口和行为。"
                )

            ]
        );


py_09_14.outcomes = [
    "编写 unittest 测试用例并运行测试套件",
    "使用断言验证正常输入、异常输入和边界条件"
];


export default py_09_14;
