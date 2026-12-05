import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_11 = lesson(
    "py-11-11",
    "一个完整的 PyTorch 训练例子",
    "把 Dataset、DataLoader、batch 和训练循环连接起来。",
    [
        paragraph("现在做一个非常小的训练任务：让模型学习一个简单的线性关系。上一节已经展示了如何把真实 MNIST 数据交给 DataLoader；本节暂时使用人工生成的数值数据，是为了把注意力集中在模型、损失、反向传播和参数更新上，而不是重复讲解图片读取。"),
        paragraph("真实项目中，可以把上一节的 TorchMNISTDataset 和 DataLoader 放在同样的位置，再把模型替换为适合图像输入与分类标签的网络。"),
        code([
            "import torch",
            "from torch import nn",
            "from torch.utils.data import Dataset, DataLoader",
            "",
            "class NumberDataset(Dataset):",
            "    def __init__(self):",
            "        self.x = torch.arange(0, 100).float().unsqueeze(1)",
            "        self.y = self.x * 3 + 2",
            "",
            "    def __len__(self):",
            "        return len(self.x)",
            "",
            "    def __getitem__(self, index):",
            "        return self.x[index], self.y[index]",
            "",
            "dataset = NumberDataset()",
            "loader = DataLoader(dataset, batch_size=16, shuffle=True)",
            "",
            "model = nn.Linear(1, 1)",
            "loss_fn = nn.MSELoss()",
            "optimizer = torch.optim.SGD(model.parameters(), lr=0.0001)",
            "",
            "for epoch in range(20):",
            "    for x, y in loader:",
            "        prediction = model(x)",
            "        loss = loss_fn(prediction, y)",
            "        optimizer.zero_grad()",
            "        loss.backward()",
            "        optimizer.step()",
            "    print(epoch, loss.item())"
        ].join("\n"), "完整训练例子"),
        paragraph("仔细观察这个例子。训练循环的核心是模型计算、计算 loss、反向传播和更新参数。Dataset 与 DataLoader 则负责把原始数据组织成训练步骤需要的 batch。"),
        paragraph("这里的 NumberDataset 是一个刻意简化的合成数据集，不是对 MNISTDataset 的替代。真实图像任务可以沿用上一节的 TorchMNISTDataset 和 DataLoader，只需要换成适合图像输入与分类标签的模型和损失函数。"),
        callout("工程认识", "深度学习不只是调用 model()。真实项目中的数据读取、清洗、转换、采样、batch、缓存、预加载和数据增强都可能成为主要工作。"),
        concepts([
            "Dataset 负责定义如何取得单个样本。",
            "DataLoader 负责采样并组织 batch。",
            "训练循环不断从 DataLoader 获取 batch。",
            "模型只处理当前 batch。",
            "数据管道和模型是两个可以独立优化的部分。"
        ]),
        practice("练习：替换数据源", "把 NumberDataset 替换为上一节的 TorchMNISTDataset，先只遍历 DataLoader 并检查图片与标签形状。暂时不必训练图像分类模型。"),
        thinking("为什么先用合成数据讲训练循环？", "这样可以隔离模型训练机制，避免同时引入图像读取、张量形状和分类模型等多个新问题。真实 MNIST 数据加载已经在前两节完成。"),
        checklist([
            "我能读懂 Dataset、DataLoader 与训练循环的关系",
            "我能说明 mini-batch 如何进入模型、损失和优化步骤",
            "我能区分合成示例与真实 MNIST 数据加载流程"
        ])
    ]
);


py_11_11.outcomes = [
    "读懂 Dataset、DataLoader 与训练循环之间的关系。",
    "说明 mini-batch 如何进入模型、损失和优化步骤。",
    "理解合成数据示例与真实 MNIST 数据管道各自的教学目的。"
];


export default py_11_11;
