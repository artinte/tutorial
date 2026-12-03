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


export const py_10_06 = lesson(
            "py-10-06",
            "组合：对象拥有对象",
            "理解比继承更加常用的对象组织方式。",
            [

                paragraph(
                    "组合（Composition）是面向对象设计中非常重要的思想：一个对象内部保存其他对象，并通过这些对象完成工作。"
                ),

                paragraph(
                    "例如，一个订单通常包含多个订单项；一个购物车包含多个商品；一个播放器可以拥有一个音频设备；一个学校可以包含多个学生。"
                ),

                diagram(
                    "组合关系",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Order</strong>
                            <span>order_id</span>
                            <span>customer</span>
                            <span>items</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>OrderItem</strong>
                                <span>product</span>
                                <span>quantity</span>
                            </div>

                            <div class="diagram-box">
                                <strong>OrderItem</strong>
                                <span>product</span>
                                <span>quantity</span>
                            </div>

                            <div class="diagram-box">
                                <strong>OrderItem</strong>
                                <span>product</span>
                                <span>quantity</span>
                            </div>
                        </div>
                    </div>
                    `,
                    "一个复杂对象可以由多个简单对象组合而成。"
                ),

                code(
                    `class Product:

    def __init__(self, name, price):
        self.name = name
        self.price = price


class OrderItem:

    def __init__(self, product, quantity):
        self.product = product
        self.quantity = quantity

    def subtotal(self):
        return self.product.price * self.quantity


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


book = Product("Python Book", 50)

item = OrderItem(book, 2)

order = Order()
order.add_item(item)

print(order.total())`,
                    "Order 组合多个对象"
                ),

                paragraph(
                    "这里没有使用继承，但我们已经构建出了一个相对真实的系统。Order 不需要知道 Product 的所有细节，它只需要与 OrderItem 协作。"
                ),

                callout(
                    "非常重要",
                    "很多真实项目的复杂性，主要不是通过越来越深的继承树解决的，而是通过多个职责清晰的对象组合起来解决的。"
                ),

                practice(
                    "练习 72：购物车组合",
                    "设计 Product、CartItem、ShoppingCart 三个类，让 ShoppingCart 通过组合管理多个 CartItem。"
                )
            ]
        );


py_10_06.outcomes = [
    "使用组合让一个对象拥有并协作使用其他对象",
    "用组合关系构建比单一大类更容易维护的系统"
];


export default py_10_06;
