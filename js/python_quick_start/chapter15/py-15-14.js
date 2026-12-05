import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_14 = lesson(
    "py-15-14",
    "项目配置：让程序适应不同环境",
    "把路径、批次大小和运行选项从业务代码中分离出来。",
    [
        paragraph("前面的订单流水线和 MNIST 分析都包含可变化的参数：输入目录、输出目录、批次大小、异常值阈值等。如果这些值散落在函数内部，换一台电脑或换一批数据就要修改源代码。工程项目应把配置与业务逻辑分开。"),
        paragraph("先区分三类信息：稳定的默认值、部署环境提供的配置、每次运行临时传入的参数。不要把密码、令牌等秘密写进仓库。"),
        code(`# config.py
from dataclasses import dataclass
from pathlib import Path
import os

@dataclass(frozen=True)
class OrderConfig:
    input_dir: Path
    output_dir: Path
    batch_size: int = 500

    def __post_init__(self) -> None:
        if self.batch_size <= 0:
            raise ValueError("batch_size 必须大于 0")

def load_config() -> OrderConfig:
    return OrderConfig(
        input_dir=Path(os.getenv("ORDER_INPUT", "data/orders")),
        output_dir=Path(os.getenv("ORDER_OUTPUT", "reports")),
        batch_size=int(os.getenv("ORDER_BATCH_SIZE", "500")),
    )`,
        "用 dataclass 集中表达配置"),
        paragraph("项目级默认配置可以放在 pyproject.toml 或专用 TOML 文件中。Python 3.11+ 可使用 tomllib 读取 TOML；环境变量适合覆盖部署环境差异，CLI 参数适合覆盖单次运行选项。应明确优先级，例如：命令行参数高于环境变量，高于配置文件，高于默认值。"),
        code(`# Python 3.11+
import tomllib
from pathlib import Path

with Path("settings.toml").open("rb") as file:
    settings = tomllib.load(file)

batch_size = settings["orders"].get("batch_size", 500)`,
        "读取 TOML 配置"),
        callout("配置边界", "配置读取与校验应在程序入口完成，再把已经验证的配置对象传给流水线。不要让每个业务函数自行读取环境变量，否则测试和复用都会变困难。"),
        concepts(["默认值与环境覆盖", "配置对象不可变", "路径使用 pathlib.Path", "启动时集中校验", "秘密信息不提交到 Git", "配置优先级必须明确"]),
        practice("练习 114：为订单流水线增加配置", "将输入目录、报告目录和批次大小移出业务代码。为缺失目录、非法批次大小和环境变量覆盖编写测试。")
    ]
);
py_15_14.outcomes = ["将业务参数集中建模并从环境变量或 TOML 加载配置", "在程序入口校验配置并通过依赖注入传入业务层"];
export default py_15_14;
