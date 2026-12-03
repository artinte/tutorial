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


export const py_14_16 = lesson(
            "py-14-16",

            "训练过程可视化：Loss 为什么要画出来？",

            "第一次用 Matplotlib 观察模型训练过程，为后面的机器学习和深度学习做准备。",

            [

                paragraph(
                    "机器学习训练通常不是一次完成的，而是不断调整参数，让损失函数逐渐下降。"
                ),

                code(
                    `import matplotlib.pyplot as plt


epochs = [
    1, 2, 3, 4, 5,
    6, 7, 8, 9, 10
]


loss = [
    2.8,
    2.1,
    1.7,
    1.35,
    1.1,
    0.92,
    0.78,
    0.69,
    0.61,
    0.56
]


plt.plot(
    epochs,
    loss,
    marker="o"
)

plt.xlabel("Epoch")

plt.ylabel("Loss")

plt.title("Training Loss")

plt.show()`,
                    "观察训练 Loss"
                ),

                paragraph(
                    "如果 Loss 总体下降，通常说明模型正在学习。但如果 Loss 一直不下降、剧烈震荡或者训练集 Loss 很低而验证集 Loss 很高，就需要进一步分析。"
                ),

                diagram(
                    "训练曲线",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Epoch 1
                            <small>Loss 高</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Epoch 10
                            <small>Loss 降低</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            模型逐渐学习
                        </div>

                    </div>
                    `
                ),

                callout(
                    "连接深度学习",

                    "以后学习 PyTorch 时，你会经常看到训练 Loss、验证 Loss、Accuracy 等曲线。Matplotlib 会成为观察训练过程的重要工具。"
                ),

                practice(
                    "练习 109：绘制训练曲线",

                    "自己构造一组逐渐下降的 Loss 数据，并绘制训练曲线。然后再构造一组震荡的数据，比较两张图。"
                )
            ]
        );


py_14_16.outcomes = [
    "绘制训练 Loss 曲线并读取训练过程变化",
    "通过曲线判断训练是否收敛以及是否存在异常趋势"
];


export default py_14_16;
