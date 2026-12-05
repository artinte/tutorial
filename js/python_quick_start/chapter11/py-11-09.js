import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_09 = lesson(
    "py-11-09",
    "从 Python Iterator 到 PyTorch Dataset",
    "复用第十章的 MNISTDataset，理解纯 Python 数据集与 PyTorch Dataset 的关系。",
    [
        paragraph("现在把前面实现的 MNISTDataset 接入深度学习数据加载流程。先明确两个容易混淆的概念：第十章的 MNISTDataset 是我们自己编写的纯 Python 类；torch.utils.data.Dataset 是 PyTorch 提供的抽象基类。两者都围绕按索引取得样本设计，但不是同一个类。"),
        concepts([
            "自定义 MNISTDataset：解析 IDX 文件，返回 Python 图片矩阵和整数标签。",
            "PyTorch Dataset：约定数据集通常提供 __len__() 和 __getitem__()，供 DataLoader 使用。",
            "适配器（Adapter）：在不修改原读取器的情况下，把它提供的数据转换成 PyTorch 需要的张量。",
            "DataLoader：负责按索引取样、组织 batch，并可按配置打乱顺序。"
        ]),
        code([
            "import torch",
            "from torch.utils.data import Dataset",
            "from idx_readers import MNISTDataset",
            "",
            "class TorchMNISTDataset(Dataset):",
            "    def __init__(self, images_path, labels_path):",
            "        self.source = MNISTDataset(",
            "            images_path, labels_path",
            "        )",
            "",
            "    def __len__(self):",
            "        return len(self.source)",
            "",
            "    def __getitem__(self, index):",
            "        image, label = self.source[index]",
            "        image_tensor = torch.tensor(",
            "            image, dtype=torch.float32",
            "        ).unsqueeze(0) / 255.0",
            "        label_tensor = torch.tensor(",
            "            label, dtype=torch.long",
            "        )",
            "        return image_tensor, label_tensor",
            "",
            "dataset = TorchMNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "print(len(dataset))",
            "image, label = dataset[0]",
            "print(image.shape, label)"
        ].join("\n"), "用适配器把 MNIST 样本转换为 Tensor"),
        paragraph("unsqueeze(0) 在图片前面增加通道维度。原始 IDX 读取器返回二维像素矩阵，形状通常是 28×28；转换后单张灰度图片的张量形状为 1×28×28。像素除以 255 后，数值范围变为 0 到 1。标签使用 torch.long，符合常见分类损失函数对类别索引的要求。"),
        code([
            "from torch.utils.data import DataLoader",
            "",
            "loader = DataLoader(",
            "    dataset,",
            "    batch_size=64,",
            "    shuffle=True",
            ")",
            "",
            "for images, labels in loader:",
            "    print(images.shape)",
            "    print(labels.shape)",
            "    break"
        ].join("\n"), "通过 DataLoader 产生 mini-batch"),
        paragraph("当 batch_size 为 64 时，通常会得到形状为 64×1×28×28 的图片张量，以及形状为 64 的标签张量。DataLoader 会调用数据集的索引接口取得样本，并使用默认整理规则把相同结构的张量组合起来。最后一个 batch 可能不足 64 条。"),
        callout("为什么不直接让 IDXImageReader 继承 PyTorch Dataset？", "文件格式读取和框架张量转换是不同职责。通过 TorchMNISTDataset 适配器，可以继续独立测试纯 Python 读取器，也可以在未来替换为其他数据源，而不必把 PyTorch 依赖带进底层文件读取模块。"),
        practice("练习：检查张量形状", "打印 dataset[0] 的图片形状、数据类型、最小值和最大值，并确认标签是整数类别索引。"),
        practice("练习：比较 shuffle", "分别设置 shuffle=True 和 shuffle=False，连续观察两个 batch 的标签顺序。解释为什么 shuffle 不应该改变图片与标签之间的对应关系。"),
        thinking("MNISTDataset 已经可迭代，为什么 DataLoader 还需要索引接口？", "PyTorch 的 map-style Dataset 通常通过 __len__ 和 __getitem__ 提供随机访问能力。DataLoader 可以根据采样器生成索引，再按这些索引读取样本；这与纯 Python 的顺序迭代是互补的接口。"),
        checklist([
            "我能区分自定义 MNISTDataset 与 PyTorch Dataset",
            "我能解释适配器为什么不需要修改底层读取器",
            "我能把二维图片和整数标签转换为合适的 Tensor",
            "我能解释 DataLoader 如何使用数据集的索引接口"
        ])
    ]
);


py_11_09.outcomes = [
    "区分第十章的纯 Python MNISTDataset 与 PyTorch Dataset。",
    "使用适配器将 IDX 样本转换为图片张量和标签张量。",
    "使用 DataLoader 按批次读取 MNIST 数据，并理解 shuffle 的作用。"
];


export default py_11_09;
