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


export const py_12_04 = lesson(
            "py-12-04",
            "依赖注入：不要在对象内部创建一切",
            "理解 Dependency Injection 的核心思想。",
            [

                paragraph(
                    "一个常见的坏设计是：一个对象自己创建它所需要的所有依赖。这样看起来简单，但会导致强耦合。"
                ),

                code(
                    `class OrderService:

    def __init__(self):

        self.payment = AlipayPayment()
        self.email = EmailService()
        self.logger = FileLogger()`,
                    "强耦合"
                ),

                paragraph(
                    "OrderService 现在知道具体使用了 AlipayPayment、EmailService 和 FileLogger。"
                ),

                code(
                    `class OrderService:

    def __init__(
        self,
        payment,
        email,
        logger
    ):
        self.payment = payment
        self.email = email
        self.logger = logger`,
                    "依赖注入"
                ),

                diagram(
                    "Dependency Injection",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Payment</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Email</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>Logger</strong>
                            </div>
                        </div>

                        <div class="diagram-arrow">↓ 注入</div>

                        <div class="diagram-box">
                            <strong>OrderService</strong>
                            <span>只依赖能力</span>
                        </div>
                    `,
                    "依赖由外部提供，而不是对象自己创建。"
                ),

                paragraph(
                    "这样做还有一个非常重要的好处：测试时可以传入假的对象。"
                ),

                code(
                    `class FakePayment:

    def pay(self, amount):
        print("测试支付:", amount)


service = OrderService(
    FakePayment(),
    FakeEmail(),
    FakeLogger()
)`,
                    "测试替换依赖"
                ),

                callout(
                    "设计思想",
                    "不要让业务对象决定所有基础设施。让外部决定使用什么实现，再把依赖交给业务对象。"
                )
            ]
        );


py_12_04.outcomes = [
    "使用构造函数注入外部依赖",
    "通过替换 Fake 对象隔离业务逻辑并支持测试"
];


export default py_12_04;
