/* PYTHON QUICK START · CHAPTER 08 · LESSON 16
   让 MNIST 读取器支持按需读取与完整性校验 */

import {
    paragraph, heading, code, practice, thinking, note,
    callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-08-16",
    "让 MNIST 读取器支持按需读取与完整性校验",
    "在 IDX 读取器基础上，处理文件头校验、文件长度检查、随机访问和流式读取。",
    [
        paragraph("上一节已经把 MNIST IDX 文件中的字节解析成图像和标签。本节继续解决真实数据读取器必须面对的问题：文件可能被截断，文件头可能不正确，用户可能只想查看指定图片，也可能希望逐张处理整个数据集，而不是一次把所有图片放进内存。"),
        callout("本节目标", "把读取器从示例代码提升为有基本边界检查的数据读取工具。全程只使用 Python 标准库，不需要安装 NumPy 或 Pillow。"),
        heading("IDX 文件的布局"),
        paragraph("图像文件头占 16 字节，依次保存 magic number、图像数量、行数和列数；之后每张图片占 rows × cols 字节。标签文件头占 8 字节，后面每个样本对应一个标签字节。多字节整数使用大端序。"),
        code("图像文件：\\nmagic number：4 字节\\nimage count：4 字节\\nrows：4 字节\\ncolumns：4 字节\\n随后是连续的图像像素数据\\n\\n标签文件：\\nmagic number：4 字节\\nlabel count：4 字节\\n随后每个样本占 1 字节", "IDX 文件结构"),
        paragraph("MNIST 图像 magic number 是 2051，标签 magic number 是 2049。struct.unpack('>IIII', ...) 和 struct.unpack('>II', ...) 分别用于解析两种文件头。"),
        heading("先检查读取到的字节数量"),
        code("import struct\\nfrom pathlib import Path\\n\\nIMAGE_MAGIC = 2051\\nLABEL_MAGIC = 2049\\n\\ndef read_exact(file, size, description):\\n    data = file.read(size)\\n    if len(data) != size:\\n        raise ValueError(\\n            f'{description}不完整：需要 {size} 字节，实际 {len(data)} 字节'\\n        )\\n    return data\\n\\ndef read_image_header(file):\\n    header = read_exact(file, 16, '图像文件头')\\n    magic, count, rows, cols = struct.unpack('>IIII', header)\\n    if magic != IMAGE_MAGIC:\\n        raise ValueError(f'图像文件 magic number 错误：{magic}')\\n    if rows <= 0 or cols <= 0:\\n        raise ValueError('图像行数和列数必须大于 0')\\n    return count, rows, cols\\n\\ndef read_label_header(file):\\n    header = read_exact(file, 8, '标签文件头')\\n    magic, count = struct.unpack('>II', header)\\n    if magic != LABEL_MAGIC:\\n        raise ValueError(f'标签文件 magic number 错误：{magic}')\\n    return count", "解析并验证 IDX 文件头"),
        paragraph("不能假设 file.read(16) 一定返回 16 个字节。文件可能为空，也可能只下载了一部分。read_exact() 把读取指定长度和检查完整性的规则集中起来。"),
        heading("校验文件长度"),
        paragraph("如果文件头声明有 count 张 rows × cols 图片，完整图像文件的长度应为 16 + count × rows × cols。标签文件长度应为 8 + count。"),
        code("def validate_image_file(path):\\n    path = Path(path)\\n    with path.open('rb') as file:\\n        count, rows, cols = read_image_header(file)\\n\\n    expected = 16 + count * rows * cols\\n    actual = path.stat().st_size\\n    if actual != expected:\\n        raise ValueError(f'图像文件长度不匹配：预期 {expected}，实际 {actual}')\\n    return {'count': count, 'rows': rows, 'cols': cols}\\n\\ndef validate_label_file(path):\\n    path = Path(path)\\n    with path.open('rb') as file:\\n        count = read_label_header(file)\\n    expected = 8 + count\\n    actual = path.stat().st_size\\n    if actual != expected:\\n        raise ValueError(f'标签文件长度不匹配：预期 {expected}，实际 {actual}')\\n    return {'count': count}", "根据文件头计算预期长度"),
        note("长度为什么要求完全一致？", "标准 MNIST IDX 文件的布局是确定的，多出或缺少字节都值得报告。其他格式如果允许尾部扩展，应依据格式规范决定是否接受额外数据。"),
        heading("随机访问：只读取指定图片"),
        paragraph("每张图片占 rows × cols 字节。第 index 张图片的起始偏移量是 16 + index × rows × cols。seek() 可以直接移动到该位置，不必先加载前面的图片。"),
        code("def read_image(path, image_index):\\n    path = Path(path)\\n    with path.open('rb') as file:\\n        count, rows, cols = read_image_header(file)\\n        if not 0 <= image_index < count:\\n            raise IndexError('图片编号超出范围')\\n        image_size = rows * cols\\n        offset = 16 + image_index * image_size\\n        file.seek(offset)\\n        pixels = read_exact(file, image_size, '图像像素数据')\\n\\n    return [\\n        list(pixels[row * cols:(row + 1) * cols])\\n        for row in range(rows)\\n    ]\\n\\nimage = read_image('train-images-idx3-ubyte', 12)\\nprint(len(image), len(image[0]))", "按索引读取图像"),
        paragraph("image_index 从 0 开始。seek() 的偏移量以字节为单位，必须把文件头的 16 字节计入起始位置。读取后再按行切分像素，就能得到二维整数列表。"),
        heading("流式读取：逐张处理"),
        code("def iter_images(path):\\n    path = Path(path)\\n    with path.open('rb') as file:\\n        count, rows, cols = read_image_header(file)\\n        image_size = rows * cols\\n        for image_index in range(count):\\n            pixels = read_exact(file, image_size, f'第 {image_index} 张图片')\\n            image = [\\n                list(pixels[row * cols:(row + 1) * cols])\\n                for row in range(rows)\\n            ]\\n            yield image_index, image\\n\\nfor index, image in iter_images('train-images-idx3-ubyte'):\\n    print(index, image)\\n    if index == 0:\\n        break", "通过生成器逐张读取"),
        paragraph("生成器执行到 yield 时会暂停，下一次迭代再继续。调用方可以逐张处理图片，不必把整个数据集保存在内存中。迭代结束或生成器关闭时，with 管理的文件会被释放。"),
        heading("读取标签并校验数据集"),
        code("def read_label(path, label_index):\\n    path = Path(path)\\n    with path.open('rb') as file:\\n        count = read_label_header(file)\\n        if not 0 <= label_index < count:\\n            raise IndexError('标签编号超出范围')\\n        file.seek(8 + label_index)\\n        return read_exact(file, 1, '标签数据')[0]\\n\\ndef validate_dataset(images_path, labels_path):\\n    images = validate_image_file(images_path)\\n    labels = validate_label_file(labels_path)\\n    if images['count'] != labels['count']:\\n        raise ValueError('图像数量与标签数量不一致')\\n    return {\\n        'image_count': images['count'],\\n        'rows': images['rows'],\\n        'cols': images['cols']\\n    }", "读取标签并校验数量"),
        paragraph("图像和标签按相同索引一一对应。读取第 12 张图片时，应读取第 12 个标签；批量处理前先确认两份文件声明的样本数量一致。"),
        heading("不下载 MNIST，也能验证偏移量"),
        paragraph("可以构造一个极小的 IDX 文件：两张 2 × 2 图片和两个标签。这样只用几十个字节，就能验证文件头、随机读取和标签索引。"),
        code("images_path = Path('tiny-images.idx3')\\nlabels_path = Path('tiny-labels.idx1')\\n\\nimage_header = struct.pack('>IIII', 2051, 2, 2, 2)\\nimage_data = bytes([0, 10, 20, 30, 40, 50, 60, 70])\\nimages_path.write_bytes(image_header + image_data)\\n\\nlabel_header = struct.pack('>II', 2049, 2)\\nlabels_path.write_bytes(label_header + bytes([3, 7]))\\n\\nprint(validate_dataset(images_path, labels_path))\\nprint(read_image(images_path, 1))\\nprint(read_label(labels_path, 1))", "构造微型 IDX 文件"),
        code("{'image_count': 2, 'rows': 2, 'cols': 2}\\n[[40, 50], [60, 70]]\\n7", "预期输出"),
        paragraph("这组数据能验证第二张图片的偏移量是否正确。正式读取真实数据前，还应测试错误 magic number、文件头不完整、像素数据截断、标签数量不匹配和越界索引。"),
        concepts([
            "文件头解析：读取 magic number、样本数量和图像尺寸。",
            "完整性校验：比较实际长度与格式声明的预期长度。",
            "随机访问：通过 seek() 和偏移量读取指定样本。",
            "流式读取：通过生成器逐个产出样本，降低额外内存占用。",
            "数据集校验：确认图像与标签数量能够对应。"
        ]),
        practice("练习 86：检查错误的 Magic Number", "把微型图像文件头中的 2051 改成其他数字，确认程序抛出明确的 ValueError。"),
        practice("练习 87：模拟文件被截断", "创建文件头声明两张 2 × 2 图片、实际只写入一张图片像素的文件，运行完整性检查。"),
        practice("练习 88：实现标签迭代器", "仿照 iter_images() 编写 iter_labels()，逐个读取标签，而不是一次性读取全部标签。"),
        practice("练习 89：统计标签分布", "使用 collections.Counter 统计 0～9 各标签的数量，并比较逐个迭代与一次性读取的内存特点。"),
        practice("练习 90：实现按索引浏览", "编写命令行程序，接收图片文件路径和图片编号，调用 read_image() 打印对应二维像素列表。"),
        thinking("随机访问和流式读取分别适合什么场景？", "随机访问适合查看少量指定样本或抽样检查；流式读取适合遍历整个数据集、统计信息或逐条转换。两者解决的问题不同。"),
        checklist([
            "我知道 MNIST 图像和标签文件头分别占多少字节",
            "我能检查 read() 是否读到了指定字节数",
            "我能验证 magic number 和图像尺寸",
            "我能根据文件头计算预期文件长度",
            "我能使用 seek() 按偏移量读取指定图片",
            "我理解生成器如何逐张产出图像",
            "我能读取指定索引的标签",
            "我能检查图像数量和标签数量是否一致",
            "我能用 struct.pack() 构造微型二进制测试文件"
        ]),
        note("下一章", "下一章进入异常处理、调试与测试。这里已经遇到 ValueError、IndexError 和文件读取错误；接下来会系统学习如何设计异常边界、定位问题，并用自动化测试保护读取逻辑。")
    ]
);

section.outcomes = [
    "根据 IDX 格式解析并验证图像、标签文件头及其数据长度。",
    "使用 seek() 和偏移量计算实现指定图像与标签的随机访问。",
    "使用生成器逐张读取图像，避免一次性加载整个数据集。",
    "使用微型二进制样本验证读取器的偏移量、文件完整性和数据对应关系。"
];

export const py_08_16 = section;
export default py_08_16;
