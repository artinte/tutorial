import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_19 = lesson(
    "py-15-19",
    "可维护性：把两个综合项目整理成可交付工程",
    "把配置、依赖、类型、测试、日志和文档组合成完整工作流。",
    [
        paragraph("前面几节分别讨论了工程工具，但它们最终必须服务于清晰的项目边界。现在回看订单自动化和 MNIST 数据处理：它们不应该只是堆在一个文件里的演示代码，而应该有明确的入口、领域逻辑、基础设施和测试。"),
        code(`order-analytics/
├── pyproject.toml
├── README.md
├── .gitignore
├── src/order_analytics/
│   ├── __init__.py
│   ├── config.py
│   ├── models.py
│   ├── loader.py
│   ├── processor.py
│   ├── reporter.py
│   ├── pipeline.py
│   └── cli.py
└── tests/
    ├── unit/
    └── integration/`,
        "订单项目的模块边界示例"),
        paragraph("MNIST 项目可以采用相似结构，但领域模块不同：idx.py 负责二进制文件读取，dataset.py 负责数据集接口，transforms.py 负责归一化和筛选，batching.py 负责批次生成，statistics.py 负责统计，cli.py 负责参数解析。不要为了形式而拆分；一个模块应围绕清晰职责组织。"),
        code(`# cli.py：入口负责组装依赖
def main() -> int:
    config = load_config()
    logger = configure_logging(config)
    pipeline = build_pipeline(config, logger)
    pipeline.run()
    return 0

if __name__ == "__main__":
    raise SystemExit(main())`,
        "入口负责组装，而不是承载全部业务"),
        paragraph("可维护性还来自一致的错误边界和可观察性：对用户可恢复的数据错误记录文件名、行号和原因；对系统错误保留异常堆栈并让任务以非零状态退出。日志用于诊断，报告用于业务结果，二者不要混为一谈。"),
        code(`import logging

logger = logging.getLogger(__name__)

try:
    process_one_file(path)
except ValueError as exc:
    logger.warning(
        "跳过无效文件 %s：%s",
        path,
        exc,
    )
except OSError:
    logger.exception("读取文件失败：%s", path)
    raise`,
        "区分可隔离的数据错误与系统错误"),
        checklist([
            "配置集中管理并在启动时校验",
            "运行依赖和开发依赖有明确声明",
            "核心函数有准确类型标注",
            "业务规则有单元测试，文件协作有集成测试",
            "日志包含必要上下文，不泄露秘密",
            "大数据量任务有内存与耗时测量",
            "README 写明安装、配置、运行和测试步骤",
            "CI 能在干净环境中安装并运行测试"
        ]),
        callout("工程质量不是目录数量", "模块拆分应降低耦合、提升可测试性。过度抽象、重复配置和为了覆盖率而写的脆弱测试，同样会增加维护成本。"),
        practice("练习 119：工程化改造", "选择订单项目或 MNIST 项目，按本节结构整理模块，补充 README、pyproject.toml、配置校验、类型标注和分层测试。最后在全新虚拟环境中按 README 从头安装并运行。"),
        thinking("项目交付检查", "如果把仓库交给一位没有参与开发的同学，他能否只依靠 README，在干净环境中复现结果？哪些步骤仍然依赖你电脑上的隐含状态？")
    ]
);
py_15_19.outcomes = ["将真实项目拆分为入口层、业务层和基础设施层", "建立一致的日志、异常处理、文档和测试约定", "在全新虚拟环境中按 README 安装开发依赖、运行测试并复现项目输出"];
export default py_15_19;
