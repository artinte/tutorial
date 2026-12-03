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


export const py_12_02 = lesson(
            "py-12-02",
            "职责分离：一个模块到底应该负责什么？",
            "理解 Separation of Concerns 和 Single Responsibility。",
            [

                paragraph(
                    "一个非常重要的软件设计原则是职责分离（Separation of Concerns）。简单来说，就是不要让完全不同的问题混在一起。"
                ),

                code(
                    `class UserService:

    def register(self, name):

        # 创建用户
        user = {
            "name": name
        }

        # 保存数据库
        save_to_database(user)

        # 发送邮件
        send_email(
            name,
            "欢迎注册"
        )

        # 写日志
        write_log(
            "user created"
        )

        return user`,
                    "职责过多"
                ),

                paragraph(
                    "这个类表面上叫 UserService，但实际上承担了用户业务、数据库、邮件和日志四种不同职责。"
                ),

                diagram(
                    "职责分离",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>UserService</strong>
                                <span>用户业务</span>
                            </div>

                            <div class="diagram-box">
                                <strong>UserRepository</strong>
                                <span>数据保存</span>
                            </div>

                            <div class="diagram-box">
                                <strong>EmailService</strong>
                                <span>邮件</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Logger</strong>
                                <span>日志</span>
                            </div>
                        </div>
                    `,
                    "每个模块负责一个相对清晰的领域。"
                ),

                concepts([
                    "一个模块应该有清晰的职责",
                    "修改数据库实现不应该影响用户业务",
                    "更换邮件服务不应该影响订单逻辑",
                    "日志系统应该可以独立变化",
                    "职责越清晰，代码越容易测试"
                ]),

                callout(
                    "不是越小越好",
                    "职责分离并不意味着把每一行代码都拆成一个 class。真正重要的是让模块边界有意义。"
                ),

                practice(
                    "练习 100：拆分 UserService",
                    "把一个同时负责用户业务、数据库、邮件和日志的类重新设计成多个职责清晰的对象。"
                )
            ]
        );


py_12_02.outcomes = [
    "拆分业务、数据访问、通知和日志等不同职责",
    "判断模块边界是否清晰且便于独立测试"
];


export default py_12_02;
