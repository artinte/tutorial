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


export const py_11_10 = lesson(
            "py-11-10",
            "DataLoader：批处理、打乱与数据预加载",
            "理解 PyTorch DataLoader 为什么是训练数据管道的重要组成部分。",
            [

                paragraph(
                    "Dataset 通常描述“一个样本是什么”，而 DataLoader 更关注“训练时如何不断把这些样本送给模型”。"
                ),

                code(
                    `import torch
from torch.utils.data import (
    Dataset,
    DataLoader
)


class NumberDataset(Dataset):

    def __init__(self):
        self.x = torch.arange(
            20
        ).float()

        self.y = self.x * 2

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
    batch_size=4,
    shuffle=True
)


for x, y in loader:

    print("x:", x)
    print("y:", y)`,
                    "DataLoader"
                ),

                paragraph(
                    "注意这里发生了一件重要的事情：我们并没有手动创建每一个 batch。DataLoader 在迭代过程中不断提供 batch。"
                ),

                diagram(
                    "Batch",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Dataset</strong>
                            <span>0 1 2 3 4 5 6 7 ...</span>
                        </div>

                        <div class="diagram-arrow">DataLoader</div>

                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Batch 1</strong>
                                <span>4 samples</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Batch 2</strong>
                                <span>4 samples</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Batch 3</strong>
                                <span>4 samples</span>
                            </div>
                        </div>
                    `,
                    "batch_size 决定每次提供多少样本。"
                ),

                concepts([
                    "batch_size：每个 batch 包含多少样本",
                    "shuffle：每轮训练前是否打乱样本顺序",
                    "num_workers：是否使用多个进程加载数据",
                    "collate_fn：如何把多个样本组织成 batch",
                    "DataLoader 本质上提供一个可迭代的数据流"
                ]),

                paragraph(
                    "在真正的大型数据集上，数据加载可能还包括磁盘读取、图片解码、文本处理、数据增强等工作。因此数据加载器往往不仅仅是“帮你切 batch”。"
                ),

                callout(
                    "训练性能中的关键问题",
                    "如果 GPU 很快，但 CPU、磁盘或数据预处理太慢，GPU 可能会等待数据。此时模型本身可能并不是瓶颈，数据管道才是瓶颈。"
                ),

                practice(
                    "练习 96：观察 batch",
                    "修改 batch_size 和 shuffle，观察每个 batch 中的数据发生了什么变化。"
                )
            ]
        );


py_11_10.outcomes = [
    "解释 DataLoader 如何组织 batch 和 shuffle",
    "理解批处理、数据预加载及 collate 的作用"
];


export default py_11_10;
