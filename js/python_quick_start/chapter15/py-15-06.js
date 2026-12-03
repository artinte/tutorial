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


export const py_15_06 = lesson(
            "py-15-06",

            "CLI、Web API 与服务",

            "理解 Python 程序如何从个人脚本变成其他程序可以调用的服务。",

            [

                paragraph(
                    "第 13 章已经学习了 CLI。现在可以再向前一步：让其他程序通过网络调用 Python。"
                ),

                code(
                    `from fastapi import FastAPI


app = FastAPI()


@app.get("/")
def hello():

    return {
        "message": "Hello Python"
    }`,
                    "一个最小 Web API"
                ),

                paragraph(
                    "这里 Python 程序不再只是“运行一次然后退出”，而是启动一个服务，等待其他程序发送请求。"
                ),

                diagram(
                    "Python Web 服务",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Browser
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            HTTP
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            FastAPI
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Python
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Data
                        </div>

                    </div>
                    `
                ),

                callout(
                    "你已经见过这个世界",

                    "如果你继续学习 Web 后端，就会进入 FastAPI、数据库、认证、异步、部署和 API 设计等内容。"
                ),

                practice(
                    "练习 115：第一个 API",

                    "创建一个最小 FastAPI 程序，实现一个 GET 接口，返回 JSON 数据。"
                )
            ]
        );


py_15_06.outcomes = [
    "区分命令行接口、Web API 与后台服务的使用场景",
    "说明 CLI 参数和 HTTP 请求如何成为程序的外部输入接口"
];


export default py_15_06;
