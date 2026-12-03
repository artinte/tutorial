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


export const py_09_09 = lesson(
            "py-09-09",

            "调试的核心：不是乱改代码",

            "建立真正的 Debug 方法。",

            [

                paragraph(
                    "很多初学者遇到 Bug 后会开始不断修改代码，希望“改到它不报错为止”。这种方法通常会让问题越来越复杂。"
                ),

                paragraph(
                    "调试应该是一个有步骤的调查过程。"
                ),

                diagram(
                    "Debug 工作流",
                    `
                    <div class="debug-workflow">

                        <div class="debug-step">
                            <strong>1</strong>
                            <span>复现</span>
                            <small>让 Bug 稳定出现</small>
                        </div>

                        <div class="debug-arrow">→</div>

                        <div class="debug-step">
                            <strong>2</strong>
                            <span>观察</span>
                            <small>输入是什么？</small>
                        </div>

                        <div class="debug-arrow">→</div>

                        <div class="debug-step">
                            <strong>3</strong>
                            <span>缩小</span>
                            <small>问题在哪一段？</small>
                        </div>

                        <div class="debug-arrow">→</div>

                        <div class="debug-step">
                            <strong>4</strong>
                            <span>验证</span>
                            <small>假设是否成立？</small>
                        </div>

                        <div class="debug-arrow">→</div>

                        <div class="debug-step highlight">
                            <strong>5</strong>
                            <span>修复</span>
                            <small>改最少的代码</small>
                        </div>

                        <div class="debug-arrow">→</div>

                        <div class="debug-step">
                            <strong>6</strong>
                            <span>回归</span>
                            <small>确认没有引入新问题</small>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "先复现问题",
                    "记录触发条件",
                    "确认输入",
                    "检查中间变量",
                    "缩小问题范围",
                    "提出假设",
                    "验证假设",
                    "修改最少的代码",
                    "重新运行",
                    "检查是否产生新的问题"
                ]),

                callout(
                    "Debug 的本质",
                    "调试不是猜，而是不断减少未知信息。"
                ),

                practice(
                    "练习 75：Bug 调查",
                    "给你一段错误程序，不允许立即修改代码。第一步只允许你打印或观察输入和中间结果，然后写出你认为最可能的问题。"
                ),

                thinking(
                    "为什么“改一行试试”不是好的调试方法？",
                    "因为你不知道问题为什么消失，也无法确认修改是否真正解决了根因。好的调试应该建立在证据上。"
                )

            ]
        );


py_09_09.outcomes = [
    "按复现、观察、假设、验证和修复的顺序开展调试",
    "通过最小化问题范围避免无依据地修改代码"
];


export default py_09_09;
