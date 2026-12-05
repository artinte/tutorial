import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, image, lesson
} from "../../shared/content_blocks.js";


export const py_13_07 = lesson(
    "py-13-07",
    "任务流水线：用对象组织可替换的处理步骤",
    "把第 11 章的数据管道、第 10 章的对象组合，以及本章的异常处理连接起来。",
    [
        paragraph("前面先用函数理解了 Scan → Load → Validate → Process → Export。真实项目继续增长时，可以把稳定职责封装成对象，但不需要把每一行代码都改成类。"),
        paragraph("本节以订单 CSV 为例：扫描器只负责发现文件，读取器只负责读取记录，处理器只负责校验和计算，报告器只负责输出。流水线通过组合这些对象来完成任务。"),
        code("class OrderPipeline:\n    def __init__(self, scanner, loader, processor, reporter):\n        self.scanner = scanner\n        self.loader = loader\n        self.processor = processor\n        self.reporter = reporter\n\n    def run(self, input_dir):\n        for path in self.scanner.scan(input_dir):\n            try:\n                rows = self.loader.load(path)\n                result = self.processor.process(rows)\n                self.reporter.write(path.stem, result)\n            except (OSError, ValueError) as exc:\n                print(f\"跳过 {path.name}: {exc}\")", "定义统一的处理步骤"),
        code("class CsvLoader:\n    def load(self, path):\n        # 只负责读取，不在这里计算业务指标\n        ...\n\n\nclass OrderProcessor:\n    def process(self, rows):\n        # 只负责校验、转换和计算\n        ...\n\n\nclass MarkdownReporter:\n    def write(self, name, result):\n        # 只负责把结果写到目标位置\n        ...", "每个对象只承担一个明确职责"),
        paragraph("这里的关键是组合（composition）：OrderPipeline 不关心 CSV 如何读取、指标如何计算、报告如何保存，只依赖这些对象提供的能力。测试时也可以注入 FakeLoader 或 FakeReporter。"),
        callout("错误边界", "单个文件的格式错误通常可以记录后继续处理下一个文件；配置文件缺失、输出目录不可写等系统级错误则应让任务失败并返回非零退出状态。"),
        practice("项目练习 90：设计订单数据 Pipeline", "用 FileScanner、CsvLoader、OrderProcessor 和 MarkdownReporter 四个对象重构函数版流水线。让每个类都能独立测试，并通过构造函数注入到 OrderPipeline。")
    ]
);


py_13_07.outcomes = [
    "使用对象组合组织扫描、读取、处理和报告等流水线阶段",
    "区分单个输入文件错误与整个任务的系统级错误",
    "通过依赖注入替换流水线组件并支持独立测试"
];


export default py_13_07;