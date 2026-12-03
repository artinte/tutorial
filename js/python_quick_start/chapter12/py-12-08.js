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


export const py_12_08 = lesson(
            "py-12-08",
            "Facade Pattern：给复杂系统一个简单入口",
            "学习如何隐藏内部复杂性。",
            [

                paragraph(
                    "有时候一个系统内部非常复杂，但使用者只需要完成一个简单动作。此时可以提供一个 Facade（外观）。"
                ),

                code(
                    `class Inventory:

    def check(self, product):
        ...


class Payment:

    def pay(self, amount):
        ...


class Shipping:

    def create_order(self, address):
        ...


class OrderFacade:

    def __init__(
        self,
        inventory,
        payment,
        shipping
    ):
        self.inventory = inventory
        self.payment = payment
        self.shipping = shipping

    def place_order(
        self,
        product,
        amount,
        address
    ):

        self.inventory.check(product)

        self.payment.pay(amount)

        self.shipping.create_order(
            address
        )`,
                    "Facade"
                ),

                paragraph(
                    "调用方只需要知道 place_order()，不需要知道库存、支付、物流之间具体如何协作。"
                ),

                diagram(
                    "Facade",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Client</strong>
                            <span>place_order()</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>OrderFacade</strong>
                            <span>统一入口</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Inventory</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Payment</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Shipping</strong>
                            </div>
                        </div>
                    `,
                    "Facade 隐藏多个子系统的复杂协作。"
                ),

                thinking(
                    "思考",
                    "如果一个用户只想完成“购买商品”，是否应该要求他自己依次调用库存、支付和物流三个系统？"
                )
            ]
        );


py_12_08.outcomes = [
    "使用 Facade 为复杂子系统提供简洁入口",
    "识别适合隐藏在 Facade 后面的协作步骤"
];


export default py_12_08;
