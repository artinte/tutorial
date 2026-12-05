import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_15 = lesson(
    "py-11-15",
    "综合实践：构建一个小型 MNIST 数据管道",
    "综合使用 MNISTDataset、生成器、过滤、转换、batch 和统计。",
    [
        paragraph("本节把第十章的读取器和本章的生成器知识组合成一个小项目。我们不再另造一个与前文无关的收支记录或分数列表，而是继续使用 MNISTDataset：读取样本、筛选类别、归一化像素、分批输出，并统计处理结果。"),
        paragraph("请确认 idx_readers.py 中已经包含第十章实现的 MNISTDataset、IDXImageReader 和 IDXLabelReader。以下代码只依赖 MNISTDataset 的公开接口，不需要知道 IDX 文件头和字节偏移量。"),
        code([
            "from idx_readers import MNISTDataset",
            "",
            "dataset = MNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "def filter_label(samples, target_label):",
            "    for image, label in samples:",
            "        if label == target_label:",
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
            "def batch_generator(samples, batch_size):",
            "    if batch_size <= 0:",
            "        raise ValueError(\"batch_size 必须大于 0\")",
            "",
            "    batch = []",
            "    for sample in samples:",
            "        batch.append(sample)",
            "        if len(batch) == batch_size:",
            "            yield batch",
            "            batch = []",
            "",
            "    if batch:",
            "        yield batch"
        ].join("\n"), "定义读取之后的处理阶段"),
        paragraph("三个函数各自承担一项职责：filter_label() 过滤类别，normalize() 转换像素，batch_generator() 负责分批。它们都不修改 MNISTDataset，也不需要了解 IDX 文件的二进制格式。"),
        code([
            "pipeline = filter_label(dataset, target_label=7)",
            "pipeline = normalize(pipeline)",
            "",
            "total_samples = 0",
            "total_batches = 0",
            "",
            "for batch in batch_generator(pipeline, batch_size=32):",
            "    total_batches += 1",
            "    total_samples += len(batch)",
            "    print(\"batch:\", total_batches)",
            "    print(\"samples:\", len(batch))",
            "",
            "print(\"total batches:\", total_batches)",
            "print(\"total samples:\", total_samples)"
        ].join("\n"), "串联管道并消费结果"),
        paragraph("注意，生成器具有惰性。pipeline 只是一个尚未完全执行的处理过程；进入 for 循环后才会读取样本、筛选标签、归一化和组成 batch。统计循环结束时，数据才被完整消费。"),
        code([
            "def count_labels(dataset):",
            "    counts = {label: 0 for label in range(10)}",
            "    for image, label in dataset:",
            "        counts[label] += 1",
            "    return counts",
            "",
            "label_counts = count_labels(dataset)",
            "print(label_counts)"
        ].join("\n"), "统计数据集中的类别分布"),
        paragraph("count_labels() 会完整遍历数据集一次。由于 MNISTDataset 是可重复遍历的对象，之后仍然可以再次创建新的遍历过程。不要把已经耗尽的生成器误认为可以自动从头开始；如果需要重新处理数据，应重新调用 filter_label(dataset, ...) 创建新的生成器。"),
        concepts([
            "MNISTDataset：提供长度和按索引读取能力。",
            "filter_label：按标签筛选样本。",
            "normalize：将像素值转换到 0–1 范围。",
            "batch_generator：把连续样本组成小批次。",
            "count_labels：遍历数据集并统计类别分布。"
        ]),
        practice("练习 1：支持多个目标标签", "将 filter_label() 改为接收一个标签集合，例如 {1, 7}，只保留集合中的类别。"),
        practice("练习 2：增加 drop_last", "为 batch_generator() 增加 drop_last 参数。为 True 时丢弃最后不足 batch_size 的样本；为 False 时保留。"),
        practice("练习 3：比较两种遍历方式", "先统计类别分布，再重新创建筛选生成器并处理标签 7。解释为什么 dataset 可以重新遍历，而旧的生成器对象已经耗尽。"),
        thinking("为什么本项目没有在 MNISTDataset 中增加 normalize() 和 batch()？", "数据集对象负责回答“第 N 个样本是什么”；归一化和分批是不同使用场景下的处理策略。把这些逻辑留在外部，可以让同一个数据集服务于统计分析、可视化和模型训练。"),
        callout("项目完成标准", "你应该能够从 IDX 文件创建 MNISTDataset，使用生成器按需筛选和转换样本，再按 batch 输出结果；整个过程中不需要一次性把所有图片加载到内存。"),
        checklist([
            "我能复用第十章实现的 MNISTDataset",
            "我能把筛选、归一化和分批拆成独立生成器",
            "我能解释生成器管道何时执行以及何时耗尽",
            "我能区分可重复遍历的数据集与一次性生成器",
            "我能统计数据集类别分布并重新执行新的处理流程"
        ])
    ]
);


py_11_15.outcomes = [
    "复用 MNISTDataset 构建完整的纯 Python 数据处理管道。",
    "实现按标签筛选、像素归一化、batch 生成和类别统计。",
    "理解数据集对象可重复遍历与生成器一次性消费的区别。",
    "根据职责边界决定读取、转换和批处理逻辑的组织位置。"
];


export default py_11_15;
