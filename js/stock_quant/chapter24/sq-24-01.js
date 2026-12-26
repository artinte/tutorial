/* STOCK QUANT · CHAPTER 24 · SECTION 24.01 */
export const sq_24_01 = {
    "id": "planned-24-1",
    "title": "Python 研究环境",
    "status": "published",
    "topics": [
        {
            "number": "24.1.1",
            "title": "Python、虚拟环境与包管理"
        },
        {
            "number": "24.1.2",
            "title": "Jupyter 与脚本工程"
        },
        {
            "number": "24.1.3",
            "title": "项目结构、配置与日志"
        },
        {
            "number": "24.1.4",
            "title": "可复现环境与依赖管理"
        }
    ],
    "outcomes": [
        "能够准确解释Python 研究环境涉及的核心概念，并说明其适用边界。",
        "能够围绕Python、虚拟环境与包管理、Jupyter 与脚本工程、项目结构、配置与日志开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、Python在量化研究中的角色"
        },
        {
            "type": "paragraph",
            "text": "Python常用于金融数据获取、清洗、指标计算、统计分析、可视化、回测和研究自动化。语言本身不是量化策略，关键在于数据口径、时间规则和计算逻辑是否正确。学习时应先掌握基本语法、数据结构和函数，再逐步进入数组计算、表格处理和工程组织。"
        },
        {
            "type": "heading",
            "text": "二、解释器、虚拟环境与包管理"
        },
        {
            "type": "paragraph",
            "text": "Python解释器负责执行代码；虚拟环境为不同项目隔离解释器路径和依赖包，避免一个项目升级库后破坏另一个项目。依赖管理应记录包名称和版本，正式研究环境最好保存锁定文件，并记录Python版本和操作系统信息。"
        },
        {
            "type": "heading",
            "text": "三、Jupyter与脚本工程"
        },
        {
            "type": "paragraph",
            "text": "Notebook适合探索性分析、公式推导和图表展示，但单元格执行顺序可能与文件顺序不同，容易出现隐藏状态。稳定流程应将重复逻辑整理为函数和模块，Notebook负责调用和展示。正式任务应能从干净环境按固定步骤重新运行。"
        },
        {
            "type": "heading",
            "text": "四、项目结构、配置与日志"
        },
        {
            "type": "paragraph",
            "text": "项目应区分原始数据、处理后数据、研究代码、配置、测试和输出结果。路径、数据源、日期范围和参数不应散落在代码中，应通过配置集中管理。日志应记录运行时间、输入范围、参数、异常和输出位置，但不能写入账户密码或API密钥。"
        },
        {
            "type": "heading",
            "text": "五、可复现环境"
        },
        {
            "type": "paragraph",
            "text": "可复现研究需要同时固定代码版本、数据快照、参数配置、依赖环境和随机种子。仅保存Notebook文件并不能保证结果可复现，因为数据源可能更新、包版本可能变化、单元格状态可能不同。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "为一个股票研究项目设计目录结构，区分原始数据、清洗数据、研究脚本、配置、测试和结果，并写出环境与版本记录清单。"
        },
        {
            "type": "heading",
            "text": "六、创建可复现的Python项目环境"
        },
        {
            "type": "paragraph",
            "text": "环境配置应当从项目目录开始，并记录Python版本、依赖版本和操作系统信息。Windows PowerShell与macOS/Linux的激活命令不同，团队应在README中提供对应命令。"
        },
        {
            "type": "code",
            "language": "bash",
            "title": "创建虚拟环境与安装基础依赖",
            "content": "python -m venv .venv\n\n# Windows PowerShell\n.venv\\\\Scripts\\\\Activate.ps1\n\n# macOS / Linux\nsource .venv/bin/activate\n\npython -m pip install --upgrade pip\npython -m pip install numpy pandas matplotlib jupyter\npython -m pip freeze > requirements.txt"
        },
        {
            "type": "paragraph",
            "text": "requirements.txt记录当前环境的包版本，但对于长期研究项目，最好使用锁定工具生成可复现的依赖锁文件，并在干净环境中验证安装。升级依赖应通过测试后再进入主分支，不要在研究过程中无记录地更新整个环境。"
        },
        {
            "type": "heading",
            "text": "七、Notebook与脚本的分工"
        },
        {
            "type": "list",
            "items": [
                "Notebook：探索数据、展示图表、记录假设和解释结果。",
                "Python模块：封装可复用的清洗、因子、指标和回测逻辑。",
                "命令行任务：执行可重复的数据更新、计算和报告生成。",
                "测试：验证边界条件、输入输出契约和历史结果。"
            ]
        },
        {
            "type": "paragraph",
            "text": "Notebook的执行状态可能隐藏在单元格运行顺序中。提交研究成果前，应重启内核并从头运行，或将核心逻辑迁移到模块后由Notebook调用。任何研究结果都应能够在干净环境中按说明复现。"
        },
        {
            "type": "practice",
            "title": "本节实践：建立一个可复现项目",
            "content": "创建虚拟环境和项目目录，安装NumPy、pandas和Matplotlib，记录Python与依赖版本。将一段Notebook中的重复计算逻辑整理成Python模块，并在干净环境中重新运行验证。"
        }
    ]
};
export default sq_24_01;
