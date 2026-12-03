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


export const py_13_12 = lesson(
            "py-13-12",

            "并发：当任务开始变多",

            "当自动化任务包含大量独立工作时，可以进一步思考如何提高吞吐量。",

            [

                paragraph(
                    "例如，你有 10,000 个文件需要处理。如果每个文件都需要一定时间，那么一个接一个处理可能非常慢。"
                ),

                paragraph(
                    "这时就会遇到并发问题。不过，并发并不是“开更多线程就一定更快”。不同任务适合不同的执行模型。"
                ),

                concepts([
                    "CPU 密集型任务",
                    "I/O 密集型任务",
                    "线程",
                    "进程",
                    "异步 I/O",
                    "任务队列"
                ]),

                code(
                    `from concurrent.futures import ThreadPoolExecutor


def process_file(path):

    print("processing:", path)

    return path


files = [
    "a.txt",
    "b.txt",
    "c.txt",
    "d.txt"
]


with ThreadPoolExecutor(
    max_workers=4
) as executor:

    results = list(
        executor.map(
            process_file,
            files
        )
    )

print(results)`,
                    "线程池"
                ),

                note(
                    "注意",

                    "本节重点不是让你马上掌握所有并发 API，而是建立判断能力：任务为什么慢？瓶颈在哪里？这个任务是否可以并行？"
                ),

                practice(
                    "项目练习 94：并发文件处理",

                    "设计一个文件处理程序，对多个独立文件进行处理，并比较串行执行和线程池执行的思路。"
                )
            ]
        );


py_13_12.outcomes = [
    "比较串行、线程与进程并发的基本适用场景",
    "分析并发任务中的共享状态、资源限制和异常传播"
];


export default py_13_12;
