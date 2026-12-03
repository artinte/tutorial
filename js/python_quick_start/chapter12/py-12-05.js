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


export const py_12_05 = lesson(
            "py-12-05",
            "Strategy Pattern：把变化的算法拿出去",
            "理解最实用的设计模式之一。",
            [

                paragraph(
                    "假设一个订单系统有多种折扣方式。如果所有逻辑都写在一个函数里，很容易出现越来越长的 if / elif。"
                ),

                code(
                    `def calculate_discount(
    price,
    discount_type
):

    if discount_type == "vip":
        return price * 0.8

    elif discount_type == "coupon":
        return price - 20

    elif discount_type == "festival":
        return price * 0.7

    return price`,
                    "大量条件分支"
                ),

                paragraph(
                    "如果折扣规则不断增加，这个函数会越来越复杂。Strategy Pattern 的思路是：把每一种算法变成一个独立对象。"
                ),

                code(
                    `class VipDiscount:

    def calculate(self, price):
        return price * 0.8


class CouponDiscount:

    def calculate(self, price):
        return price - 20


class FestivalDiscount:

    def calculate(self, price):
        return price * 0.7


class Order:

    def __init__(self, discount):
        self.discount = discount

    def total(self, price):
        return self.discount.calculate(price)


order = Order(
    VipDiscount()
)

print(
    order.total(100)
)`,
                    "Strategy Pattern"
                ),

                diagram(
                    "Strategy",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>VipDiscount</strong>
                                <span>calculate()</span>
                            </div>

                            <div class="diagram-box">
                                <strong>CouponDiscount</strong>
                                <span>calculate()</span>
                            </div>

                            <div class="diagram-box">
                                <strong>FestivalDiscount</strong>
                                <span>calculate()</span>
                            </div>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Order</strong>
                            <span>只调用 calculate()</span>
                        </div>
                    `,
                    "算法可以被替换，而调用方不需要修改。"
                ),

                callout(
                    "什么时候使用？",
                    "当一个问题有多种实现，而且这些实现需要经常替换时，Strategy 非常有价值。"
                ),

                practice(
                    "练习 101：支付策略",
                    "设计 Alipay、WeChatPay、BankTransfer 三种支付策略，让 CheckoutService 不关心具体支付方式。"
                )
            ]
        );


py_12_05.outcomes = [
    "使用 Strategy 封装可替换的业务算法",
    "为不同折扣或支付规则设计统一调用方式"
];


export default py_12_05;
