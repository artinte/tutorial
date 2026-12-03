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


export const py_11_11 = lesson(
            "py-11-11",
            "一个完整的 PyTorch 训练例子",
            "把 Dataset、DataLoader、batch 和训练循环连接起来。",
            [

                paragraph(
                    "现在做一个非常小的训练任务：让模型学习一个简单的线性关系。"
                ),

                paragraph(
                    "这个例子故意不使用复杂神经网络，因为本节重点不是模型，而是观察数据从 Dataset 到 DataLoader，再进入训练循环的全过程。"
                ),

                diagram(
                    "完整训练流程",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>原始数据</strong>
                            <span>x, y</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Dataset</strong>
                            <span>单个样本</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>DataLoader</strong>
                            <span>mini-batch</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Model</strong>
                            <span>prediction</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Loss</strong>
                            <span>error</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Backward</strong>
                            <span>gradient</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Optimizer</strong>
                            <span>update</span>
                        </div>
                    </div>
                    `,
                    "训练循环的核心结构。"
                ),

                code(
                    `import torch
from torch import nn
from torch.utils.data import (
    Dataset,
    DataLoader
)


class NumberDataset(Dataset):

    def __init__(self):

        self.x = torch.arange(
            0,
            100
        ).float().unsqueeze(1)

        self.y = (
            self.x * 3 + 2
        )

    def __len__(self):
        return len(self.x)

    def __getitem__(self, index):
        return (
            self.x[index],
            self.y[index]
        )


dataset = NumberDataset()

loader = DataLoader(
    dataset,
    batch_size=16,
    shuffle=True
)


model = nn.Linear(1, 1)

loss_fn = nn.MSELoss()

optimizer = torch.optim.SGD(
    model.parameters(),
    lr=0.0001
)


for epoch in range(20):

    for x, y in loader:

        prediction = model(x)

        loss = loss_fn(
            prediction,
            y
        )

        optimizer.zero_grad()

        loss.backward()

        optimizer.step()

    print(
        epoch,
        loss.item()
    )`,
                    "完整训练例子"
                ),

                paragraph(
                    "仔细观察这个例子。真正负责训练的核心代码其实非常短：模型计算、计算 loss、反向传播、更新参数。"
                ),

                paragraph(
                    "而在模型之前，我们花了不少代码定义 Dataset、取得样本、创建 DataLoader、设置 batch_size 和 shuffle。这正是实际深度学习项目中经常出现的情况：数据处理部分往往比“调用模型”复杂得多。"
                ),

                callout(
                    "非常重要的工程认识",
                    "深度学习并不是“写几行 model() 就结束了”。真实项目中，数据读取、清洗、转换、采样、batch、缓存、预加载和数据增强都可能成为主要工作。"
                ),

                concepts([
                    "Dataset 负责定义样本",
                    "DataLoader 负责组织样本",
                    "batch 是训练的基本数据单位之一",
                    "训练循环不断从 DataLoader 获取 batch",
                    "模型只处理当前 batch",
                    "数据管道和模型是两个可以独立优化的部分"
                ])
            ]
        );


py_11_11.outcomes = [
    "读懂 Dataset、DataLoader 与训练循环之间的关系",
    "说明 mini-batch 如何进入模型、损失和优化步骤"
];


export default py_11_11;
