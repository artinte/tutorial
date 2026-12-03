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


export const py_12_15 = lesson(
            "py-12-15",
            "综合项目：设计一个可扩展的应用",
            "把职责分离、依赖注入和设计模式组合起来。",
            [

                paragraph(
                    "最后设计一个简单的订单系统。需求看起来很普通，但我们故意让它具有多个变化点。"
                ),

                concepts([
                    "不同支付方式",
                    "不同折扣策略",
                    "日志系统",
                    "订单数据保存",
                    "事件通知",
                    "未来可能更换数据库"
                ]),

                diagram(
                    "最终架构",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>OrderController</strong>
                            <span>接收操作</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>OrderService</strong>
                            <span>业务逻辑</span>
                        </div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>DiscountStrategy</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Payment</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Repository</strong>
                            </div>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>EventBus</strong>
                            <span>通知其他系统</span>
                        </div>
                    `,
                    "多个简单组件组合成一个完整应用。"
                ),

                code(
                    `class OrderService:

    def __init__(
        self,
        payment,
        discount,
        repository,
        event_bus
    ):
        self.payment = payment
        self.discount = discount
        self.repository = repository
        self.event_bus = event_bus

    def create_order(
        self,
        price
    ):

        final_price = (
            self.discount.calculate(
                price
            )
        )

        self.payment.pay(
            final_price
        )

        order = {
            "price": price,
            "total": final_price
        }

        self.repository.save(
            order
        )

        self.event_bus.publish(
            "order_created"
        )

        return order`,
                    "组合多个设计思想"
                ),

                paragraph(
                    "注意 OrderService 并不知道具体使用哪个支付系统，也不知道数据保存在哪里，更不知道事件最终由谁处理。"
                ),

                paragraph(
                    "这些东西都是通过依赖注入交给它的。这就是前面学习的职责分离、组合、Strategy、Repository、Observer 等思想真正组合起来的结果。"
                ),

                practice(
                    "练习 105：扩展订单系统",
                    "增加新的支付方式、新的折扣策略、新的存储方式和新的事件监听器，要求尽量不要修改 OrderService 本身。"
                ),

                thinking(
                    "最终设计问题",
                    "如果新增一种支付方式必须修改 OrderService，那么你的设计哪里还存在耦合？"
                )
            ]
        );


py_12_15.outcomes = [
    "组合依赖注入、策略、仓储和事件设计可扩展订单应用",
    "在增加新实现时尽量保持核心业务服务稳定"
];


export default py_12_15;
