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


export const py_12_13 = lesson(
            "py-12-13",
            "Repository 与 Service：真实项目里的常见分层",
            "从设计模式进入更接近实际工程的项目结构。",
            [

                paragraph(
                    "在实际 Python 项目中，经常会看到 Repository、Service、Controller 等名字。它们并不一定是严格的设计模式，而是一种非常常见的职责划分方式。"
                ),

                diagram(
                    "常见业务分层",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Controller / API</strong>
                            <span>接收请求</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Service</strong>
                            <span>业务逻辑</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Repository</strong>
                            <span>数据访问</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Database</strong>
                            <span>数据存储</span>
                        </div>
                    `,
                    "不同层承担不同职责。"
                ),

                code(
                    `class UserRepository:

    def find_by_id(self, user_id):
        ...


class UserService:

    def __init__(self, repository):
        self.repository = repository

    def get_user(self, user_id):

        user = self.repository.find_by_id(
            user_id
        )

        if user is None:
            raise ValueError(
                "用户不存在"
            )

        return user`,
                    "Service + Repository"
                ),

                paragraph(
                    "UserService 不需要知道数据库使用 SQLite、PostgreSQL 还是其他存储。它只需要一个可以查找用户的 Repository。"
                ),

                concepts([
                    "Controller：处理外部请求",
                    "Service：处理业务规则",
                    "Repository：负责数据访问",
                    "Model：表达业务数据",
                    "基础设施可以替换，而业务逻辑尽量保持稳定"
                ]),

                callout(
                    "不要迷信分层",
                    "一个只有几十行的小程序没有必要强行创建五层架构。架构是为了控制复杂度，而不是为了制造文件。"
                )
            ]
        );


py_12_13.outcomes = [
    "设计 Controller、Service、Repository 的基本职责边界",
    "组织一个通过依赖注入访问数据的业务服务"
];


export default py_12_13;
