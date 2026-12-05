import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";


export const py_13_15 = lesson(
    "py-13-15",
    "综合验收：测试、故障注入与安全重跑",
    "不要只验证正常输入；用自动化测试检查模块边界、失败隔离和重复运行行为。",
    [
        paragraph("真实自动化项目的验收不能只看“运行后生成了文件”。还要检查错误输入、空目录、重复执行、输出中断和依赖替换。"),
        paragraph("先独立测试 OrderProcessor。它不依赖文件系统，因此可以直接构造记录，覆盖正常金额、取消订单、负金额和非法金额。"),
        code("import unittest\nfrom decimal import Decimal\n\nfrom automation.processor import OrderProcessor\n\n\nclass OrderProcessorTests(unittest.TestCase):\n    def setUp(self):\n        self.processor = OrderProcessor()\n\n    def test_only_paid_orders_are_summed(self):\n        rows = [\n            {\"order_id\": \"A1\", \"status\": \"paid\", \"amount\": \"12.50\"},\n            {\"order_id\": \"A2\", \"status\": \"cancelled\", \"amount\": \"8.00\"},\n        ]\n        result = self.processor.process(rows)\n        self.assertEqual(result[\"paid_count\"], 1)\n        self.assertEqual(result[\"paid_total\"], Decimal(\"12.50\"))\n\n    def test_invalid_amount_is_rejected(self):\n        rows = [\n            {\"order_id\": \"A1\", \"status\": \"paid\", \"amount\": \"oops\"}\n        ]\n        result = self.processor.process(rows)\n        self.assertEqual(len(result[\"rejected\"]), 1)\n\n\nif __name__ == \"__main__\":\n    unittest.main()", "处理器单元测试", "tests/test_processor.py"),
        paragraph("再测试流水线的依赖替换。Fake 对象可以记录调用，不需要真的读取文件或写报告，从而验证流水线是否按正确顺序协作。"),
        code("from pathlib import Path\n\n\nfrom pathlib import Path\\n\\n\\nclass FakeScanner:\n    def scan(self, directory):\n        return [\"one.csv\", \"two.csv\"]\n\n\nclass FakeLoader:\n    def load(self, path):\n        if path == \"two.csv\":\n            raise ValueError(\"模拟损坏文件\")\n        return [{\"order_id\": \"A1\", \"status\": \"paid\", \"amount\": \"10\"}]\n\n\nclass FakeProcessor:\n    def process(self, rows):\n        return {\"paid_count\": 1, \"paid_total\": 10, \"rejected\": []}\n\n\nclass FakeReporter:\n    def __init__(self):\n        self.written = []\n\n    def write(self, path, title, result):\n        self.written.append(path)\n\n\n# 将这些 Fake 对象注入 AutomationPipeline：\n# 验证 one.csv 生成报告，two.csv 失败后被记录，\n# 且任务继续结束并返回 succeeded=1、failed=1。", "使用 Fake 依赖测试流程", "tests/test_pipeline.py"),
        concepts([
            "单元测试：验证单个处理器的输入输出",
            "集成测试：验证扫描、读取、处理和报告的协作",
            "故障注入：模拟损坏文件、权限错误和中断",
            "回归测试：修复问题后再次运行全部测试",
            "验收测试：确认 CLI、日志、报告和退出码符合预期"
        ]),
        practice("挑战 1：错误文件不拖垮整批任务", "在输入目录放入一份表头缺失的 CSV，确认它被记为失败，其他合法文件仍然生成报告。"),
        practice("挑战 2：重复运行", "连续运行同一批输入两次，确认金额没有被累计两遍。解释为什么“覆盖式重新生成报告”和“追加式写入报告”会产生不同结果。"),
        practice("挑战 3：输出中断", "在报告写入阶段模拟异常，检查正式报告是否仍是上一次完整版本，临时文件是否被清理。"),
        practice("挑战 4：大量文件", "生成数千份小 CSV，观察内存使用；解释扫描器和读取器使用生成器的原因。"),
        practice("挑战 5：新增输入格式", "如果未来增加 JSON 输入，优先新增 JsonLoader 并遵守相同的 load() 约定，不要把 JSON 分支散落到 OrderProcessor 中。"),
        thinking("交付标准", "把项目交给同事时，是否提供了 README、示例配置、输入字段说明、运行命令、日志位置和失败处理说明？")
    ]
);


py_13_15.outcomes = [
    "使用 unittest 测试处理器的正常、边界和异常输入",
    "通过 Fake 依赖验证流水线协作与单个文件失败隔离",
    "验收重复运行、故障恢复、临时文件清理和 CLI 退出码"
];


export default py_13_15;