import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_10 = lesson(
    "py-11-10",
    "DataLoader：批处理、打乱与数据预加载",
    "复用上一节的 TorchMNISTDataset，理解 DataLoader 如何组织 batch。",
    [
        paragraph("上一节已经用 TorchMNISTDataset 把第十章的 MNISTDataset 适配为 PyTorch 数据集。本节不再重新定义一个无关的 NumberDataset，而是直接把这个真实数据集交给 DataLoader，观察样本如何变成 mini-batch。"),
        code([
            "from torch.utils.data import DataLoader",
            "",
            "# TorchMNISTDataset 在上一节中定义",
            "dataset = TorchMNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "loader = DataLoader(",
            "    dataset,",
            "    batch_size=64,",
            "    shuffle=True",
            ")",
            "",
            "for images, labels in loader:",
            "    print(\"images:\", images.shape)",
            "    print(\"labels:\", labels.shape)",
            "    break"
        ].join("\n"), "使用 MNIST 数据集创建 DataLoader"),
        paragraph("对于常见的 28×28 灰度 MNIST 图片，单个样本的图片张量形状为 1×28×28。batch_size=64 时，一个完整 batch 的图片形状通常为 64×1×28×28，标签形状为 64。若数据集最后剩余样本不足 64 条，默认仍会产生一个较小的最后 batch。"),
        paragraph("数据流可以概括为：TorchMNISTDataset 按索引提供单个样本 → DataLoader 采样并组合样本 → 训练循环取得一个 batch。"),
        concepts([
            "batch_size：每个 batch 包含多少样本。",
            "shuffle：每轮迭代开始时是否打乱样本索引。",
            "num_workers：用于并行加载数据的 worker 进程数。",
            "collate_fn：定义如何把多个样本整理成一个 batch。",
            "DataLoader：提供可迭代的数据流，而不是一次性返回全部 batch。"
        ]),
        paragraph("shuffle 改变的是样本访问顺序，不会破坏图片与标签之间的对应关系。DataLoader 通过数据集的索引接口取得一个完整样本，再把多个样本整理到一起。"),
        code([
            "loader = DataLoader(",
            "    dataset,",
            "    batch_size=32,",
            "    shuffle=False,",
            "    num_workers=0",
            ")",
            "",
            "for batch_index, (images, labels) in enumerate(loader):",
            "    print(batch_index, images.shape, labels.shape)",
            "    if batch_index == 1:",
            "        break"
        ].join("\n"), "调整 batch_size 与加载参数"),
        paragraph("num_workers=0 表示在主进程中加载，便于初学者调试。增加 worker 数量可能提升吞吐量，但也会增加进程和内存开销；在 Windows 环境中，使用多进程加载时还需要注意主程序入口保护等要求。"),
        callout("训练性能中的关键问题", "如果 GPU 很快，但 CPU、磁盘或数据预处理太慢，GPU 可能会等待数据。此时模型本身可能不是瓶颈，数据管道才是瓶颈。"),
        practice("练习 96：观察 batch", "修改 batch_size 和 shuffle，观察图片张量形状、标签形状和样本顺序。确认改变 shuffle 后，同一图片仍然对应原来的标签。"),
        practice("练习：检查最后一个 batch", "分别设置 drop_last=False 和 drop_last=True，比较最后一个 batch 的大小，以及整个 epoch 实际使用的样本数量。"),
        thinking("为什么 DataLoader 不直接把整个数据集转换成一个大张量？", "数据集规模可能很大。按 batch 加载可以限制每次进入训练步骤的数据量，也为打乱顺序、并行读取和预加载提供了空间。"),
        checklist([
            "我能复用上一节的 TorchMNISTDataset 创建 DataLoader",
            "我能解释 batch_size、shuffle 和 drop_last",
            "我能读取并解释图片和标签 batch 的形状",
            "我理解 num_workers 对性能和资源的影响"
        ])
    ]
);


py_11_10.outcomes = [
    "使用 TorchMNISTDataset 创建 DataLoader 并产生 mini-batch。",
    "解释 batch_size、shuffle、drop_last 和 num_workers 的作用。",
    "通过张量形状验证图片与标签被正确组织到 batch 中。"
];


export default py_11_10;
