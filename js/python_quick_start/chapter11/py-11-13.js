import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_13 = lesson(
    "py-11-13",
    "从数据管道到真实数据集",
    "把 MNIST IDX 读取器、生成器管道和 DataLoader 串成完整的数据处理流程。",
    [
        paragraph("前面几节已经把第十章的 MNISTDataset 接入迭代器、生成器和 PyTorch Dataset。本节从工程角度回顾完整流程：底层读取器负责解析文件，MNISTDataset 负责组合样本，生成器负责按需过滤和转换，PyTorch 适配器负责张量化，DataLoader 负责批处理。"),
        concepts([
            "磁盘文件：保存 IDX 图像和标签数据。",
            "IDXImageReader / IDXLabelReader：读取各自格式的数据。",
            "MNISTDataset：按相同索引组合图像和标签。",
            "Generator pipeline：按需过滤、转换和产生样本。",
            "TorchMNISTDataset：把 Python 数据转换为 Tensor。",
            "DataLoader：组织 batch 并提供训练循环所需的数据流。"
        ]),
        code([
            "from idx_readers import MNISTDataset",
            "",
            "dataset = MNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "def only_sevens(samples):",
            "    for image, label in samples:",
            "        if label == 7:",
            "            yield image, label",
            "",
            "def normalize(samples):",
            "    for image, label in samples:",
            "        image = [",
            "            [pixel / 255 for pixel in row]",
            "            for row in image",
            "        ]",
            "        yield image, label",
            "",
            "pipeline = normalize(only_sevens(dataset))",
            "",
            "for image, label in pipeline:",
            "    print(\"label:\", label)",
            "    print(\"first row:\", image[0][:8])",
            "    break"
        ].join("\n"), "纯 Python 的 MNIST 惰性管道"),
        paragraph("建立 pipeline 时，only_sevens() 和 normalize() 返回生成器对象；它们不会立即遍历整个数据集。只有进入 for 循环时，数据才从 MNISTDataset 逐条读取，并依次经过过滤和归一化。"),
        code([
            "from torch.utils.data import Dataset, DataLoader",
            "import torch",
            "",
            "class TorchMNISTDataset(Dataset):",
            "    def __init__(self, source):",
            "        self.source = source",
            "",
            "    def __len__(self):",
            "        return len(self.source)",
            "",
            "    def __getitem__(self, index):",
            "        image, label = self.source[index]",
            "        image = torch.tensor(",
            "            image, dtype=torch.float32",
            "        ).unsqueeze(0) / 255.0",
            "        return image, torch.tensor(label, dtype=torch.long)",
            "",
            "torch_dataset = TorchMNISTDataset(dataset)",
            "loader = DataLoader(",
            "    torch_dataset, batch_size=64, shuffle=True",
            ")",
            "",
            "for images, labels in loader:",
            "    print(images.shape, labels.shape)",
            "    break"
        ].join("\n"), "接入 PyTorch 的批处理流程"),
        paragraph("这里展示两种不同的消费方式：纯 Python 生成器管道适合自定义顺序处理；PyTorch DataLoader 则通过索引和采样器组织训练批次。两者可以共享底层 MNISTDataset，但不应把生成器管道和 DataLoader 混成一个职责不清的类。"),
        callout("工程边界", "MNISTDataset 提供原始样本，不负责归一化或训练策略。需要不同预处理时，可以在外部生成器或 PyTorch 适配器中实现，底层读取器不必随任务变化。"),
        practice("练习：增加类别筛选", "将 only_sevens 改为接收 target_label 参数，并比较标签 0、1、7 的样本数量。注意若要统计全部数据，需要完整遍历一次。"),
        practice("练习：增加 batch 统计", "在 DataLoader 循环中统计每个 batch 的样本数，并验证所有 batch 的样本总数是否等于数据集长度。"),
        thinking("如果数据集大到无法随机读取怎么办？", "当前 IDX 读取器支持按索引定位，适合 map-style 数据集。如果数据来自网络流、日志文件或只能顺序消费的流式数据，可以设计 IterableDataset 或纯生成器数据源。两种模型服务于不同的数据访问模式。"),
        checklist([
            "我能说出 MNIST 数据从磁盘到样本的各层职责",
            "我能把 MNISTDataset 接入惰性生成器管道",
            "我能区分纯 Python 管道与 PyTorch DataLoader",
            "我能解释预处理逻辑为什么不应塞进底层读取器"
        ])
    ]
);


py_11_13.outcomes = [
    "描述 IDX 读取器、MNISTDataset、生成器和 DataLoader 的分层关系。",
    "构建按需执行的 MNIST 过滤与归一化管道。",
    "理解 map-style 数据集与流式数据源的不同适用场景。"
];


export default py_11_13;
