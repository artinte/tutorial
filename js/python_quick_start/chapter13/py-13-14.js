import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, image, lesson
} from "../../shared/content_blocks.js";


export const py_13_14 = lesson(
    "py-13-14",
    "综合项目：构建订单 CSV 自动化处理工具",
    "把文件扫描、异常处理、面向对象、数据管道、配置、日志和命令行整合为一个贴近工作的项目。",
    [
        paragraph("项目场景：每天收到一个目录中的多份订单 CSV，需要检查字段、清洗金额和状态、汇总有效订单、生成 Markdown 报告，并把每个文件的成功或失败写入日志。输入文件可能损坏，程序也可能中途退出，因此必须允许安全重跑。"),
        paragraph("输入文件统一使用以下字段。金额使用 Decimal 而不是 float，避免货币计算中的二进制浮点误差。"),
        code("order_id,customer,amount,status\nA001,Alice,120.50,paid\nA002,Bob,80.00,paid\nA003,Carol,45.00,cancelled\nA004,David,invalid,paid", "orders_2026-12-05.csv", "csv"),
        paragraph("建议项目结构："),
        code("order_automation/\n├── main.py\n├── config.json\n├── automation/\n│   ├── __init__.py\n│   ├── scanner.py\n│   ├── loader.py\n│   ├── processor.py\n│   ├── reporter.py\n│   └── pipeline.py\n├── data/\n│   ├── input/\n│   └── output/\n├── logs/\n└── tests/\n    ├── test_processor.py\n    └── test_pipeline.py", "项目目录", "text"),
        paragraph("先明确对象边界。FileScanner 惰性发现文件；CsvLoader 负责读取并检查表头；OrderProcessor 负责数据校验和汇总；ReportWriter 原子写入报告；AutomationPipeline 负责组织执行和记录状态。"),
        code("import csv\nfrom pathlib import Path\n\n\nclass FileScanner:\n    def scan(self, directory):\n        root = Path(directory)\n        if not root.is_dir():\n            raise FileNotFoundError(f\"输入目录不存在: {root}\")\n\n        yield from sorted(root.glob(\"*.csv\"))\n\n\nclass CsvLoader:\n    REQUIRED = {\"order_id\", \"customer\", \"amount\", \"status\"}\n\n    def load(self, path):\n        with Path(path).open(\n            \"r\", encoding=\"utf-8-sig\", newline=\"\"\n        ) as file:\n            reader = csv.DictReader(file)\n            fields = set(reader.fieldnames or [])\n            missing = self.REQUIRED - fields\n            if missing:\n                raise ValueError(f\"缺少字段: {sorted(missing)}\")\n\n            yield from reader", "扫描器与读取器", "scanner.py / loader.py"),
        paragraph("读取器使用 yield 逐行交付记录，避免一次性把所有行装入内存。文件句柄由 with 管理；消费生成器时必须在 load() 的执行范围内完成读取。"),
        code("from decimal import Decimal, InvalidOperation\n\n\nclass OrderProcessor:\n    def process(self, rows):\n        total = Decimal(\"0\")\n        paid_count = 0\n        rejected = []\n\n        for line_number, row in enumerate(rows, start=2):\n            try:\n                order_id = (row.get(\"order_id\") or \"\").strip()\n                status = (row.get(\"status\") or \"\").strip().lower()\n                amount = Decimal((row.get(\"amount\") or \"\").strip())\n\n                if not order_id:\n                    raise ValueError(\"订单编号为空\")\n                if amount < 0:\n                    raise ValueError(\"金额不能为负数\")\n\n                if status == \"paid\":\n                    total += amount\n                    paid_count += 1\n\n            except (InvalidOperation, AttributeError, ValueError) as exc:\n                rejected.append({\n                    \"line\": line_number,\n                    \"reason\": str(exc)\n                })\n\n        return {\n            \"paid_count\": paid_count,\n            \"paid_total\": total,\n            \"rejected\": rejected\n        }", "处理器：校验并汇总有效订单", "processor.py"),
        paragraph("处理器不读文件、不写报告、不配置日志。它接收可迭代记录并返回结果，因此可以直接用列表或测试数据验证。"),
        code("from pathlib import Path\nimport os\n\n\nclass ReportWriter:\n    def write(self, output_path, title, result):\n        target = Path(output_path)\n        target.parent.mkdir(parents=True, exist_ok=True)\n        temporary = target.with_suffix(target.suffix + \".tmp\")\n\n        content = (\n            f\"# {title}\\\\n\\\\n\"\n            f\"- 已支付订单：{result['paid_count']}\\\\n\"\n            f\"- 已支付金额：{result['paid_total']}\\\\n\"\n            f\"- 拒绝记录：{len(result['rejected'])}\\\\n\"\n        )\n\n        try:\n            temporary.write_text(content, encoding=\"utf-8\")\n            os.replace(temporary, target)\n        finally:\n            if temporary.exists():\n                temporary.unlink()", "报告器：先写临时文件，再原子替换", "reporter.py"),
        paragraph("临时文件与 os.replace() 可以避免程序中断时留下半份正式报告。这里的原子替换针对同一文件系统；它不等于完整的事务系统，也不能替代输入校验和任务状态管理。"),
        code("import logging\nfrom pathlib import Path\n\n\nclass AutomationPipeline:\n    def __init__(self, scanner, loader, processor, reporter, output_dir):\n        self.scanner = scanner\n        self.loader = loader\n        self.processor = processor\n        self.reporter = reporter\n        self.output_dir = Path(output_dir)\n\n    def run(self, input_dir):\n        summary = {\"succeeded\": 0, \"failed\": 0}\n\n        for path in self.scanner.scan(input_dir):\n            try:\n                rows = self.loader.load(path)\n                result = self.processor.process(rows)\n                target = self.output_dir / f\"{path.stem}.md\"\n                self.reporter.write(target, path.name, result)\n                summary[\"succeeded\"] += 1\n                logging.info(\"完成文件: %s\", path)\n            except (OSError, ValueError) as exc:\n                summary[\"failed\"] += 1\n                logging.exception(\"处理失败: %s: %s\", path, exc)\n\n        return summary", "流水线：依赖注入、逐文件隔离和日志", "pipeline.py"),
        paragraph("注意：此版本以输入文件名生成对应报告，重复运行会覆盖同名报告，因此适用于“报告由当前输入重新计算”的场景。若输出必须保留历史版本，应把日期或批次号加入输出键；若要避免重复处理，还需要持久化处理清单，并在确认报告成功写入后再更新状态。"),
        code("{\n    \"input_dir\": \"data/input\",\n    \"output_dir\": \"data/output\",\n    \"log_file\": \"logs/automation.log\"\n}", "配置与命令行入口", "config.json"),
        code("import argparse\nimport json\nimport logging\nfrom pathlib import Path\n\nfrom automation.scanner import FileScanner\nfrom automation.loader import CsvLoader\nfrom automation.processor import OrderProcessor\nfrom automation.reporter import ReportWriter\nfrom automation.pipeline import AutomationPipeline\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"订单 CSV 自动化报告\")\n    parser.add_argument(\"--config\", default=\"config.json\")\n    args = parser.parse_args()\n\n    config = json.loads(Path(args.config).read_text(encoding=\"utf-8\"))\n    Path(config[\"log_file\"]).parent.mkdir(parents=True, exist_ok=True)\n    logging.basicConfig(\n        filename=config[\"log_file\"],\n        level=logging.INFO,\n        encoding=\"utf-8\",\n        format=\"%(asctime)s %(levelname)s %(message)s\"\n    )\n\n    pipeline = AutomationPipeline(\n        FileScanner(), CsvLoader(), OrderProcessor(), ReportWriter(),\n        config[\"output_dir\"]\n    )\n    result = pipeline.run(config[\"input_dir\"])\n    print(result)\n    return 1 if result[\"failed\"] else 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())", "main.py", "main.py"),
        paragraph("执行方式：python main.py --config config.json。程序返回非零退出码表示至少有一个输入文件失败，便于后续由任务计划程序或 CI 判断任务结果。"),
        concepts([
            "文件系统是输入源，扫描器负责发现待处理任务",
            "生成器负责逐条读取，处理器负责纯业务计算",
            "对象组合和依赖注入让模块可替换、可测试",
            "异常按文件隔离，系统级错误向上传播",
            "报告先写临时文件再替换，降低半成品风险",
            "日志记录过程，退出码反馈整体任务结果"
        ]),
        practice("项目练习 95：完成订单自动化工具", "按目录结构拆分模块，至少处理两份 CSV：一份正常、一份包含错误记录。要求生成报告、写入日志、对损坏表头的文件单独报错，并确保再次运行不会产生重复金额。")
    ]
);


py_13_14.outcomes = [
    "使用 FileScanner、CsvLoader、OrderProcessor、ReportWriter 和 AutomationPipeline 划分工程职责",
    "组合生成器、Decimal、异常隔离、日志、配置与 argparse 完成订单数据自动化",
    "解释临时文件替换、重复运行和任务状态管理各自解决的问题"
];


export default py_13_14;