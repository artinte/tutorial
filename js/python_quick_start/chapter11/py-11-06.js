import {
    paragraph, code, practice, thinking, callout,
    concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_11_06 = lesson(
    "py-11-06",
    "Iterable 与 Iterator",
    "通过第十章的 MNISTDataset，理解可迭代对象、迭代器和迭代协议。",
    [
        paragraph("列表、字符串、元组、字典、集合、range 等对象都可以被 for 循环遍历，这类对象称为 iterable（可迭代对象）。第十章我们实现的 MNISTDataset 也具备这种能力：它知道数据集有多少样本，并能按索引取得一张图片和对应标签。"),
        code([
            "from idx_readers import MNISTDataset",
            "",
            "dataset = MNISTDataset(",
            "    \"train-images-idx3-ubyte\",",
            "    \"train-labels-idx1-ubyte\"",
            ")",
            "",
            "print(len(dataset))",
            "",
            "for image, label in dataset:",
            "    print(\"label:\", label)",
            "    break"
        ].join("\n"), "遍历第十章实现的 MNISTDataset"),
        paragraph("这里的 dataset 是可迭代对象。它本身代表整个数据集，而不是某一个固定的遍历位置。每次执行 for，Python 都会向它请求一个新的迭代器。"),
        code([
            "numbers = [10, 20, 30]",
            "",
            "iterator = iter(numbers)",
            "",
            "print(next(iterator))",
            "print(next(iterator))",
            "print(next(iterator))"
        ].join("\n"), "iter() 与 next()"),
        paragraph("iter(iterable) 会取得迭代器，next(iterator) 则向迭代器请求下一个元素。迭代器会记住当前进度；当没有更多元素时，next() 抛出 StopIteration。for 循环会自动捕获这个异常并结束循环。"),
        code([
            "iterator = iter(dataset)",
            "",
            "first_sample = next(iterator)",
            "second_sample = next(iterator)",
            "",
            "first_image, first_label = first_sample",
            "second_image, second_label = second_sample",
            "",
            "print(first_label, second_label)"
        ].join("\n"), "逐个取得 MNIST 样本"),
        concepts([
            "Iterable：能够通过 iter() 提供一个迭代器的对象。",
            "Iterator：记录遍历进度，并通过 next() 逐个产生元素。",
            "MNISTDataset：可重复遍历的数据集对象；每次 iter(dataset) 都会开始一次新的遍历。",
            "迭代器通常是一次性的；耗尽后不会自动回到开头。"
        ]),
        code([
            "iterator = iter([10, 20, 30])",
            "",
            "while True:",
            "    try:",
            "        value = next(iterator)",
            "    except StopIteration:",
            "        break",
            "    print(value)"
        ].join("\n"), "for 循环背后的过程"),
        callout("重要区别", "不要把 dataset 和 iter(dataset) 当成同一个东西。dataset 表示数据集本身，可以多次遍历；iterator 表示一次具体的遍历过程，会随着 next() 不断向前移动。"),
        practice("练习：观察两次遍历", "分别执行两次 for image, label in dataset，观察第二次是否会从第一条样本重新开始。再对同一个 iterator 连续调用 next()，直到出现 StopIteration。"),
        thinking("为什么 MNISTDataset 不直接把所有样本预先装进一个列表？", "第十章的读取器支持按索引从文件读取样本。数据集可以按需提供样本，不需要在创建对象时把所有图片都加载到内存。"),
        checklist([
            "我能区分可迭代对象与迭代器",
            "我能解释 iter()、next() 和 StopIteration",
            "我能说明 MNISTDataset 为什么可以被 for 循环遍历",
            "我理解数据集对象与一次性迭代器的区别"
        ])
    ]
);


py_11_06.outcomes = [
    "区分可迭代对象与迭代器，理解 Python 迭代协议。",
    "使用 iter、next 和 StopIteration 观察 MNISTDataset 的遍历过程。",
    "理解可重复遍历的数据集对象与一次性迭代器的区别。"
];


export default py_11_06;
