import {
    paragraph,
    code,
    practice,
    thinking,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";


export const py_11_08 = lesson(
            "py-11-08",
            "数据管道：从读取到处理",
            "把迭代器和生成器提升到工程层面。",
            [

                paragraph(
                    "真实的数据处理通常不是一步完成的。一个数据源可能需要经过读取、清洗、转换、过滤和批处理，最后才进入业务逻辑。"
                ),

                diagram(
                    "数据管道",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>数据源</strong>
                            <span>文件 / 网络 / 数据库</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>读取</strong>
                            <span>一个一个获取</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>清洗</strong>
                            <span>过滤无效数据</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>转换</strong>
                            <span>变成目标格式</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>业务处理</strong>
                            <span>训练 / 分析 / 保存</span>
                        </div>
                    </div>
                    `,
                    "大型数据系统通常会把数据处理拆成多个阶段。"
                ),

                code(
                    `def read_numbers():

    for number in range(20):
        yield number


def filter_even(numbers):

    for number in numbers:

        if number % 2 == 0:
            yield number


def square(numbers):

    for number in numbers:
        yield number * number


numbers = read_numbers()

numbers = filter_even(numbers)

numbers = square(numbers)


for number in numbers:
    print(number)`,
                    "生成器数据管道"
                ),

                paragraph(
                    "这里没有一次性创建大量中间列表。数据会沿着管道向前流动，需要一个结果时才继续计算。"
                ),

                callout(
                    "这就是惰性计算",
                    "很多大型数据处理系统的核心思想并不是“尽快生成所有数据”，而是“在需要的时候产生刚好需要的数据”。"
                ),

                practice(
                    "练习 95：文本数据管道",
                    "设计 read_lines、clean_lines、filter_lines 三个生成器，让文本逐层处理。"
                )
            ]
        );


py_11_08.outcomes = [
    "把读取、清洗、转换和输出组织成数据管道",
    "使用生成器串联多个按需执行的数据处理步骤"
];


export default py_11_08;
