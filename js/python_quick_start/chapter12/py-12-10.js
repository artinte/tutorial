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


export const py_12_10 = lesson(
            "py-12-10",
            "Singleton：全局只有一个实例",
            "理解 Singleton，同时认识它为什么容易被滥用。",
            [

                paragraph(
                    "Singleton 的目标非常简单：某个对象在整个程序中只允许存在一个实例。"
                ),

                paragraph(
                    "例如某些情况下，程序可能希望共享一个配置中心、日志管理器或者资源管理器。"
                ),

                code(
                    `class Config:

    _instance = None

    def __new__(cls):

        if cls._instance is None:
            cls._instance = super().__new__(
                cls
            )

        return cls._instance


a = Config()
b = Config()

print(a is b)`,
                    "Singleton"
                ),

                diagram(
                    "Singleton",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Config</strong>
                            <span>唯一实例</span>
                        </div>

                        <div class="diagram-arrow">↙　↘</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>a</strong>
                            </div>

                            <div class="diagram-box">
                                <strong>b</strong>
                            </div>
                        </div>

                        <div class="diagram-arrow">↘　↙</div>

                        <div class="diagram-box">
                            <strong>同一个对象</strong>
                        </div>
                    `,
                    "多个引用指向同一个实例。"
                ),

                callout(
                    "非常重要：Singleton 不是万能药",
                    "Singleton 会引入全局状态，使测试、并发和依赖关系变得更加复杂。很多情况下，显式创建一个对象并通过依赖注入传递它，比 Singleton 更清晰。"
                ),

                paragraph(
                    "因此学习 Singleton 的真正价值，并不是“以后所有管理器都写成 Singleton”，而是理解全局共享状态为什么危险。"
                ),

                thinking(
                    "设计问题",
                    "如果一个 Logger 可以普通创建，然后把同一个实例传给需要它的服务，是否还一定需要 Singleton？"
                )
            ]
        );


py_12_10.outcomes = [
    "解释 Singleton 控制实例数量的方式与局限",
    "识别全局状态对测试和并发带来的潜在影响"
];


export default py_12_10;
