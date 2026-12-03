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


export const py_12_06 = lesson(
            "py-12-06",
            "Factory Pattern：把对象创建集中起来",
            "理解为什么对象创建本身也可能成为复杂问题。",
            [

                paragraph(
                    "当程序中到处出现具体 class 的创建代码时，调用方会逐渐依赖大量具体实现。"
                ),

                code(
                    `if payment_type == "alipay":
    payment = AlipayPayment()

elif payment_type == "wechat":
    payment = WeChatPayment()

elif payment_type == "bank":
    payment = BankPayment()`,
                    "创建逻辑散落"
                ),

                paragraph(
                    "Factory 的核心思想是把“创建什么对象”集中到一个地方。"
                ),

                code(
                    `class PaymentFactory:

    @staticmethod
    def create(payment_type):

        if payment_type == "alipay":
            return AlipayPayment()

        if payment_type == "wechat":
            return WeChatPayment()

        if payment_type == "bank":
            return BankPayment()

        raise ValueError(
            "Unknown payment type"
        )`,
                    "Factory"
                ),

                code(
                    `payment = PaymentFactory.create(
    "alipay"
)

payment.pay(100)`,
                    "使用 Factory"
                ),

                paragraph(
                    "Factory 并不是必须存在。只有当对象创建逻辑本身变得复杂，或者调用方不应该知道具体实现时，Factory 才真正有价值。"
                ),

                thinking(
                    "思考",
                    "如果一个类只有一行 __init__，创建它也不复杂，你是否真的需要为它建立一个 Factory？"
                )
            ]
        );


py_12_06.outcomes = [
    "使用 Factory 集中具有变化的对象创建逻辑",
    "判断简单对象是否真的需要工厂封装"
];


export default py_12_06;
