import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_07 = lesson(
    "py-11-07",
    "生成器：需要的时候再产生数据",
    "使用 yield 按需产生 MNIST 样本，理解惰性计算与生成器的状态。",
    [
        paragraph("生成器（Generator）是一种特殊的迭代器。它不会一次性计算所有结果，而是在调用 next() 或进入下一轮 for 循环时，才继续执行到下一个 yield。"),
        code([
            "def numbers():",
            "    for number in range(5):",
            "        yield number",
            "",
            "for number in numbers():",
            "    print(number)"
        ].join("\n"), "最简单的生成器"),
        paragraph("生成器函数调用时不会立即执行函数体，而是返回一个生成器对象。每次请求下一个值，函数才从上次暂停的位置继续运行。"),
        code([
            "from idx_readers import MNISTDataset",
            "",
            "dataset = MNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "def read_samples(dataset):",
            "    for index in range(len(dataset)):",
            "        yield dataset[index]",
            "",
            "samples = read_samples(dataset)",
            "image, label = next(samples)",
            "print(\"first label:\", label)"
        ].join("\n"), "把 MNISTDataset 包装为生成器"),
        paragraph("注意，MNISTDataset 已经支持迭代。上面的 read_samples() 不是必须的，它只是为了演示如何在数据源外面增加一个按需产生样本的生成器层。真实项目中，如果没有额外处理逻辑，直接 for sample in dataset 通常更简单。"),
        code([
            "def samples_with_label(dataset, target_label):",
            "    for image, label in dataset:",
            "        if label == target_label:",
            "            yield image, label",
            "",
            "sevens = samples_with_label(dataset, 7)",
            "",
            "for image, label in sevens:",
            "    print(\"found label:\", label)",
            "    break"
        ].join("\n"), "只按需产生指定标签的样本"),
        concepts([
            "yield 会把一个值交给调用者，并暂停生成器函数。",
            "下一次 next() 会从暂停位置继续执行。",
            "生成器不会预先创建全部结果，适合逐条处理大量数据。",
            "生成器对象本身通常只能从当前位置继续，遍历结束后即被耗尽。"
        ]),
        code([
            "def huge_numbers():",
            "    number = 0",
            "    while True:",
            "        yield number",
            "        number += 1",
            "",
            "numbers = huge_numbers()",
            "print(next(numbers))",
            "print(next(numbers))",
            "print(next(numbers))"
        ].join("\n"), "无限生成器"),
        paragraph("MNIST 数据集是有限的，但生成器也可以表示理论上无限的数据流。关键不是数据是否有限，而是调用者是否需要一次性获得所有结果。"),
        practice("练习：生成指定类别样本", "编写 samples_with_label(dataset, target_label)，让它只产生指定标签的图片。使用 next() 取得第一张符合条件的图片，并说明函数调用时是否已经读取了全部图片。"),
        practice("练习：统计前 N 个样本", "编写 take_samples(dataset, limit) 生成器，最多产生 limit 个样本。不要先构造完整列表。"),
        thinking("生成器一定比列表好吗？", "如果数据需要反复随机访问，列表或支持索引的数据集更合适；如果只需要顺序消费一次，生成器通常更节省内存。选择取决于访问方式，而不是盲目追求惰性计算。"),
        checklist([
            "我能编写包含 yield 的生成器函数",
            "我能解释生成器暂停和恢复的过程",
            "我能使用生成器逐条筛选 MNIST 样本",
            "我能区分按需产生数据与一次性创建列表"
        ])
    ]
);


py_11_07.outcomes = [
    "编写使用 yield 的生成器函数，并解释其暂停与恢复过程。",
    "使用生成器对 MNISTDataset 的样本进行按需筛选。",
    "根据访问需求判断是否需要额外的生成器包装层。"
];


export default py_11_07;
