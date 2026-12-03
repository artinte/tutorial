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


export const py_12_12 = lesson(
            "py-12-12",
            "MVP：让界面与业务真正分开",
            "理解 Model、View、Presenter 如何协作。",
            [

                paragraph(
                    "对于教程、桌面程序、GUI 工具以及一些交互式应用，MVP（Model-View-Presenter）是一个非常值得理解的架构。"
                ),

                paragraph(
                    "MVP 的一个重要思想是：View 尽量负责显示，Presenter 负责协调界面背后的业务逻辑。"
                ),

                diagram(
                    "MVP",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>View</strong>
                                <span>显示界面</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Presenter</strong>
                                <span>业务协调</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Model</strong>
                                <span>数据 / 业务</span>
                            </div>
                        </div>

                        <div class="diagram-arrow">
                            View ↔ Presenter ↔ Model
                        </div>
                    `,
                    "Presenter 成为 View 与 Model 之间的协调者。"
                ),

                code(
                    `class UserModel:

    def get_user(self):
        return {
            "name": "Alice",
            "score": 95
        }


class UserView:

    def show_user(self, user):
        print(
            user["name"],
            user["score"]
        )


class UserPresenter:

    def __init__(
        self,
        model,
        view
    ):
        self.model = model
        self.view = view

    def load_user(self):

        user = self.model.get_user()

        self.view.show_user(user)


model = UserModel()

view = UserView()

presenter = UserPresenter(
    model,
    view
)

presenter.load_user()`,
                    "MVP 示例"
                ),

                paragraph(
                    "这个结构最大的价值在于：如果 View 从命令行改成 GUI、Web 页面或者其他界面，核心 Model 和 Presenter 不需要全部重写。"
                ),

                callout(
                    "和你正在做的教程系统很接近",
                    "一个复杂的编辑器、教程系统或者数据工具，同样可以把界面展示、用户操作协调和核心数据模型拆开。"
                ),

                practice(
                    "练习 104：成绩管理 MVP",
                    "设计 StudentModel、StudentView、StudentPresenter，实现查询学生、显示学生和修改成绩。"
                )
            ]
        );


py_12_12.outcomes = [
    "使用 Presenter 协调 View 与 Model 的交互",
    "说明 MVP 如何降低界面与业务逻辑之间的耦合"
];


export default py_12_12;
