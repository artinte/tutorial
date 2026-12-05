import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_16 = lesson(
    "py-15-16",
    "类型标注进阶：用接口连接项目模块",
    "从给单个函数标注类型，走向描述模块之间的协作契约。",
    [
        paragraph("第 2 节介绍了基础 Type Hints，第 10 章用类组织 MNIST 读取器，第 13 章用对象组合订单流水线。本节把这些知识连起来：类型标注不仅说明一个变量是什么，也能表达一个组件需要另一个组件提供什么能力。"),
        code(`from dataclasses import dataclass
from pathlib import Path
from typing import Protocol, Iterable

@dataclass(frozen=True)
class Order:
    order_id: str
    amount: float
    paid: bool

class OrderSource(Protocol):
    def load(self, directory: Path) -> Iterable[Order]:
        ...

class ReportSink(Protocol):
    def write(self, summary: dict[str, float]) -> Path:
        ...

def run_pipeline(
    source: OrderSource,
    sink: ReportSink,
    directory: Path,
) -> Path:
    orders = source.load(directory)
    paid_amounts = [o.amount for o in orders if o.paid]
    summary = {
        "count": float(len(paid_amounts)),
        "total": sum(paid_amounts),
    }
    return sink.write(summary)`,
        "用 Protocol 表达依赖接口"),
        paragraph("Protocol 采用结构化子类型：对象不必显式继承某个基类，只要实现所需方法，就可以满足接口。这很适合订单流水线中的文件扫描器、数据加载器和报告写入器，也便于测试时注入 Fake 实现。"),
        code(`from typing import Literal, TypedDict

PaymentStatus = Literal["pending", "paid", "refunded"]

class OrderRow(TypedDict):
    order_id: str
    amount: str
    status: PaymentStatus

def is_paid(row: OrderRow) -> bool:
    return row["status"] == "paid"`,
        "用 TypedDict 和 Literal 描述外部数据"),
        paragraph("外部 CSV、JSON 和网络响应在运行时仍然是不可信数据。类型标注不会自动验证输入；应先解析和校验，再转换为内部数据模型。金额计算仍应沿用第 5 章学过的 Decimal，示例中的 float 只用于展示接口形状。"),
        callout("类型检查不是运行时校验", "mypy 或 Pyright 可以发现一部分静态类型问题，但不能替代 CSV 字段校验、数值范围检查和异常处理。"),
        concepts(["Protocol：结构化接口", "TypedDict：描述字典结构", "Literal：限制取值集合", "Iterable 与 Iterator：表达惰性数据流", "边界解析后再进入领域模型", "静态检查与运行时校验互补"]),
        practice("练习 116：为流水线定义接口", "给订单项目的 Loader、Processor 和 Reporter 定义 Protocol。让真实实现和 Fake 测试实现都满足接口，并为 MNISTDataset 的迭代接口添加准确类型标注。")
    ]
);
py_15_16.outcomes = ["使用 Protocol 描述组件之间的依赖契约", "使用 TypedDict、Literal 和泛型容器表达数据结构", "区分静态类型检查与运行时输入校验"];
export default py_15_16;
