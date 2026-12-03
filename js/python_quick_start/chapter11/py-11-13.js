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


export const py_11_13 = lesson(
            "py-11-13",
            "从数据管道到真实数据集",
            "把前面学习的迭代思想应用到文件、图片和大型数据集。",
            [

                paragraph(
                    "现在回头看前面的文件处理、MNIST 和生成器，会发现它们其实可以串成一条完整的数据处理思想。"
                ),

                diagram(
                    "真实数据处理链",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>磁盘</strong>
                            <span>文件 / 图片 / 二进制</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>读取</strong>
                            <span>bytes / text</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>解析</strong>
                            <span>结构化数据</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>清洗 / 转换</strong>
                            <span>Python objects / tensors</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Batch</strong>
                            <span>mini-batch</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>模型 / 分析</strong>
                            <span>计算结果</span>
                        </div>
                    </div>
                    `,
                    "从文件到模型，本质上是一条数据管道。"
                ),

                paragraph(
                    "你在第 8 章解析 MNIST 时已经做过类似的事情：读取二进制文件、解析 header、读取像素数据、转换成 Python 数据结构。"
                ),

                paragraph(
                    "现在再加入 iterator、generator 和 DataLoader，就可以进一步思考：是不是没有必要一次性把整个数据集全部转换完成？"
                ),

                code(
                    `def load_samples(files):

    for file in files:

        sample = read_sample(file)

        sample = clean(sample)

        sample = transform(sample)

        yield sample


for sample in load_samples(files):

    process(sample)`,
                    "按需处理数据"
                ),

                callout(
                    "核心思想",
                    "数据规模越大，“一次性全部处理”越危险。迭代器和生成器让我们能够把数据处理过程拆成连续的数据流。"
                ),

                practice(
                    "练习 97：MNIST 数据流",
                    "尝试设计一个生成器，让它逐个读取 MNIST 样本，而不是一次性创建所有样本对象。"
                )
            ]
        );


py_11_13.outcomes = [
    "将真实数据集拆分为读取、转换和批处理阶段",
    "设计可复用的数据加载接口"
];


export default py_11_13;
