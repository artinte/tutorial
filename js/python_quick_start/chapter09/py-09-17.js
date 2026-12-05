/* PYTHON QUICK START · CHAPTER 09 · LESSON 17
   为 MNIST IDX 读取器建立异常体系与自动化测试 */

import {
    paragraph, heading, code, practice, thinking, note,
    callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-09-17",
    "为 MNIST IDX 读取器建立异常体系与自动化测试",
    "把上一章的二进制读取器变成可测试的模块，针对损坏文件、格式错误、索引越界和图像标签不匹配建立清晰的异常边界。",
    [
        paragraph("上一章实现了 MNIST IDX 文件头解析、长度校验、随机访问和生成器读取。现在换一个角度：如果文件不存在、文件头只有几个字节、magic number 错误、数据区被截断，或者调用者传入负数索引，程序应该怎样报告问题？更重要的是，如何用自动化测试保证这些错误以后不会再次出现？"),
        callout("本节项目", "不再把所有逻辑堆在一个脚本里。我们将读取逻辑放入 idx_reader.py，把测试放入 test_idx_reader.py，并用 unittest 和临时文件构造可重复的测试数据。"),
        heading("先划分错误类型"),
        paragraph("异常不是越多越好。应该根据调用者能否采取不同处理方式来划分。文件不存在属于文件系统错误；文件内容不符合 IDX 规范属于格式错误；索引超出有效范围属于调用参数错误；图像与标签数量不一致属于数据集一致性错误。"),
        concepts([
            "FileNotFoundError：指定文件不存在，通常由 pathlib 或 open() 抛出。",
            "IDXFormatError：文件存在，但文件头、magic number 或数据长度不符合 IDX 规范。",
            "IndexError：请求的样本编号不在有效范围内。",
            "DatasetMismatchError：图像数量和标签数量无法一一对应。",
            "TypeError / ValueError：调用者传入了不合适的参数类型或值。"
        ]),
        note("不要把所有异常都改写成 RuntimeError", "保留有意义的异常类型，调用者才能分别处理“文件不存在”“文件损坏”和“索引错误”。自定义异常应该表达领域语义，而不是把 Python 已经提供的异常全部重新包装。"),
        heading("建立独立的读取模块"),
        paragraph("先创建 idx_reader.py。这里将文件格式错误和数据集不匹配定义为自定义异常；文件不存在仍然保留标准库的 FileNotFoundError。"),
        code("from pathlib import Path\nimport struct\n\nIMAGE_MAGIC = 2051\nLABEL_MAGIC = 2049\n\n\nclass IDXFormatError(ValueError):\n    \"\"\"IDX 文件头或数据布局不符合规范。\"\"\"\n\n\nclass DatasetMismatchError(ValueError):\n    \"\"\"图像和标签数据集无法按索引对应。\"\"\"\n\n\ndef read_exact(file, size, description):\n    data = file.read(size)\n    if len(data) != size:\n        raise IDXFormatError(\n            f'{description}不完整：需要 {size} 字节，实际 {len(data)} 字节'\n        )\n    return data\n\n\ndef read_image_header(file):\n    header = read_exact(file, 16, '图像文件头')\n    magic, count, rows, cols = struct.unpack('>IIII', header)\n    if magic != IMAGE_MAGIC:\n        raise IDXFormatError(f'图像 magic number 错误：{magic}')\n    if count <= 0 or rows <= 0 or cols <= 0:\n        raise IDXFormatError('图像数量、行数和列数必须大于 0')\n    return count, rows, cols\n\n\ndef read_label_header(file):\n    header = read_exact(file, 8, '标签文件头')\n    magic, count = struct.unpack('>II', header)\n    if magic != LABEL_MAGIC:\n        raise IDXFormatError(f'标签 magic number 错误：{magic}')\n    if count <= 0:\n        raise IDXFormatError('标签数量必须大于 0')\n    return count", "idx_reader.py：异常类型与文件头解析"),
        paragraph("注意：这里选择 count 必须大于 0，是本课程读取器对训练数据文件的约束。如果要支持合法的空数据集，应调整这一规则，并同步修改测试；不要在没有依据时把业务假设当成所有二进制格式的普遍规则。"),
        heading("把完整性校验和随机读取放进模块"),
        code("def validate_image_file(path):\n    path = Path(path)\n    with path.open('rb') as file:\n        count, rows, cols = read_image_header(file)\n\n    expected = 16 + count * rows * cols\n    actual = path.stat().st_size\n    if actual != expected:\n        raise IDXFormatError(\n            f'图像文件长度错误：预期 {expected} 字节，实际 {actual} 字节'\n        )\n    return count, rows, cols\n\n\ndef validate_label_file(path):\n    path = Path(path)\n    with path.open('rb') as file:\n        count = read_label_header(file)\n\n    expected = 8 + count\n    actual = path.stat().st_size\n    if actual != expected:\n        raise IDXFormatError(\n            f'标签文件长度错误：预期 {expected} 字节，实际 {actual} 字节'\n        )\n    return count\n\n\ndef read_image(path, index):\n    count, rows, cols = validate_image_file(path)\n    if not isinstance(index, int) or isinstance(index, bool):\n        raise TypeError('图片索引必须是整数')\n    if not 0 <= index < count:\n        raise IndexError(f'图片索引 {index} 超出范围 0..{count - 1}')\n\n    with Path(path).open('rb') as file:\n        file.seek(16 + index * rows * cols)\n        pixels = read_exact(file, rows * cols, '图像像素数据')\n\n    return [\n        list(pixels[row * cols:(row + 1) * cols])\n        for row in range(rows)\n    ]", "校验文件并按索引读取图片"),
        paragraph("validate_image_file() 在读取样本之前先验证整个文件长度。因此，即使目标图片本身位于文件开头，只要文件尾部被截断，也会先报告文件损坏。这种策略适合要求输入文件完整的场景；如果要支持超大文件的局部读取，可以另行设计只验证目标记录的读取接口。"),
        heading("标签读取和数据集一致性"),
        code("def read_label(path, index):\n    count = validate_label_file(path)\n    if not isinstance(index, int) or isinstance(index, bool):\n        raise TypeError('标签索引必须是整数')\n    if not 0 <= index < count:\n        raise IndexError(f'标签索引 {index} 超出范围 0..{count - 1}')\n\n    with Path(path).open('rb') as file:\n        file.seek(8 + index)\n        return read_exact(file, 1, '标签数据')[0]\n\n\ndef validate_dataset(images_path, labels_path):\n    image_count, rows, cols = validate_image_file(images_path)\n    label_count = validate_label_file(labels_path)\n\n    if image_count != label_count:\n        raise DatasetMismatchError(\n            f'图像数量为 {image_count}，标签数量为 {label_count}'\n        )\n\n    return {\n        'count': image_count,\n        'rows': rows,\n        'cols': cols\n    }", "标签读取与数据集校验"),
        paragraph("这里不使用 except 把所有异常吞掉。调用者可以明确捕获 IDXFormatError 并提示用户重新下载文件；捕获 FileNotFoundError 并提示检查路径；对 IndexError 则提示有效编号范围。"),
        heading("在程序边界处理异常，而不是在每个函数里隐藏异常"),
        code("import logging\nfrom idx_reader import (\n    IDXFormatError,\n    DatasetMismatchError,\n    validate_dataset,\n    read_image,\n    read_label,\n)\n\nlogging.basicConfig(\n    level=logging.INFO,\n    format='%(levelname)s %(message)s'\n)\n\n\ndef main():\n    images_path = 'train-images-idx3-ubyte'\n    labels_path = 'train-labels-idx1-ubyte'\n\n    try:\n        info = validate_dataset(images_path, labels_path)\n        image = read_image(images_path, 0)\n        label = read_label(labels_path, 0)\n    except FileNotFoundError:\n        logging.error('找不到 MNIST 文件，请检查文件路径')\n        return 1\n    except (IDXFormatError, DatasetMismatchError) as error:\n        logging.error('数据文件不可用：%s', error)\n        return 1\n    except IndexError as error:\n        logging.error('样本编号错误：%s', error)\n        return 1\n\n    logging.info('数据集检查通过：%s', info)\n    print('第一张图片尺寸：', len(image), len(image[0]))\n    print('第一张图片标签：', label)\n    return 0\n\n\nif __name__ == '__main__':\n    raise SystemExit(main())", "main.py：在应用边界处理异常"),
        paragraph("读取模块负责发现问题并抛出异常；命令行入口负责把异常转换成用户能理解的提示和退出状态。不要在 read_image() 内部捕获 Exception 后返回 None，否则调用者无法判断读取失败的真正原因。"),
        heading("用临时目录构造测试文件"),
        paragraph("测试不应该依赖真实 MNIST 下载文件，也不应该污染项目目录。unittest.TestCase 的 setUp() 可以为每个测试创建临时目录，addCleanup() 则确保测试结束后自动清理。"),
        code("import struct\nimport tempfile\nimport unittest\nfrom pathlib import Path\n\nfrom idx_reader import (\n    IDXFormatError,\n    DatasetMismatchError,\n    validate_dataset,\n    read_image,\n    read_label,\n)\n\n\nclass IDXReaderTests(unittest.TestCase):\n    def setUp(self):\n        self.temp_dir = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp_dir.cleanup)\n        self.root = Path(self.temp_dir.name)\n        self.images = self.root / 'images.idx3'\n        self.labels = self.root / 'labels.idx1'\n        self.write_valid_files()\n\n    def write_valid_files(self):\n        image_header = struct.pack('>IIII', 2051, 2, 2, 2)\n        image_data = bytes([0, 10, 20, 30, 40, 50, 60, 70])\n        self.images.write_bytes(image_header + image_data)\n\n        label_header = struct.pack('>II', 2049, 2)\n        self.labels.write_bytes(label_header + bytes([3, 7]))\n\n    def test_valid_dataset(self):\n        self.assertEqual(\n            validate_dataset(self.images, self.labels),\n            {'count': 2, 'rows': 2, 'cols': 2}\n        )\n\n    def test_read_second_image(self):\n        self.assertEqual(\n            read_image(self.images, 1),\n            [[40, 50], [60, 70]]\n        )\n\n    def test_read_second_label(self):\n        self.assertEqual(read_label(self.labels, 1), 7)", "测试基础结构与正常路径"),
        paragraph("setUp() 在每个测试方法运行前执行，因此每个测试都有一套独立、干净的文件。测试之间不应依赖执行顺序，也不应共享会被修改的文件。"),
        heading("用 assertRaises 检查异常路径"),
        code("    def test_missing_image_file(self):\n        with self.assertRaises(FileNotFoundError):\n            read_image(self.root / 'missing.idx3', 0)\n\n    def test_wrong_magic_number(self):\n        self.images.write_bytes(\n            struct.pack('>IIII', 999, 2, 2, 2)\n            + bytes([0, 1, 2, 3, 4, 5, 6, 7])\n        )\n        with self.assertRaisesRegex(IDXFormatError, 'magic number'):\n            read_image(self.images, 0)\n\n    def test_truncated_header(self):\n        self.images.write_bytes(b'IDX')\n        with self.assertRaisesRegex(IDXFormatError, '文件头不完整'):\n            read_image(self.images, 0)\n\n    def test_truncated_pixel_data(self):\n        header = struct.pack('>IIII', 2051, 2, 2, 2)\n        self.images.write_bytes(header + bytes([1, 2, 3]))\n        with self.assertRaisesRegex(IDXFormatError, '文件长度错误'):\n            read_image(self.images, 0)\n\n    def test_index_out_of_range(self):\n        with self.assertRaises(IndexError):\n            read_image(self.images, 2)\n\n    def test_boolean_is_not_an_index(self):\n        with self.assertRaises(TypeError):\n            read_image(self.images, True)\n\n    def test_image_label_count_mismatch(self):\n        self.labels.write_bytes(\n            struct.pack('>II', 2049, 1) + bytes([3])\n        )\n        with self.assertRaises(DatasetMismatchError):\n            validate_dataset(self.images, self.labels)\n\n\nif __name__ == '__main__':\n    unittest.main()", "测试损坏文件、错误格式和越界索引"),
        paragraph("assertRaises() 检查异常类型；assertRaisesRegex() 还可以检查错误信息中是否包含关键内容。测试不应过度依赖完整错误字符串，否则稍微调整措辞就会导致大量无意义的测试失败。"),
        heading("运行测试并理解结果"),
        code("python -m unittest -v test_idx_reader.py", "运行测试"),
        code("test_boolean_is_not_an_index ... ok\ntest_image_label_count_mismatch ... ok\ntest_index_out_of_range ... ok\ntest_missing_image_file ... ok\ntest_read_second_image ... ok\ntest_read_second_label ... ok\ntest_truncated_header ... ok\ntest_truncated_pixel_data ... ok\ntest_valid_dataset ... ok\ntest_wrong_magic_number ... ok\n\nRan 10 tests\n\nOK", "示例测试输出"),
        paragraph("实际运行时，测试名称和顺序可能略有不同。关键是每个测试都独立通过，并且测试确实覆盖了正常路径和预期的失败路径。不要为了得到 OK 而删除失败测试；失败往往意味着代码或测试数据中存在需要调查的问题。"),
        heading("调试失败测试：从最小复现开始"),
        concepts([
            "先看失败测试名称，确认是哪一种输入触发问题。",
            "阅读 traceback 最后几行，找到断言失败位置或异常抛出位置。",
            "检查测试构造的二进制文件头和数据长度是否符合预期。",
            "必要时在测试中打印临时文件字节、文件大小和解析出的头字段。",
            "修复代码后重新运行单个失败测试，再运行整个测试模块。",
            "增加回归测试，确保刚修复的问题以后不会再次出现。"
        ]),
        code("python -m unittest -v test_idx_reader.IDXReaderTests.test_truncated_pixel_data", "只运行一个失败测试"),
        paragraph("单测通过不代表整个项目没有问题。修改读取器后，先运行目标测试，再运行完整测试模块；如果项目还有其他测试，最后运行项目级测试命令。"),
        heading("关于异常链：保留原始原因"),
        paragraph("有时底层异常需要转换成更贴近业务的异常，但不能丢失原始原因。使用 raise ... from error 可以显式保留异常链，traceback 会显示原始异常和转换后的异常。"),
        code("try:\n    raw = Path(path).read_bytes()\nexcept OSError as error:\n    raise RuntimeError(\n        f'无法读取数据文件：{path}'\n    ) from error", "使用 from 保留异常原因"),
        note("不要为了包装而包装", "如果 FileNotFoundError 和 PermissionError 对调用者仍然有用，就直接让它们向上传播。只有当转换能提供清晰、稳定的领域语义时，才定义新的异常类型。"),
        practice("练习 92：补充错误标签 Magic Number 测试", "构造标签文件头 magic number 错误的文件，确认读取器抛出 IDXFormatError，而不是 struct.error。"),
        practice("练习 93：补充标签文件截断测试", "分别测试标签文件头不足 8 字节，以及标签数据区长度不足的情况。"),
        practice("练习 94：验证参数类型", "为 read_label() 增加与 read_image() 相同的索引类型检查，并测试字符串、浮点数和布尔值。"),
        practice("练习 95：测试生成器读取", "如果你已经实现 iter_images()，测试它产出的索引顺序、图片内容，以及数据文件在读取结束后能够正常删除。"),
        practice("练习 96：增加 CLI 退出码测试", "把 main() 的路径参数改为可传入，测试文件缺失时返回非零状态码，成功时返回 0。"),
        practice("练习 97：回归测试清单", "为每个曾经修复的 Bug 保留一个能稳定复现它的测试。尝试修改偏移量、文件头长度或边界判断，观察测试能否发现回归。"),
        thinking("为什么不能只测试正常输入？", "真实使用中的失败通常发生在边界：空文件、截断数据、错误格式、权限不足、越界索引和不匹配的数据集。只测试正常输入，无法证明程序能可靠地拒绝无效输入。"),
        checklist([
            "我能区分文件系统错误、格式错误、索引错误和数据集不一致",
            "我知道什么时候应该定义自定义异常",
            "我能让底层读取函数抛出异常，由应用入口负责呈现错误",
            "我能使用临时目录和临时文件构造可重复测试",
            "我能用 assertRaises 检查预期异常",
            "我能测试文件头损坏、数据截断和错误 magic number",
            "我能测试负数索引、越界索引和错误参数类型",
            "我能运行单个测试和完整测试模块",
            "我能通过回归测试防止已修复问题再次出现"
        ]),
        note("本章小结", "异常处理不是把错误藏起来，测试也不是只验证程序能否运行。可靠程序应明确区分失败原因，在合适的边界处理异常，并用可重复的测试保护正常行为和错误行为。下一章将进入面向对象编程，学习如何把状态、行为和职责组织成类。")
    ]
);

section.outcomes = [
    "为 IDX 文件格式错误和数据集不一致设计语义明确的自定义异常。",
    "将读取模块、命令行异常处理和自动化测试分离。",
    "使用 unittest、临时目录和 assertRaises 覆盖正常路径及多种损坏数据场景。",
    "通过单测、完整测试和回归测试定位并防止文件读取 Bug。"
];

export const py_09_17 = section;
export default py_09_17;
