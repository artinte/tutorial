/* 第四章综合项目：将收支记录器升级为 JSON 持久化应用。 */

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
    "py-04-07",
    "综合项目：为收支记录器加入 JSON 持久化",
    "综合使用列表、字典、函数、异常处理和文件操作，让收支记录在程序退出后仍然保留。",
    [
        paragraph("第三章完成的命令行收支记录器已经可以录入收入和支出、查看明细并计算结余，但它有一个明显限制：records 只存在于程序运行期间。退出程序后，列表就消失了。本节将使用 JSON 文件保存记录，让程序下次启动时能够恢复数据。"),
        heading("先确定数据应该怎样组织"),
        paragraph("一笔收支记录仍然使用字典表示，多笔记录放进列表。文件中再使用一个字典保存版本号和记录列表。这样的结构既能表达一组重复记录，也方便以后增加数据格式版本或其他字段。"),
        code(`data = {
    "version": 1,
    "records": [
        {
            "type": "income",
            "amount": 5000.0,
            "category": "工资",
            "note": "十二月工资"
        },
        {
            "type": "expense",
            "amount": 35.5,
            "category": "餐饮",
            "note": "午餐"
        }
    ]
}`, "JSON 文件的数据结构"),
        paragraph("JSON 的对象对应 Python 字典，JSON 数组对应 Python 列表，字符串、数字、布尔值和 null 分别对应 Python 的基本数据类型。元组在序列化时会变成 JSON 数组；集合不是 JSON 原生类型，保存前通常要转换成列表。收支记录器只使用字典、列表、字符串和数字，因此很适合用 JSON 保存。"),
        concepts([
            "records：列表，保存多笔收支记录",
            "每笔记录：字典，使用明确的字段名描述数据",
            "文件根对象：字典，包含 version 和 records",
            "json.dump()：把 Python 对象写入文件",
            "json.load()：从文件读取并还原 Python 对象",
            "UTF-8：确保中文分类和备注可以正常保存"
        ]),
        heading("第一步：使用 json 保存和读取数据"),
        paragraph("Python 标准库 json 提供了 dump()、dumps()、load() 和 loads()。本项目直接操作文件，因此使用 dump() 和 load()。保存时指定 ensure_ascii=False，中文就会以可读文本写入；指定 indent=4，文件结构也更容易检查。"),
        code(`import json

records = [
    {
        "type": "income",
        "amount": 5000.0,
        "category": "工资",
        "note": "十二月工资"
    }
]

with open("records.json", "w", encoding="utf-8") as file:
    json.dump(
        records,
        file,
        ensure_ascii=False,
        indent=4
    )

with open("records.json", "r", encoding="utf-8") as file:
    loaded_records = json.load(file)

print(loaded_records)`, "写入和读取 JSON 文件"),
        paragraph("with 会在代码块结束时自动关闭文件。写入使用模式 w，读取使用模式 r。注意：w 会覆盖原文件，所以不能在每次新增记录时先把文件清空再逐条写入；正确做法是先维护内存中的完整列表，再将完整数据保存。"),
        heading("第二步：把文件操作拆成独立函数"),
        paragraph("不要把 open()、json.dump() 和 json.load() 塞进统计函数。文件读写属于持久化职责，应当独立为 load_records() 和 save_records()。这样统计函数只关心列表，未来即使把 JSON 换成数据库，也不必重写统计逻辑。"),
        code(`import json
from pathlib import Path

DATA_FILE = Path("data/records.json")


def save_records(records, file_path=DATA_FILE):
    file_path = Path(file_path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "version": 1,
        "records": records
    }

    with file_path.open("w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=4)


def load_records(file_path=DATA_FILE):
    file_path = Path(file_path)

    if not file_path.exists():
        return []

    with file_path.open("r", encoding="utf-8") as file:
        data = json.load(file)

    if not isinstance(data, dict):
        raise ValueError("数据文件根节点必须是对象")

    if data.get("version") != 1:
        raise ValueError("不支持的数据文件版本")

    records = data.get("records")

    if not isinstance(records, list):
        raise ValueError("records 必须是列表")

    return records`, "独立的保存与读取函数"),
        paragraph("首次运行时文件可能还不存在，这属于正常情况，可以返回空列表。文件已经存在但内容不是合法 JSON 时，json.load() 会抛出 JSONDecodeError；这与文件不存在不同，不能把损坏文件悄悄当成空列表，否则用户可能在下一次保存时覆盖原有数据。"),
        note("错误处理原则", "文件不存在可以按“首次使用”处理；文件权限、磁盘故障等 OSError 应提示用户；JSON 格式损坏或数据结构不符合约定时，应保留原文件并明确报告错误，不要自动清空。"),
        heading("第三步：读取文件时校验每一笔记录"),
        paragraph("JSON 语法正确，不代表数据一定符合程序要求。例如 records 里可能混入字符串、缺少 amount 字段的字典，或者金额是负数。文件数据也属于外部输入，因此读取后仍然要做结构和业务校验。"),
        code(`import math


def validate_transaction(kind, amount, category):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    if not isinstance(category, str) or not category.strip():
        raise ValueError("分类不能为空")


def create_transaction(kind, amount, category, note=""):
    validate_transaction(kind, amount, category)

    if not isinstance(note, str):
        raise ValueError("备注必须是字符串")

    return {
        "type": kind,
        "amount": float(amount),
        "category": category.strip(),
        "note": note.strip()
    }


def validate_records(records):
    if not isinstance(records, list):
        raise ValueError("records 必须是列表")

    validated = []

    for item in records:
        if not isinstance(item, dict):
            raise ValueError("每笔记录都必须是对象")

        try:
            transaction = create_transaction(
                item["type"],
                item["amount"],
                item["category"],
                item.get("note", "")
            )
        except KeyError as error:
            raise ValueError(f"记录缺少字段：{error.args[0]}") from error

        validated.append(transaction)

    return validated`, "复用业务校验规则"),
        paragraph("validate_records() 不直接修改传入的数据，而是逐条创建经过校验的新字典。这样可以避免把文件中的未知字段或错误类型直接带入业务流程。实际项目若需要保留更多字段，可以在明确数据格式后扩展校验规则。"),
        heading("第四步：让保存过程更安全"),
        paragraph("直接以 w 模式写入目标文件时，如果程序恰好在写入过程中意外中断，文件可能只写入了一部分。更稳妥的做法是先写入同目录下的临时文件，成功关闭后再用 Path.replace() 替换正式文件。这样可以降低写入中断导致数据文件损坏的风险。"),
        code(`import json
from pathlib import Path


def save_records(records, file_path):
    file_path = Path(file_path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "version": 1,
        "records": records
    }
    temporary_path = file_path.with_suffix(
        file_path.suffix + ".tmp"
    )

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
        raise`, "先写临时文件，再替换正式文件"),
        paragraph("allow_nan=False 可以阻止 NaN 和 Infinity 这样的非标准 JSON 数值写入文件。临时文件与目标文件放在同一目录，替换操作更容易保持在同一文件系统中。这里仍然要让 OSError 向上抛出，由交互层决定如何提示用户。"),
        heading("第五步：测试文件持久化"),
        paragraph("文件读写测试不应该依赖项目目录中真实的 records.json。unittest 的 tempfile.TemporaryDirectory() 可以创建临时目录，测试结束后自动清理。测试至少覆盖首次读取、保存后重新读取、非法 JSON，以及结构或记录字段不合法的情况。"),
        code(`import json
import tempfile
import unittest
from pathlib import Path

from expense_tracker import load_records, save_records


class StorageTests(unittest.TestCase):
    def test_missing_file_returns_empty_list(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "records.json"

            self.assertEqual(load_records(path), [])

    def test_save_and_load_round_trip(self):
        records = [
            {
                "type": "income",
                "amount": 3200.0,
                "category": "工资",
                "note": "十二月"
            },
            {
                "type": "expense",
                "amount": 28.5,
                "category": "餐饮",
                "note": "午餐"
            }
        ]

        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "records.json"

            save_records(records, path)
            loaded = load_records(path)

        self.assertEqual(loaded, records)

    def test_invalid_json_is_not_silently_ignored(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "records.json"
            path.write_text("{ invalid json", encoding="utf-8")

            with self.assertRaises(json.JSONDecodeError):
                load_records(path)`, "使用临时目录测试文件读写"),
        paragraph("还应为 validate_records() 增加测试：记录不是字典、缺少必需字段、金额为负数、类型不合法时都应抛出 ValueError。测试重点不是只验证“能写出文件”，而是验证程序面对错误文件时不会悄悄丢失数据。"),
        heading("第六步：整合成可以长期使用的项目"),
        paragraph("现在将输入、业务、统计、展示和持久化函数组合起来。项目目录如下。首次启动时会自动创建 data 目录；每次新增记录成功后立即保存；下次启动时从 records.json 恢复记录。"),
        code(`expense_tracker/
    expense_tracker.py
    test_expense_tracker.py
    data/
        records.json`, "项目目录结构"),
        code(`import json
import math
from pathlib import Path

DATA_FILE = Path(__file__).parent / "data" / "records.json"


def validate_transaction(kind, amount, category):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    if not isinstance(category, str) or not category.strip():
        raise ValueError("分类不能为空")


def create_transaction(kind, amount, category, note=""):
    validate_transaction(kind, amount, category)

    if not isinstance(note, str):
        raise ValueError("备注必须是字符串")

    return {
        "type": kind,
        "amount": float(amount),
        "category": category.strip(),
        "note": note.strip()
    }


def validate_records(records):
    if not isinstance(records, list):
        raise ValueError("records 必须是列表")

    result = []
    for item in records:
        if not isinstance(item, dict):
            raise ValueError("每笔记录都必须是对象")

        try:
            result.append(create_transaction(
                item["type"],
                item["amount"],
                item["category"],
                item.get("note", "")
            ))
        except KeyError as error:
            raise ValueError(
                f"记录缺少字段：{error.args[0]}"
            ) from error

    return result


def load_records(file_path=DATA_FILE):
    file_path = Path(file_path)

    if not file_path.exists():
        return []

    try:
        with file_path.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except json.JSONDecodeError as error:
        raise ValueError("JSON 文件格式损坏，请先备份并检查文件") from error

    if not isinstance(data, dict):
        raise ValueError("数据文件根节点必须是对象")

    if data.get("version") != 1:
        raise ValueError("不支持的数据文件版本")

    return validate_records(data.get("records"))


def save_records(records, file_path=DATA_FILE):
    file_path = Path(file_path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    data = {"version": 1, "records": records}
    temporary_path = file_path.with_suffix(
        file_path.suffix + ".tmp"
    )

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
        raise


def add_transaction(records, transaction):
    records.append(transaction)


def calculate_summary(records):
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
        "balance": income - expense
    }


def read_amount():
    while True:
        try:
            amount = float(input("金额：").strip())
        except ValueError:
            print("请输入有效数字。")
            continue

        if not math.isfinite(amount) or amount <= 0:
            print("金额必须是有限的正数。")
            continue

        return amount


def read_transaction(records, kind):
    amount = read_amount()
    category = input("分类：").strip()
    note_text = input("备注（可留空）：").strip()

    transaction = create_transaction(
        kind, amount, category, note_text
    )
    add_transaction(records, transaction)


def print_records(records):
    if not records:
        print("暂时没有记录。")
        return

    for index, item in enumerate(records, start=1):
        kind_text = "收入" if item["type"] == "income" else "支出"
        print(
            f"{index}. {kind_text} | {item['category']} | "
            f"{item['amount']:.2f} | {item['note']}"
        )


def print_summary(records):
    summary = calculate_summary(records)
    print(f"总收入：{summary['income']:.2f}")
    print(f"总支出：{summary['expense']:.2f}")
    print(f"当前结余：{summary['balance']:.2f}")


def main():
    try:
        records = load_records()
    except (OSError, ValueError) as error:
        print(f"读取数据失败：{error}")
        print("为避免覆盖原数据，程序停止启动。")
        return

    print(f"已加载 {len(records)} 笔记录。")

    while True:
        print("\\n===== 收支记录器 =====")
        print("1. 添加收入")
        print("2. 添加支出")
        print("3. 查看全部记录")
        print("4. 查看收支汇总")
        print("0. 保存并退出")

        choice = input("请选择：").strip()

        try:
            if choice == "1":
                read_transaction(records, "income")
                save_records(records)
                print("收入已添加并保存。")

            elif choice == "2":
                read_transaction(records, "expense")
                save_records(records)
                print("支出已添加并保存。")

            elif choice == "3":
                print_records(records)

            elif choice == "4":
                print_summary(records)

            elif choice == "0":
                save_records(records)
                print("数据已保存，程序退出。")
                break

            else:
                print("没有这个选项，请重新选择。")

        except (ValueError, OSError) as error:
            print(f"操作失败：{error}")


if __name__ == "__main__":
    main()`, "完整项目：expense_tracker.py"),
        note("为什么加载失败时不继续运行？", "如果 JSON 文件已经损坏，直接把 records 设为空列表并继续运行，用户添加一笔记录后就可能覆盖原文件。停止启动并保留原文件，是比“尽量让程序运行”更重要的数据保护措施。"),
        heading("运行项目与测试"),
        code(`# 进入 expense_tracker 目录
python expense_tracker.py

# 在同一目录运行自动化测试
python -m unittest -v`, "运行程序和测试"),
        paragraph("添加一笔收入，退出程序，再次启动并查看记录。如果之前的记录仍然存在，就说明持久化闭环已经完成。打开 data/records.json，还可以直接看到保存的中文分类、金额和备注。"),
        concepts([
            "列表负责保存多笔记录，字典负责描述单笔记录",
            "JSON 文件负责在程序运行之间保存数据",
            "load_records() 和 save_records() 独立承担持久化职责",
            "文件读取后仍然要校验数据结构和业务字段",
            "文件不存在与文件损坏是两种不同情况",
            "保存成功后再提示用户完成，不能提前报告成功",
            "通过临时文件替换正式文件，降低写入中断风险"
        ]),
        practice("练习 49：增加按分类统计", "增加 calculate_category_summary(records)，返回每个支出分类的累计金额，并按金额从高到低显示。不要修改原始 records 列表。", `records = [
    {"type": "expense", "amount": 35, "category": "餐饮", "note": ""},
    {"type": "expense", "amount": 20, "category": "交通", "note": ""},
    {"type": "expense", "amount": 18, "category": "餐饮", "note": ""}
]

# 按分类汇总支出
`),
        practice("练习 50：增加日期字段", "为每笔记录增加日期字段，保存为 YYYY-MM-DD 格式。加载旧文件时要考虑历史记录没有 date 字段的情况，并为旧数据提供合理的兼容策略。", `transaction = {
    "type": "expense",
    "amount": 35.5,
    "category": "餐饮",
    "note": "午餐"
    # 增加 date 字段
}
`),
        thinking("数据文件损坏时应该怎么办？", "思考为什么程序不应该自动把损坏文件当成空列表。你会怎样设计备份、恢复和人工确认流程？")
    ]
);

section.outcomes = [
    "能够说明 Python 列表、字典与 JSON 数组、对象之间的对应关系",
    "能够使用 json.dump() 和 json.load() 实现文件持久化",
    "能够把文件读写、数据校验、业务逻辑和交互流程拆分为独立函数",
    "能够处理文件不存在、JSON 格式错误和数据结构不合法等情况",
    "能够使用临时目录测试保存、读取和异常场景"
];

section.content.push(
    checklist([
        "我能解释收支记录为什么使用列表和字典组合表示",
        "我能把 Python 数据写入 UTF-8 JSON 文件并重新读取",
        "我能在加载外部数据后检查字段和数据类型",
        "我能区分文件不存在、JSON 损坏和文件系统错误",
        "我能使用临时目录编写文件读写测试",
        "我能在退出并重新启动程序后恢复此前的记录"
    ])
);

export const py_04_07 = section;
export default section;
