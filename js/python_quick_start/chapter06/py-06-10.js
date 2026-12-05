/* 第六章综合实践：将收支记录器重构为职责清晰的多文件 Package。 */

import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-06-10",
    "综合项目：把收支记录器重构为多文件 Python Package",
    "把前面完成的 JSON 收支记录器拆分为数据模型、持久化、业务服务、文本处理和命令行入口，并使用虚拟环境运行和测试。",
    [
        paragraph("第三章完成了命令行收支记录器，第四章加入 JSON 持久化，第五章又增加日期、备注搜索、分类标准化和 TSV 导入导出。到目前为止，这些功能已经比较完整，但如果仍然全部放在 expense_tracker.py 中，文件会越来越长，修改一个功能也容易影响其他功能。本节不再制作新的示例，而是重构这个已经成长起来的项目。"),
        callout("本节最终成果", "完成后，收支记录器将成为一个可通过 python -m expense_tracker 启动、具有清晰 Package 结构、能够继续扩展和独立测试的多文件项目。项目只使用 Python 标准库，不需要为了拆分模块而额外安装第三方依赖。"),
        heading("先确定每个模块应该负责什么"),
        paragraph("拆分文件不是把原来的代码随意剪成几段。首先要确定每个模块的职责，并明确模块之间的依赖方向。数据模型负责定义一笔记录是否合法；存储模块只负责 JSON 文件读写；文本模块负责日期展示、备注搜索和 TSV 交换；业务服务把这些能力组合成应用操作；命令行入口只负责与用户交互。"),
        code(`expense_tracker_project/
│
├── .venv/                         # 虚拟环境（本地创建，不提交）
├── data/
│   └── records.json               # 运行后自动创建
├── tests/
│   ├── __init__.py
│   └── test_expense_tracker.py
├── expense_tracker/
│   ├── __init__.py
│   ├── __main__.py                # python -m 的入口
│   ├── cli.py                     # 命令行交互
│   ├── models.py                  # 记录结构与数据校验
│   ├── services/
│   │   ├── __init__.py
│   │   └── transactions.py        # 收支业务逻辑
│   ├── storage/
│   │   ├── __init__.py
│   │   └── json_store.py          # JSON 持久化
│   └── text/
│       ├── __init__.py
│       └── processing.py          # 日期、搜索、TSV
├── requirements.txt
└── README.md`, "最终项目目录结构"),
        paragraph("这里有三个 Package：expense_tracker 是主 Package，services、storage 和 text 是它下面的子 Package。models.py 和 cli.py 是主 Package 中的普通模块。tests 也是一个独立目录，用于保存自动化测试。data/records.json 是运行时数据，不属于 Python 源代码 Package。"),
        heading("模块依赖应该有清晰方向"),
        paragraph("模块化项目需要避免循环导入。例如 models.py 不应该导入 cli.py，存储模块也不应该反过来调用业务服务。我们采用由外向内的调用关系：cli 调用 services；services 调用 models、storage 和 text；storage 与 text 不依赖 cli。这样每层都能专注自己的职责。"),
        code(`命令行 cli.py
      │
      ▼
业务服务 services/transactions.py
      │
      ├──────────► 数据模型 models.py
      │
      ├──────────► JSON 存储 storage/json_store.py
      │
      └──────────► 文本处理 text/processing.py

storage、models、text 不反向导入 cli 或 services`, "模块依赖方向"),
        note("一个重要原则", "模块之间可以相互调用，但应尽量形成单向依赖。不要为了调用一个函数，就让底层模块导入整个命令行程序。出现循环导入时，通常说明职责边界需要重新检查。"),
        heading("第一步：建立项目目录与 Package"),
        paragraph("先在一个新目录中创建项目结构。每个需要作为常规 Package 使用的目录都放置 __init__.py。这个文件可以暂时为空，它的存在能够明确表示该目录是一个 Package。现代 Python 也支持 namespace package，但本项目采用带 __init__.py 的传统结构，更容易理解和管理。"),
        code(`# 在项目根目录执行
mkdir expense_tracker_project
cd expense_tracker_project

mkdir expense_tracker
mkdir expense_tracker/services
mkdir expense_tracker/storage
mkdir expense_tracker/text
mkdir tests
mkdir data

# 创建空的 Package 标记文件
# Windows PowerShell 可以使用：
New-Item expense_tracker/__init__.py -ItemType File
New-Item expense_tracker/services/__init__.py -ItemType File
New-Item expense_tracker/storage/__init__.py -ItemType File
New-Item expense_tracker/text/__init__.py -ItemType File
New-Item tests/__init__.py -ItemType File`, "创建项目目录（Windows PowerShell）", "powershell"),
        paragraph("如果使用 macOS 或 Linux，可以用 mkdir -p 创建目录，再用 touch 创建这些空文件。目录结构建立以后，后续代码都从项目根目录开始编写和运行。不要进入 expense_tracker 子目录后再运行 python -m expense_tracker，否则 Python 可能无法按预期找到顶层 Package。"),
        heading("第二步：models.py 负责数据模型与校验"),
        paragraph("模型模块定义一笔记录的基本规则。它不读取文件、不显示菜单，也不负责保存数据。所有入口（命令行输入、JSON 文件、TSV 文件）都应该复用这里的校验函数，避免不同入口出现不同的数据标准。"),
        code(`# expense_tracker/models.py
from datetime import date, datetime
import math


def normalize_category(value):
    if not isinstance(value, str):
        raise ValueError("分类必须是字符串")

    category = " ".join(value.split())
    if not category:
        raise ValueError("分类不能为空")

    return category


def normalize_date(value):
    if not isinstance(value, str):
        raise ValueError("日期必须是字符串")

    try:
        parsed = datetime.strptime(value.strip(), "%Y-%m-%d")
    except ValueError as error:
        raise ValueError("日期必须是有效的 YYYY-MM-DD") from error

    return parsed.date().isoformat()


def create_transaction(
    kind,
    amount,
    category,
    note="",
    transaction_date=None
):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    if not isinstance(note, str):
        raise ValueError("备注必须是字符串")

    if transaction_date is None:
        transaction_date = date.today().isoformat()
    else:
        transaction_date = normalize_date(transaction_date)

    return {
        "type": kind,
        "amount": float(amount),
        "category": normalize_category(category),
        "note": note.strip(),
        "date": transaction_date
    }


def upgrade_record(item):
    """兼容第四章保存的、尚未包含 date 字段的旧记录。"""
    if not isinstance(item, dict):
        raise ValueError("每笔记录都必须是字典")

    try:
        transaction = create_transaction(
            item["type"],
            item["amount"],
            item["category"],
            item.get("note", ""),
            item.get("date") or None
        )
    except KeyError as error:
        raise ValueError(f"记录缺少字段：{error.args[0]}") from error

    # 旧记录没有日期时不伪造日期
    if not item.get("date"):
        transaction["date"] = ""

    return transaction


def upgrade_records(records):
    if not isinstance(records, list):
        raise ValueError("records 必须是列表")

    return [upgrade_record(item) for item in records]`, "expense_tracker/models.py"),
        paragraph("normalize_category()、normalize_date() 和 create_transaction() 是项目的数据规则。upgrade_record() 则负责兼容第四章的历史 JSON 数据：旧记录没有 date 字段时保留空日期，不会把旧记录错误地改成今天。upgrade_records() 在读取整份记录列表时逐条执行升级和校验。"),
        heading("第三步：storage/json_store.py 只负责 JSON 文件"),
        paragraph("存储模块不应该知道菜单、搜索或分类统计。它只接受记录列表并保存，或从文件读取记录列表。这里保留第四章的 version=1 数据结构，并使用临时文件替换方式降低写入中断造成数据损坏的风险。默认数据路径根据当前模块文件的位置计算，因此从项目根目录启动或通过测试调用时都不会依赖当前工作目录。"),
        code(`# expense_tracker/storage/json_store.py
import json
from pathlib import Path

from ..models import upgrade_records


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_DATA_FILE = PROJECT_ROOT / "data" / "records.json"


def load_records(file_path=DEFAULT_DATA_FILE):
    file_path = Path(file_path)

    if not file_path.exists():
        return []

    try:
        with file_path.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except json.JSONDecodeError as error:
        raise ValueError("JSON 数据文件格式损坏，未加载任何记录") from error

    if not isinstance(data, dict):
        raise ValueError("数据文件根节点必须是对象")

    if data.get("version") != 1:
        raise ValueError("不支持的数据文件版本")

    return upgrade_records(data.get("records"))


def save_records(records, file_path=DEFAULT_DATA_FILE):
    file_path = Path(file_path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "version": 1,
        "records": records
    }
    temporary_path = file_path.with_suffix(file_path.suffix + ".tmp")

    try:
        with temporary_path.open("w", encoding="utf-8") as file:
            json.dump(
                data,
                file,
                ensure_ascii=False,
                indent=4,
                allow_nan=False
            )

        temporary_path.replace(file_path)

    except OSError:
        if temporary_path.exists():
            temporary_path.unlink()
        raise`, "expense_tracker/storage/json_store.py"),
        paragraph("注意这里的相对导入：from ..models import upgrade_records。两个点表示从当前子 Package storage 返回上一级 expense_tracker，再导入 models 模块。storage 不需要知道业务服务如何使用这些记录。"),
        heading("第四步：text/processing.py 负责文本相关功能"),
        paragraph("第五章已经实现了日期展示、备注搜索、分类名称标准化和 TSV 导入导出。现在把这些文本处理能力集中到 text/processing.py。这个模块可以使用 models 中的 create_transaction()，但不应该读写主 JSON 文件；主 JSON 文件属于 storage 的职责。"),
        code(`# expense_tracker/text/processing.py
import csv
from pathlib import Path

from ..models import create_transaction


EXPORT_FIELDS = ["date", "type", "amount", "category", "note"]


def format_transaction_date(value):
    if not value:
        return "日期未记录"

    from datetime import datetime

    parsed = datetime.strptime(value, "%Y-%m-%d")
    return parsed.strftime("%Y年%m月%d日")


def search_by_note(records, keyword):
    if not isinstance(keyword, str):
        raise ValueError("搜索关键词必须是字符串")

    keyword = keyword.strip().casefold()
    if not keyword:
        return []

    return [
        item for item in records
        if keyword in item.get("note", "").casefold()
    ]


def export_records(records, file_path):
    file_path = Path(file_path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    with file_path.open(
        "w",
        encoding="utf-8-sig",
        newline=""
    ) as file:
        writer = csv.DictWriter(
            file,
            fieldnames=EXPORT_FIELDS,
            delimiter="\\t"
        )
        writer.writeheader()

        for item in records:
            writer.writerow({
                "date": item.get("date", ""),
                "type": item["type"],
                "amount": item["amount"],
                "category": item["category"],
                "note": item.get("note", "")
            })


def import_records(file_path):
    imported = []

    with Path(file_path).open(
        "r",
        encoding="utf-8-sig",
        newline=""
    ) as file:
        reader = csv.DictReader(file, delimiter="\\t")

        if (
            not reader.fieldnames
            or not set(EXPORT_FIELDS).issubset(reader.fieldnames)
        ):
            raise ValueError("TSV 文件缺少必要的表头字段")

        for line_number, row in enumerate(reader, start=2):
            try:
                date_value = (row.get("date") or "").strip()
                item = create_transaction(
                    row["type"],
                    float(row["amount"]),
                    row["category"],
                    row.get("note", ""),
                    date_value or None
                )

                if not date_value:
                    item["date"] = ""

            except (TypeError, ValueError) as error:
                raise ValueError(
                    f"第 {line_number} 行数据无效：{error}"
                ) from error

            imported.append(item)

    # 全部行通过校验后才返回，不会产生部分导入结果
    return imported`, "expense_tracker/text/processing.py"),
        paragraph("这里使用 csv.DictWriter 和 csv.DictReader，而不是自己用 split() 拆分文本。备注字段可能包含制表符、引号或换行符，csv 模块会负责正确转义。导入函数先把全部记录放入临时列表，只有所有行都通过校验才返回给业务层。"),
        heading("第五步：services/transactions.py 组合业务操作"),
        paragraph("业务服务层是应用的组织者。它知道新增记录需要校验、加入列表并保存；导入 TSV 需要先完整读取，再合并并保存；搜索和汇总则调用文本处理或模型规则。它不直接处理 input() 和 print()，因此命令行以外的程序也可以复用这些服务。"),
        code(`# expense_tracker/services/transactions.py
from ..models import create_transaction
from ..storage.json_store import load_records, save_records
from ..text.processing import (
    export_records,
    import_records,
    search_by_note
)


def list_transactions(data_file=None):
    if data_file is None:
        return load_records()
    return load_records(data_file)


def add_transaction(
    kind,
    amount,
    category,
    note="",
    transaction_date=None,
    data_file=None
):
    records = list_transactions(data_file)
    item = create_transaction(
        kind,
        amount,
        category,
        note,
        transaction_date
    )
    records.append(item)

    if data_file is None:
        save_records(records)
    else:
        save_records(records, data_file)

    return item


def find_transactions(keyword, data_file=None):
    return search_by_note(
        list_transactions(data_file),
        keyword
    )


def calculate_summary(data_file=None):
    records = list_transactions(data_file)
    income = sum(
        item["amount"] for item in records
        if item["type"] == "income"
    )
    expense = sum(
        item["amount"] for item in records
        if item["type"] == "expense"
    )

    return {
        "income": income,
        "expense": expense,
        "balance": income - expense,
        "count": len(records)
    }


def export_to_tsv(file_path, data_file=None):
    export_records(list_transactions(data_file), file_path)


def import_from_tsv(file_path, data_file=None):
    records = list_transactions(data_file)
    imported = import_records(file_path)
    records.extend(imported)

    if data_file is None:
        save_records(records)
    else:
        save_records(records, data_file)

    return len(imported)`, "expense_tracker/services/transactions.py"),
        paragraph("data_file 参数主要用于测试时注入临时数据文件。正常运行时不传入它，服务层就使用默认的 data/records.json。通过这种方式，测试不需要读写用户真实账本，也不需要修改全局常量。"),
        heading("第六步：cli.py 只处理命令行交互"),
        paragraph("命令行入口负责展示菜单、读取用户输入、调用业务服务并展示结果。它不应该自己拼装 JSON，也不应该在菜单分支里重复实现日期校验和 TSV 解析。把业务逻辑放在服务层以后，cli.py 就能保持相对简洁。"),
        code(`# expense_tracker/cli.py
from pathlib import Path

from .services.transactions import (
    add_transaction,
    calculate_summary,
    export_to_tsv,
    find_transactions,
    import_from_tsv,
    list_transactions
)
from .text.processing import format_transaction_date


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_TSV_FILE = PROJECT_ROOT / "data" / "records.tsv"


def show_records(records):
    if not records:
        print("当前还没有收支记录。")
        return

    for item in records:
        date_text = format_transaction_date(item.get("date", ""))
        kind_text = "收入" if item["type"] == "income" else "支出"
        print(
            f"{date_text} | {kind_text} | "
            f"{item['category']} | {item['amount']:.2f} | "
            f"{item['note']}"
        )


def main():
    while True:
        print("\\n====== 收支记录器 ======")
        print("1. 添加收入")
        print("2. 添加支出")
        print("3. 查看全部记录")
        print("4. 查看收支汇总")
        print("5. 按备注搜索")
        print("6. 导出 TSV")
        print("7. 导入 TSV")
        print("0. 退出")

        choice = input("请选择：").strip()

        try:
            if choice in ("1", "2"):
                amount = float(input("金额："))
                category = input("分类：")
                note = input("备注：")
                kind = "income" if choice == "1" else "expense"

                item = add_transaction(
                    kind,
                    amount,
                    category,
                    note
                )
                print(f"已保存：{item['category']} {item['amount']:.2f}")

            elif choice == "3":
                show_records(list_transactions())

            elif choice == "4":
                summary = calculate_summary()
                print(f"收入合计：{summary['income']:.2f}")
                print(f"支出合计：{summary['expense']:.2f}")
                print(f"当前结余：{summary['balance']:.2f}")
                print(f"记录数量：{summary['count']}")

            elif choice == "5":
                keyword = input("备注关键词：")
                show_records(find_transactions(keyword))

            elif choice == "6":
                export_to_tsv(DEFAULT_TSV_FILE)
                print(f"已导出到：{DEFAULT_TSV_FILE}")

            elif choice == "7":
                count = import_from_tsv(DEFAULT_TSV_FILE)
                print(f"成功导入 {count} 笔记录。")

            elif choice == "0":
                print("再见！")
                return

            else:
                print("无效选项，请重新输入。")

        except (ValueError, OSError) as error:
            print(f"操作失败：{error}")


if __name__ == "__main__":
    main()`, "expense_tracker/cli.py"),
        paragraph("show_records() 只负责把记录显示出来。main() 负责菜单流程；每个分支调用 services 中的函数。错误在交互边界捕获并提示，不会让底层模块依赖 print() 或 input()。正式项目还可以继续把输入解析、菜单渲染拆成更细的模块，但当前结构已经能清楚表达各层职责。"),
        heading("第七步：提供 Package 入口 __main__.py"),
        paragraph("如果每次都要运行 python expense_tracker/cli.py，就容易重新遇到直接运行子目录文件时的导入路径问题。我们在 Package 中创建 __main__.py，让 Python 知道使用 python -m expense_tracker 时应该执行什么。"),
        code(`# expense_tracker/__main__.py
from .cli import main


if __name__ == "__main__":
    main()`, "expense_tracker/__main__.py"),
        paragraph("主 Package 的 __init__.py 可以保持为空，避免导入 Package 时自动执行菜单或产生文件操作。services/__init__.py、storage/__init__.py 和 text/__init__.py 也可以先保持为空。不要把所有函数都塞进 __init__.py；明确的模块路径更容易理解和维护。"),
        heading("第八步：补齐自动化测试"),
        paragraph("多文件项目不是拆分完成就结束了。我们要验证旧功能仍然正常：新记录能保存和重新读取；旧记录缺少日期时能够兼容；备注搜索不区分英文大小写；TSV 能正确处理特殊字符；非法导入不会写入一半数据。测试使用 tempfile 创建临时 JSON 和 TSV 文件。"),
        code(`# tests/test_expense_tracker.py
import tempfile
import unittest
from pathlib import Path

from expense_tracker.models import (
    create_transaction,
    normalize_category,
    normalize_date
)
from expense_tracker.services.transactions import (
    add_transaction,
    calculate_summary,
    find_transactions,
    import_from_tsv,
    export_to_tsv
)
from expense_tracker.storage.json_store import load_records, save_records


class ExpenseTrackerTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.folder = Path(self.temporary.name)
        self.data_file = self.folder / "records.json"
        self.tsv_file = self.folder / "records.tsv"

    def tearDown(self):
        self.temporary.cleanup()

    def test_create_and_persist_record(self):
        item = add_transaction(
            "expense",
            35.5,
            " 餐饮 ",
            "午餐",
            "2026-12-05",
            self.data_file
        )

        loaded = load_records(self.data_file)
        self.assertEqual(item["category"], "餐饮")
        self.assertEqual(len(loaded), 1)
        self.assertEqual(loaded[0]["date"], "2026-12-05")

    def test_old_record_without_date_is_supported(self):
        save_records(
            [{
                "type": "expense",
                "amount": 12,
                "category": "交通",
                "note": "旧记录"
            }],
            self.data_file
        )

        loaded = load_records(self.data_file)
        self.assertEqual(loaded[0]["date"], "")

    def test_note_search_and_summary(self):
        add_transaction(
            "income", 5000, "工资", "Salary",
            data_file=self.data_file
        )
        add_transaction(
            "expense", 25, "餐饮", "Lunch",
            data_file=self.data_file
        )

        self.assertEqual(
            len(find_transactions("LUNCH", self.data_file)),
            1
        )
        summary = calculate_summary(self.data_file)
        self.assertEqual(summary["balance"], 4975)
        self.assertEqual(summary["count"], 2)

    def test_tsv_round_trip_with_tab_in_note(self):
        add_transaction(
            "expense",
            18,
            "交通",
            "地铁\\t和公交",
            "2026-12-05",
            self.data_file
        )

        export_to_tsv(self.tsv_file, self.data_file)
        imported_count = import_from_tsv(
            self.tsv_file,
            self.folder / "copy.json"
        )

        self.assertEqual(imported_count, 1)
        copied = load_records(self.folder / "copy.json")
        self.assertEqual(copied[0]["note"], "地铁\\t和公交")

    def test_invalid_date_is_rejected(self):
        with self.assertRaises(ValueError):
            normalize_date("2026-02-30")

    def test_category_whitespace_is_normalized(self):
        self.assertEqual(
            normalize_category("  餐饮   外卖 "),
            "餐饮 外卖"
        )

    def test_import_failure_does_not_save_partial_records(self):
        self.tsv_file.write_text(
            "date\\ttype\\tamount\\tcategory\\tnote\\n"
            "2026-12-05\\texpense\\t10\\t餐饮\\t有效记录\\n"
            "2026-12-06\\texpense\\t错误金额\\t交通\\t无效记录\\n",
            encoding="utf-8"
        )

        with self.assertRaises(ValueError):
            import_from_tsv(self.tsv_file, self.data_file)

        self.assertEqual(load_records(self.data_file), [])


if __name__ == "__main__":
    unittest.main()`, "tests/test_expense_tracker.py"),
        paragraph("这里测试了服务层和存储层，而不是模拟用户逐个按菜单。这样测试运行速度更快、结果更稳定，也能在没有交互终端的 CI 环境中执行。注意：导入失败测试验证了第二行金额错误时，第一行也不会被保存。"),
        heading("第九步：创建虚拟环境并运行项目"),
        paragraph("项目只使用 datetime、json、csv、pathlib、math、tempfile 和 unittest 等 Python 标准库，因此 requirements.txt 不需要列出第三方依赖。真实项目如果后来引入第三方 Package，再把对应依赖及版本写进去。"),
        code(`# requirements.txt
# 本项目仅使用 Python 标准库，无第三方依赖`, "requirements.txt"),
        paragraph("在项目根目录创建虚拟环境。Windows、macOS 和 Linux 的创建命令相同，激活命令略有区别。"),
        code(`# 创建虚拟环境
python -m venv .venv

# Windows PowerShell
.venv\\Scripts\\Activate.ps1

# Windows CMD
.venv\\Scripts\\activate.bat

# macOS / Linux
source .venv/bin/activate

# 确认当前 Python
python --version
python -m pip --version`, "创建并激活虚拟环境", "bash"),
        paragraph("因为这是一个只使用标准库的项目，所以激活虚拟环境后不需要安装额外 Package。将来项目增加依赖时，可以执行 python -m pip install -r requirements.txt。"),
        heading("第十步：运行应用与测试"),
        paragraph("确保当前终端位于 expense_tracker_project 项目根目录，并且虚拟环境已经激活。使用模块方式启动 Package，而不是直接运行内部的 cli.py。"),
        code(`# 启动收支记录器
python -m expense_tracker

# 运行全部测试
python -m unittest discover -s tests -v`, "启动项目和执行测试", "bash"),
        paragraph("第一次启动时如果 data/records.json 不存在，程序会把它视为新账本，并在第一次保存时自动创建目录和文件。测试则会使用临时目录，不会修改你的正式账本。"),
        heading("理解一次完整的数据流"),
        paragraph("现在回顾一下用户添加一笔支出时，程序内部发生了什么。cli.py 读取输入并调用 add_transaction()；服务层读取已有记录，调用 models.py 校验并创建记录，再调用 json_store.py 保存；保存成功后，服务层把结果返回给 CLI 显示。每一层只负责自己的工作。"),
        code(`用户输入金额、分类和备注
          │
          ▼
      cli.main()
          │
          ▼
 services.add_transaction()
          │
          ├── models.create_transaction()
          │       └── 校验类型、金额、分类、日期
          │
          └── storage.save_records()
                  └── 写入临时 JSON，再替换正式文件
          │
          ▼
      CLI 显示保存结果`, "新增记录时的调用过程"),
        concepts([
            "models.py：定义记录结构、字段规范和数据校验",
            "storage/json_store.py：只负责 JSON 文件读写",
            "text/processing.py：处理日期显示、搜索和 TSV 交换",
            "services/transactions.py：组合业务操作，不负责终端交互",
            "cli.py：负责菜单、输入和输出",
            "__main__.py：支持 python -m expense_tracker",
            "tests/：独立验证各层协作是否正确",
            ".venv：隔离项目 Python 环境"
        ]),
        heading("常见问题与排查"),
        paragraph("如果运行 python -m expense_tracker 时提示找不到模块，先确认终端是否位于项目根目录，并检查 expense_tracker/__init__.py 是否存在。如果提示相对导入超出顶层 Package，通常是直接运行了子目录中的文件；请改用 python -m expense_tracker。"),
        paragraph("如果程序提示 JSON 文件损坏，不要直接删除 records.json。先复制备份，再检查文件内容。存储层有意把 JSONDecodeError 转换成明确错误，不会把损坏文件当作空账本覆盖。"),
        paragraph("如果测试时发现数据写入了项目的 data/records.json，检查测试是否把临时路径传给服务函数。测试必须使用独立的临时文件，避免污染真实数据。"),
        practice("综合练习：增加按日期范围筛选", "在 text/processing.py 中新增日期范围筛选函数，在 services/transactions.py 中提供对应服务，再在 cli.py 中增加菜单。不要把日期比较逻辑直接写进 CLI。"),
        practice("综合练习：增加分类统计", "在 services/transactions.py 中实现分类支出汇总，返回普通字典或列表；CLI 只负责格式化显示。为汇总逻辑编写至少两个测试。"),
        practice("综合练习：增加 CSV 导出", "复用 text/processing.py 的职责边界，增加逗号分隔 CSV 导出，不要修改 JSON 主存储格式。"),
        thinking("如果未来把 JSON 换成 SQLite，需要修改哪些文件？", "理想情况下主要替换 storage 层的实现，业务服务和命令行入口尽量保持不变。这正是分层和职责分离带来的维护优势。"),
        checklist([
            "我能区分 Module 与 Package",
            "我理解 __init__.py 的作用",
            "我会使用绝对导入和相对导入",
            "我能解释模块之间的单向依赖",
            "我能把数据校验放入 models.py",
            "我能把 JSON 文件读写放入 storage",
            "我能把文本处理放入独立模块",
            "我能把业务流程放入 services",
            "我能让 CLI 只负责交互",
            "我会使用 __main__.py 和 python -m 启动 Package",
            "我能创建并激活项目虚拟环境",
            "我能运行 unittest 并使用临时文件测试持久化"
        ]),
        note("下一章", "下一章将进入 Python 标准库，继续学习 pathlib、datetime、json、collections、itertools 等工具，并在这个多文件项目中进一步使用标准库提升代码质量。")
    ]
);

section.outcomes = [
    "能把一个已有单文件程序按模型、存储、文本处理、业务服务和命令行入口拆分为多个模块",
    "能创建包含子 Package 的项目结构，并正确使用相对导入",
    "能通过 __main__.py 使用 python -m 启动项目，避免直接运行子模块造成的导入问题",
    "能使用虚拟环境隔离项目环境，并用 unittest 和临时目录测试多文件项目"
];

export const py_06_10 = section;
export default py_06_10;
