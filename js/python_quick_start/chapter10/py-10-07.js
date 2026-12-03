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


export const py_10_07 = lesson(
            "py-10-07",
            "委托：不要什么事情都自己做",
            "理解对象之间如何通过协作降低复杂度。",
            [

                paragraph(
                    "组合进一步发展，就会产生一个非常重要的思想：委托（Delegation）。"
                ),

                paragraph(
                    "一个对象不需要亲自完成所有工作。如果另一对象更适合完成某件事情，就把工作交给它。"
                ),

                code(
                    `class EmailSender:

    def send(self, address, message):
        print("发送邮件")
        print(address)
        print(message)


class UserService:

    def __init__(self, email_sender):
        self.email_sender = email_sender

    def register(self, email):
        print("创建用户")

        self.email_sender.send(
            email,
            "欢迎注册"
        )


sender = EmailSender()

service = UserService(sender)

service.register("alice@example.com")`,
                    "委托"
                ),

                diagram(
                    "对象之间的协作",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>UserService</strong>
                            <span>负责用户业务</span>
                        </div>

                        <div class="diagram-arrow">→ 委托</div>

                        <div class="diagram-box">
                            <strong>EmailSender</strong>
                            <span>负责发送邮件</span>
                        </div>
                    </div>
                    `,
                    "UserService 不需要知道邮件发送的全部实现细节。"
                ),

                paragraph(
                    "这种设计的好处是职责更加清晰。UserService 负责用户业务，EmailSender 负责邮件发送。"
                ),

                thinking(
                    "思考",
                    "如果以后不想发送真实邮件，而是把邮件记录到日志文件中，UserService 是否应该被迫修改？"
                ),

                practice(
                    "练习 73：日志服务",
                    "创建 Logger 类，让其他对象通过组合和委托的方式记录日志。"
                )
            ]
        );


py_10_07.outcomes = [
    "通过委托把具体工作交给协作对象完成",
    "区分对象自身职责与被委托对象的职责"
];


export default py_10_07;
