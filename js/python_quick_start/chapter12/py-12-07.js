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


export const py_12_07 = lesson(
            "py-12-07",
            "Adapter Pattern：让不同接口能够合作",
            "解决第三方库或旧系统接口不一致的问题。",
            [

                paragraph(
                    "真实项目经常需要同时使用多个外部系统，而不同系统的 API 往往并不一致。"
                ),

                code(
                    `class Alipay:

    def create_payment(self, amount):
        print("支付宝:", amount)


class WeChatPay:

    def make_order(self, money):
        print("微信:", money)`,
                    "两个不同接口"
                ),

                paragraph(
                    "如果业务层直接使用它们，就需要知道两套 API。"
                ),

                code(
                    `class WeChatAdapter:

    def __init__(self, wechat):
        self.wechat = wechat

    def pay(self, amount):
        self.wechat.make_order(amount)`,
                    "Adapter"
                ),

                diagram(
                    "Adapter",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>OrderService</strong>
                            <span>pay(amount)</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>统一接口</strong>
                            <span>pay()</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>WeChat API</strong>
                            <span>make_order()</span>
                        </div>
                    `,
                    "Adapter 把一个接口转换成另一个接口。"
                ),

                callout(
                    "实际工程非常常见",
                    "第三方 API、旧系统、SDK、数据库驱动等接口不一致时，Adapter 可以让业务代码保持稳定。"
                ),

                practice(
                    "练习 102：文件存储 Adapter",
                    "设计 LocalStorage 和 CloudStorage，并通过统一的 save() 接口让业务层使用它们。"
                )
            ]
        );


py_12_07.outcomes = [
    "使用 Adapter 将不同第三方接口转换为统一接口",
    "让业务层通过统一方法调用不同适配对象"
];


export default py_12_07;
