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


export const py_11_09 = lesson(
            "py-11-09",
            "从 Python Iterator 到 PyTorch Dataset",
            "理解深度学习中的数据加载为什么建立在迭代思想之上。",
            [

                paragraph(
                    "到了这里，我们可以开始看一个真实工程中的例子：深度学习的数据加载。"
                ),

                paragraph(
                    "训练模型的时候，数据集可能包含几千、几百万甚至更多样本。通常不会把所有样本一次性全部处理成训练 batch，然后全部放进内存。"
                ),

                paragraph(
                    "更常见的做法是：数据集负责描述“如何取得一个样本”，数据加载器负责不断取得样本、打乱数据、组成 batch，然后交给训练循环。"
                ),

                diagram(
                    "深度学习数据流",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Dataset</strong>
                            <span>如何取得一个样本</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>DataLoader</strong>
                            <span>迭代 / shuffle / batch</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Batch</strong>
                            <span>x, y</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Training Loop</strong>
                            <span>model → loss → backward</span>
                        </div>
                    </div>
                    `,
                    "Dataset 和 DataLoader 把数据处理与模型训练连接起来。"
                ),

                paragraph(
                    "先看一个最小的 Dataset。"
                ),

                code(
                    `import torch
from torch.utils.data import Dataset


class NumberDataset(Dataset):

    def __init__(self):
        self.x = torch.arange(10).float()
        self.y = self.x * 2

    def __len__(self):
        return len(self.x)

    def __getitem__(self, index):
        return self.x[index], self.y[index]


dataset = NumberDataset()

print(len(dataset))
print(dataset[0])
print(dataset[5])`,
                    "PyTorch Dataset"
                ),

                paragraph(
                    "这里的关键不是 PyTorch 语法本身，而是它与前面学到的思想高度一致：Dataset 能够根据 index 提供一个样本。"
                ),

                concepts([
                    "__len__：数据集有多少样本",
                    "__getitem__：如何取得第 index 个样本",
                    "Dataset：描述数据集本身",
                    "DataLoader：负责把样本组织成训练所需要的迭代过程"
                ]),

                callout(
                    "连接前面的知识",
                    "你刚刚学习的 Python 特殊方法 __len__、__getitem__、迭代器和生成器，现在开始真正进入一个大型 Python 框架。"
                )
            ]
        );


py_11_09.outcomes = [
    "理解 Python 迭代协议与 Dataset 的联系",
    "说明 Dataset 如何按索引提供单条样本"
];


export default py_11_09;
