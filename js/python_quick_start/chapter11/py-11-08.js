import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_08 = lesson(
    "py-11-08",
    "数据管道：从读取到处理",
    "将 MNISTDataset、生成器和普通函数组合成按需执行的数据处理管道。",
    [
        paragraph("真实的数据处理通常不是一步完成的。数据源会经过读取、过滤、转换和分批等阶段，最后交给分析程序或模型。第十章的 MNISTDataset 已经解决了“如何取得一条样本”，本节在它的外部增加处理步骤，而不把所有职责塞回数据集类。"),
        code([
            "from idx_readers import MNISTDataset",
            "",
            "dataset = MNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "def filter_label(samples, target):",
            "    for image, label in samples:",
            "        if label == target:",
            "            yield image, label",
            "",
            "def normalize_images(samples):",
            "    for image, label in samples:",
            "        normalized = [",
            "            [pixel / 255 for pixel in row]",
            "            for row in image",
            "        ]",
            "        yield normalized, label",
            "",
            "pipeline = filter_label(dataset, 7)",
            "pipeline = normalize_images(pipeline)",
            "",
            "for image, label in pipeline:",
            "    print(label, image[0][:5])",
            "    break"
        ].join("\n"), "MNIST 样本过滤与转换管道"),
        paragraph("filter_label() 只负责筛选标签，normalize_images() 只负责像素归一化。两者都接收可迭代对象并产生生成器，因此可以串联。数据不会因为建立 pipeline 变量就立即全部读取；真正遍历 pipeline 时，读取和转换才逐步发生。"),
        concepts([
            "数据源：MNISTDataset，负责按索引读取图片与标签。",
            "过滤阶段：只保留符合条件的样本。",
            "转换阶段：将像素从 0–255 缩放到 0–1。",
            "消费阶段：for 循环逐条取得最终结果。",
            "每一层只做一件事，便于单独测试和替换。"
        ]),
        code([
            "def batch_samples(samples, batch_size):",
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
            "        yield batch",
            "",
            "for batch in batch_samples(dataset, 4):",
            "    print(\"batch size:\", len(batch))"
        ].join("\n"), "为数据流增加分批阶段"),
        paragraph("最后一个 batch 可能不足 batch_size。上面的实现会把剩余样本作为最后一批产生，而不是丢弃。若业务要求每批大小完全相同，可以增加 drop_last 参数，但应该明确说明被丢弃的样本。"),
        callout("管道的关键", "MNISTDataset 管理样本访问；生成器负责按需过滤、转换和分批。不要为了使用生成器而重复实现读取器，也不要让读取器承担数据增强、训练批处理等上层职责。"),
        practice("练习：添加像素阈值过滤", "实现 filter_nonzero(samples)，只保留至少有一个非零像素的图片。将它放在归一化之前或之后，比较两种顺序是否得到相同结果。"),
        practice("练习：组合三个阶段", "把标签筛选、像素归一化和分批三个阶段串联起来。只消费第一批，观察是否会处理整个数据集。"),
        thinking("为什么转换函数不直接修改 IDXImageReader？", "读取器应当忠实提供文件中的原始像素。归一化、增强和筛选属于可替换的数据处理策略，放在管道外部可以避免读取器和某一种训练任务耦合。"),
        checklist([
            "我能把数据源、过滤、转换和消费拆成独立阶段",
            "我能使用 yield 串联多个处理步骤",
            "我能说明数据管道何时真正执行",
            "我能实现保留最后不足一批样本的 batch 生成器"
        ])
    ]
);


py_11_08.outcomes = [
    "以 MNISTDataset 作为数据源构建惰性数据管道。",
    "使用生成器实现过滤、像素归一化和分批处理。",
    "理解读取器、数据转换与批处理之间的职责边界。"
];


export default py_11_08;
