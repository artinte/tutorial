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


export const py_10_15 = lesson(
            "py-10-15",
            "综合项目：订单系统",
            "使用组合、委托和多态构建一个小型真实系统。",
            [

                paragraph(
                    "现在把本章的知识组合起来，设计一个简单订单系统。"
                ),

                paragraph(
                    "系统至少包含 Product、OrderItem、Order、Payment 等不同职责。重点不是代码量，而是思考每个对象应该负责什么。"
                ),

                diagram(
                    "订单系统结构",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Order</strong>
                            <span>管理订单</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Product</strong>
                                <span>商品信息</span>
                            </div>

                            <div class="diagram-box">
                                <strong>OrderItem</strong>
                                <span>数量与小计</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Payment</strong>
                                <span>支付行为</span>
                            </div>
                        </div>
                    `,
                    "通过组合构建订单系统。"
                ),

                code(
                    `from dataclasses import dataclass


@dataclass
class Product:

    name: str
    price: float


@dataclass
class OrderItem:

    product: Product
    quantity: int

    def subtotal(self):
        return (
            self.product.price
            * self.quantity
        )


class Order:

    def __init__(self):
        self.items = []

    def add_item(self, item):
        self.items.append(item)

    def total(self):
        return sum(
            item.subtotal()
            for item in self.items
        )


class ConsolePayment:

    def pay(self, amount):
        print(
            f"支付 {amount:.2f} 元"
        )


class CheckoutService:

    def __init__(self, payment):
        self.payment = payment

    def checkout(self, order):
        total = order.total()

        self.payment.pay(total)


book = Product(
    "Python Book",
    59.9
)

item = OrderItem(
    book,
    2
)

order = Order()

order.add_item(item)

payment = ConsolePayment()

checkout = CheckoutService(payment)

checkout.checkout(order)`,
                    "订单系统"
                ),

                paragraph(
                    "这个例子非常值得仔细观察：Order 不负责支付，CheckoutService 不负责计算商品价格，Product 不负责订单管理。每个对象只承担自己的职责，然后通过组合协作。"
                ),

                concepts([
                    "Product：描述商品",
                    "OrderItem：描述订单中的商品及数量",
                    "Order：管理订单项目",
                    "Payment：负责支付",
                    "CheckoutService：协调结算流程"
                ]),

                practice(
                    "练习 79：扩展订单系统",
                    "增加折扣、库存检查、优惠券、不同支付方式等功能，并尽量保持每个类职责清晰。"
                )
            ]
        );


py_10_15.outcomes = [
    "设计并实现包含订单、商品和用户等对象的订单系统",
    "使用组合和职责分离组织订单业务流程"
];


export default py_10_15;
