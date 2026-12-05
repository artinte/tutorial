import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_17 = lesson(
    "py-15-17",
    "测试组织：从测试函数到可靠的测试套件",
    "把单元测试、集成测试、夹具和覆盖率组织成可持续运行的质量保障。",
    [
        paragraph("第 9 章已经学习 unittest，第 13 章为订单流水线编写了 Fake 依赖测试。本节关注项目规模扩大之后，测试应该放在哪里、如何命名、如何共享临时资源，以及如何让 CI 稳定执行。"),
        code(`order-analytics/
├── pyproject.toml
├── src/
│   └── order_analytics/
│       ├── __init__.py
│       ├── config.py
│       ├── loader.py
│       ├── processor.py
│       └── reporter.py
└── tests/
    ├── conftest.py
    ├── unit/
    │   ├── test_processor.py
    │   └── test_config.py
    └── integration/
        └── test_pipeline.py`,
        "一种清晰的 src 布局"),
        code(`# tests/conftest.py
import pytest
from pathlib import Path

@pytest.fixture
def input_dir(tmp_path: Path) -> Path:
    folder = tmp_path / "orders"
    folder.mkdir()
    (folder / "orders.csv").write_text(
        "order_id,amount,status\\nA001,12.50,paid\\n",
        encoding="utf-8",
    )
    return folder`,
        "用 fixture 管理临时测试数据"),
        code(`# tests/unit/test_processor.py
import pytest
from order_analytics.processor import calculate_total

@pytest.mark.parametrize(
    ("amounts", "expected"),
    [([], 0), ([2.5], 2.5), ([1.0, 3.0], 4.0)],
)
def test_calculate_total(amounts, expected):
    assert calculate_total(amounts) == expected

def test_rejects_negative_amount():
    with pytest.raises(ValueError):
        calculate_total([-1.0])`,
        "参数化测试与异常路径"),
        paragraph("单元测试验证一个小组件；集成测试验证多个真实组件协作；端到端测试验证用户可见的完整流程。测试应优先覆盖业务规则、边界条件和历史缺陷，而不是为了数字好看盲目追求 100% 覆盖率。"),
        code(`# 常见运行方式
python -m pytest
python -m pytest tests/unit
python -m pytest tests/integration
python -m pytest --cov=order_analytics --cov-report=term-missing`,
        "分层运行测试与覆盖率"),
        callout("测试隔离原则", "测试不要依赖真实生产数据、固定机器路径或外部网络。使用 tmp_path、fixture、Fake 和 Mock 构造可控环境；真正需要验证文件读写时，保留少量使用临时目录的集成测试。"),
        concepts(["测试目录与源码目录分离", "fixture 复用测试准备逻辑", "参数化覆盖边界输入", "单元测试与集成测试分层", "覆盖率用于发现盲区而非代替判断", "CI 执行同一套测试命令"]),
        practice("练习 117：整理订单和 MNIST 测试", "把纯计算逻辑放入单元测试，把 CSV/IDX 文件读写放入临时目录集成测试。为损坏文件、空数据、批次边界和报告写入失败增加用例。")
    ]
);
py_15_17.outcomes = ["组织 src 与 tests 目录并理解模块边界", "使用 pytest fixture、参数化测试和临时目录", "区分单元测试、集成测试与覆盖率的作用"];
export default py_15_17;
