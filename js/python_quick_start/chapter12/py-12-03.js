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


export const py_12_03 = lesson(
            "py-12-03",
            "高内聚与低耦合",
            "理解优秀程序结构背后的两个重要概念。",
            [

                paragraph(
                    "设计程序时经常会听到两个词：高内聚（High Cohesion）和低耦合（Low Coupling）。"
                ),

                paragraph(
                    "高内聚意味着一个模块内部的代码都围绕一个比较明确的问题展开。低耦合意味着模块之间不要互相依赖太多内部细节。"
                ),

                diagram(
                    "高内聚",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>PaymentService</strong>
                            <span>创建支付</span>
                            <span>查询支付</span>
                            <span>取消支付</span>
                            <span>支付状态</span>
                        </div>
                    `,
                    "一个模块内部的功能围绕同一个领域。"
                ),

                diagram(
                    "低耦合",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>OrderService</strong>
                            </div>

                            <div class="diagram-arrow">→</div>

                            <div class="diagram-box">
                                <strong>Payment Interface</strong>
                            </div>
                        </div>
                    `,
                    "调用方依赖稳定的能力，而不是依赖具体实现细节。"
                ),

                paragraph(
                    "低耦合的价值非常明显：如果支付服务从支付宝换成其他支付方式，订单系统不应该需要大规模修改。"
                ),

                thinking(
                    "思考",
                    "如果 OrderService 里面写死了 AlipayClient，那么以后增加 WeChatPay 时需要修改多少代码？"
                )
            ]
        );


py_12_03.outcomes = [
    "解释高内聚与低耦合的含义",
    "分析具体依赖如何增加模块之间的修改成本"
];


export default py_12_03;
