import {
    paragraph,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    lesson
} from "../../shared/content_blocks.js";


export const py_14_20 = lesson(
    "py-14-20",
    "综合项目：把订单自动化流水线升级为 NumPy 数据分析系统",
    "承接第十三章的 CSV 自动化项目，使用 NumPy 分批处理真实文件数据，并生成可复核的统计报告。",
    [
        paragraph("第十三章已经完成了订单 CSV 的扫描、读取、校验、异常隔离、日志和报告输出。本章不重新发明一套文件系统，而是在原有流水线的 Process 阶段引入 NumPy：把每一批有效订单转换成数组，执行向量化计算，再把分析结果交给报告器和 Matplotlib。"),
        paragraph("本项目使用订单金额和订单状态作为分析对象。每行 CSV 仍由 csv.DictReader 读取；NumPy 只负责数值计算。这样可以清楚区分文件格式处理与数值分析，不会把文本字段、文件句柄和数组计算混在一起。"),
        code(`order_id,customer,amount,status
A001,Alice,120.50,paid
A002,Bob,80.00,paid
A003,Carol,45.00,cancelled
A004,David,invalid,paid
A005,Eva,230.00,paid
A006,Frank,0,paid
A007,Grace,560.00,paid`, "orders.csv", "csv"),
        paragraph("项目结构可以沿用上一章的模块化方式，只新增 NumPy 分析器和图表输出模块："),
        code(`order_analysis/
├── main.py
├── automation/
│   ├── loader.py
│   ├── processor.py
│   ├── reporter.py
│   └── pipeline.py
├── data/
│   ├── input/
│   └── output/
└── tests/
    └── test_processor.py`, "项目结构", "text"),
        paragraph("第一步仍然是逐行读取。CSV 的金额字段是文本，不能直接假设它一定是合法数字。读取器负责字段检查和基本转换错误的定位，并把记录交给后续处理。"),
        code(`import csv
from pathlib import Path


class CsvOrderLoader:
    REQUIRED = {"order_id", "amount", "status"}

    def load(self, path):
        with Path(path).open(
            "r", encoding="utf-8-sig", newline=""
        ) as file:
            reader = csv.DictReader(file)
            fields = set(reader.fieldnames or [])
            missing = self.REQUIRED - fields

            if missing:
                raise ValueError(
                    f"CSV 缺少字段: {sorted(missing)}"
                )

            for line_number, row in enumerate(reader, start=2):
                yield line_number, row`, "automation/loader.py"),
        paragraph("第二步是批量转换。不要把整个大型 CSV 一次性读入内存；可以用生成器逐条读取，再用固定批量大小收集一小批记录。下面的分析器把合法的已支付订单金额转换成 float64 数组，同时单独记录无效行。"),
        code(`import numpy as np


class OrderArrayProcessor:
    def __init__(self, batch_size=1000):
        if batch_size <= 0:
            raise ValueError("batch_size 必须大于 0")

        self.batch_size = batch_size

    def analyze(self, records):
        batch = []
        invalid_rows = []
        batch_summaries = []

        def process_batch(items):
            amounts = np.asarray(items, dtype=np.float64)

            return {
                "count": int(amounts.size),
                "total": float(amounts.sum()),
                "mean": float(amounts.mean()),
                "minimum": float(amounts.min()),
                "maximum": float(amounts.max()),
                "std": float(amounts.std())
            }

        for line_number, row in records:
            try:
                status = (row.get("status") or "").strip().lower()

                if status != "paid":
                    continue

                order_id = (row.get("order_id") or "").strip()
                if not order_id:
                    raise ValueError("订单编号为空")

                amount = float(row.get("amount", ""))

                if not np.isfinite(amount):
                    raise ValueError("金额不是有限数值")

                if amount < 0:
                    raise ValueError("金额不能为负数")

                batch.append(amount)

                if len(batch) >= self.batch_size:
                    batch_summaries.append(process_batch(batch))
                    batch.clear()

            except (TypeError, ValueError) as exc:
                invalid_rows.append({
                    "line": line_number,
                    "reason": str(exc)
                })

        if batch:
            batch_summaries.append(process_batch(batch))

        return {
            "batches": batch_summaries,
            "invalid_rows": invalid_rows
        }`, "automation/processor.py"),
        callout("为什么分批计算？", "生成器控制输入读取的内存占用，NumPy 数组负责一批数据内的高效运算。批量大小需要结合数据规模和内存条件选择。这里保留每批的统计摘要，而不是把所有订单金额重新累积到一个超大数组中。"),
        paragraph("第三步是合并批次结果。注意：不能简单地对每批均值求平均，因为各批记录数可能不同。总均值必须使用总金额除以总记录数；整体方差也需要结合各批的数量、均值和方差计算。"),
        code(`def merge_batch_summaries(batches):
    count = sum(item["count"] for item in batches)

    if count == 0:
        return {
            "count": 0,
            "total": 0.0,
            "mean": None,
            "minimum": None,
            "maximum": None,
            "std": None
        }

    total = sum(item["total"] for item in batches)
    mean = total / count
    squared_sum = sum(
        item["count"] * (
            item["std"] ** 2 + item["mean"] ** 2
        )
        for item in batches
    )
    variance = max(0.0, squared_sum / count - mean ** 2)

    return {
        "count": count,
        "total": total,
        "mean": mean,
        "minimum": min(item["minimum"] for item in batches),
        "maximum": max(item["maximum"] for item in batches),
        "std": variance ** 0.5
    }`, "automation/statistics.py"),
        paragraph("第四步是异常值分析。异常值不等于错误数据：负数、NaN 等属于数据校验问题；金额特别高的订单可能是真实业务，也可能需要人工复核。这里使用四分位距 IQR 标记候选异常值，不直接删除它们。为了演示 IQR，需要保留当前分析范围内的金额数组；面对超大规模数据，应改用可维护的抽样或近似分位数算法。"),
        code(`amounts = np.asarray(
    [35, 42, 48, 50, 52, 55, 60, 63, 68, 560],
    dtype=np.float64
)

q1, q3 = np.percentile(amounts, [25, 75])
iqr = q3 - q1

lower = q1 - 1.5 * iqr
upper = q3 + 1.5 * iqr

candidate_mask = (
    (amounts < lower)
    | (amounts > upper)
)

candidates = amounts[candidate_mask]

print("IQR 区间:", lower, upper)
print("候选异常值:", candidates)`, "使用 IQR 识别候选异常值"),
        paragraph("第五步是把分析结果交给报告层。报告器不负责重新读取 CSV，也不负责计算统计量，只负责格式化并写出结果。报告中应区分有效订单数、拒绝记录数和候选异常值数量。"),
        code(`from pathlib import Path
import json
import os


class JsonReportWriter:
    def write(self, output_path, result):
        target = Path(output_path)
        target.parent.mkdir(parents=True, exist_ok=True)
        temporary = target.with_suffix(target.suffix + ".tmp")

        try:
            temporary.write_text(
                json.dumps(result, ensure_ascii=False, indent=2),
                encoding="utf-8"
            )
            os.replace(temporary, target)
        finally:
            if temporary.exists():
                temporary.unlink()`, "automation/reporter.py"),
        paragraph("第六步是把组件组合起来。流水线仍然沿用第十三章的职责边界：Loader 负责输入，Processor 负责数值分析，Reporter 负责输出。文件读取错误属于任务级错误；单条记录错误由处理器收集并继续执行。"),
        code(`from pathlib import Path


class OrderAnalysisPipeline:
    def __init__(self, loader, processor, reporter):
        self.loader = loader
        self.processor = processor
        self.reporter = reporter

    def run(self, input_path, output_path):
        records = self.loader.load(input_path)
        partial = self.processor.analyze(records)
        summary = merge_batch_summaries(partial["batches"])

        result = {
            "summary": summary,
            "invalid_rows": partial["invalid_rows"]
        }

        self.reporter.write(output_path, result)
        return result`, "automation/pipeline.py"),
        paragraph("在模块拆分后，先用单元测试确认批次合并的结果与一次性 NumPy 计算一致。这里使用 np.isclose 比较浮点结果，避免把正常的浮点舍入误差误判为失败。"),
        code(`import unittest
import numpy as np

from automation.statistics import merge_batch_summaries


class BatchStatisticsTests(unittest.TestCase):
    def test_merged_mean_and_std_match_full_array(self):
        values = np.asarray(
            [10, 20, 30, 40, 50, 60, 70],
            dtype=np.float64
        )

        first = values[:3]
        second = values[3:]

        batches = []
        for part in (first, second):
            batches.append({
                "count": int(part.size),
                "total": float(part.sum()),
                "mean": float(part.mean()),
                "minimum": float(part.min()),
                "maximum": float(part.max()),
                "std": float(part.std())
            })

        merged = merge_batch_summaries(batches)

        self.assertEqual(merged["count"], values.size)
        self.assertTrue(np.isclose(merged["mean"], values.mean()))
        self.assertTrue(np.isclose(merged["std"], values.std()))


if __name__ == "__main__":
    unittest.main()`, "tests/test_processor.py"),
        paragraph("最后用 Matplotlib 观察结果。图表代码放在独立的展示层，不要塞进数值处理器。对于分批读取的大文件，可以把每批摘要或抽样数据传给图表层；不要为了画一张图而无条件把所有原始记录重新加载到内存。"),
        code(`import matplotlib.pyplot as plt
import numpy as np


def plot_batch_means(batch_summaries, output_path):
    if not batch_summaries:
        raise ValueError("没有可绘制的批次数据")

    means = np.asarray(
        [item["mean"] for item in batch_summaries],
        dtype=np.float64
    )
    batch_numbers = np.arange(1, len(means) + 1)

    plt.figure(figsize=(8, 4))
    plt.plot(batch_numbers, means, marker="o")
    plt.xlabel("Batch")
    plt.ylabel("Mean order amount")
    plt.title("Average paid order amount by batch")
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig(output_path)
    plt.close()`, "绘制批次均值趋势"),
        concepts([
            "CSV 与生成器负责可靠、逐步地读取原始记录",
            "NumPy ndarray 负责批次内的数值计算和布尔筛选",
            "批次统计必须按样本数量正确合并，不能直接平均各批均值",
            "异常数据校验与业务异常值识别是两件不同的事",
            "Pipeline 负责组合依赖，Reporter 和 Plotter 不承担业务计算",
            "大文件分析要在内存占用、批次大小和统计精度之间做权衡"
        ]),
        callout("工程边界", "本例为了教学展示了批次统计、IQR 和报告输出的核心结构。生产项目还应加入结构化日志、配置文件、输入文件校验、任务 ID、报告版本管理，以及对空数据集和图表输出失败的处理。"),
        practice("项目练习 111：完成订单数值分析系统", "将第十三章的订单 CSV 自动化项目扩展为 NumPy 分析系统。至少处理两份 CSV；设置较小 batch_size 验证多批合并；对非法金额逐行记录；输出 JSON 汇总报告和批次均值图。"),
        practice("项目练习 112：验证统计合并正确性", "用同一组金额分别一次性转换为 NumPy 数组计算 mean、std，再拆成多个批次计算并合并。比较两种结果，解释浮点误差和总体标准差的计算方式。"),
        practice("项目练习 113：区分错误记录与异常值", "分别构造负金额、NaN、超大但合法的订单金额。说明哪些应进入 invalid_rows，哪些应保留并标记为候选异常值。"),
        thinking("架构思考", "如果明天输入格式从 CSV 增加为 JSON，应该修改 NumPy 处理器，还是新增一个遵守相同 records 接口的 Loader？如果数据量大到不能保存所有金额，IQR 分析又应该如何调整？")
    ]
);


py_14_20.outcomes = [
    "复用 CSV 生成器按批次读取订单数据并转换为 NumPy 数组",
    "使用向量化计算完成批次统计、布尔筛选和候选异常值识别",
    "正确合并不同大小批次的统计结果，并用测试与一次性计算交叉验证",
    "将 Loader、NumPy Processor、Pipeline、Reporter 和 Matplotlib 展示层分离",
    "理解大规模数据分析中的内存、统计精度和异常值处理边界"
];


export default py_14_20;