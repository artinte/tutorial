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


export const py_12_09 = lesson(
            "py-12-09",
            "Observer Pattern：事件与通知",
            "理解对象之间如何通过事件进行松耦合通信。",
            [

                paragraph(
                    "有些系统中，一个事件发生以后，需要通知多个对象。例如订单支付成功后，可能需要发送邮件、更新库存、记录日志。"
                ),

                code(
                    `class EmailListener:

    def update(self, event):
        print("发送邮件:", event)


class LogListener:

    def update(self, event):
        print("记录日志:", event)


class EventBus:

    def __init__(self):
        self.listeners = []

    def subscribe(self, listener):
        self.listeners.append(listener)

    def publish(self, event):

        for listener in self.listeners:
            listener.update(event)`,
                    "Observer / Event"
                ),

                code(
                    `bus = EventBus()

bus.subscribe(
    EmailListener()
)

bus.subscribe(
    LogListener()
)

bus.publish(
    "payment_success"
)`,
                    "发布事件"
                ),

                diagram(
                    "Observer",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>EventBus</strong>
                            <span>payment_success</span>
                        </div>

                        <div class="diagram-arrow">↙　↘</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>EmailListener</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>LogListener</strong>
                            </div>
                        </div>
                    `,
                    "一个事件可以通知多个观察者。"
                ),

                paragraph(
                    "Observer 是事件驱动系统的重要思想。现代 Web 应用、GUI、消息系统以及很多异步架构中都可以看到类似概念。"
                ),

                practice(
                    "练习 103：订单事件",
                    "设计 order_created、payment_success、order_shipped 三种事件，并让不同 Listener 响应不同事件。"
                )
            ]
        );


py_12_09.outcomes = [
    "使用 Observer 或事件机制实现发布与订阅",
    "说明事件发布者如何避免直接依赖所有接收者"
];


export default py_12_09;
