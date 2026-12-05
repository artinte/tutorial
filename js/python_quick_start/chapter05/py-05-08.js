/* 第五章综合实践：使用字符串与文本处理升级收支记录器。 */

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
    "py-05-08",
    "综合项目：让收支记录器支持日期、搜索与文本交换",
    "在 JSON 持久化的基础上，增加日期格式化、备注搜索、分类标准化和 TSV 文本导入导出。",
    [
        paragraph("第四章已经让收支记录器能够把列表和字典保存到 JSON 文件。本节继续完善它：每笔新记录自动带有日期；可以按备注关键词查找记录；分类名称会先清理空白再参与统计；还可以把记录导出为普通文本表格，或从文本文件导入其他记录。"),
        callout("本节项目目标", "JSON 继续负责程序自己的长期保存；TSV（制表符分隔文本）负责数据交换。这样既能保留程序原有的数据结构，也能用常见文本编辑器或电子表格查看导出的内容。"),
        heading("先回顾一笔记录的数据结构"),
        code(`transaction = {
    "type": "expense",
    "amount": 35.5,
    "category": "餐饮",
    "note": "午餐",
    "date": "2026-12-05"
}`, "增加 date 字段后的记录"),
        paragraph("date 使用 YYYY-MM-DD 格式保存，例如 2026-12-05。保存时采用统一格式，显示时再转换成更适合阅读的中文日期。不要把“2026年12月5日”直接作为唯一存储格式，否则后续排序、比较和导入校验都会更麻烦。"),
        heading("第一步：生成和格式化日期"),
        paragraph("datetime 是 Python 标准库中的日期时间模块。date.today() 可以取得今天的日期，strftime() 可以按格式生成字符串。我们将日期以 ISO 格式保存，以中文格式展示。"),
        code(`from datetime import date, datetime

today = date.today()

# 用于保存和排序的标准格式
stored_date = today.isoformat()

# 用于界面展示的格式
display_date = today.strftime("%Y年%m月%d日")

print(stored_date)
print(display_date)`, "保存格式与展示格式"),
        paragraph("如果需要读取用户输入的日期，可以使用 strptime() 将字符串解析为日期对象。解析成功后再用 isoformat() 统一保存。这里还要注意：strptime() 会检查日期是否合法，例如 2026-02-30 不是有效日期。"),
        code(`def normalize_date(value):
    if not isinstance(value, str):
        raise ValueError("日期必须是字符串")

    try:
        parsed = datetime.strptime(value.strip(), "%Y-%m-%d")
    except ValueError as error:
        raise ValueError("日期格式必须是 YYYY-MM-DD，且日期真实有效") from error

    return parsed.date().isoformat()


def format_transaction_date(value):
    if not value:
        return "日期未记录"

    normalized = normalize_date(value)
    parsed = datetime.strptime(normalized, "%Y-%m-%d")
    return parsed.strftime("%Y年%m月%d日")


print(normalize_date("2026-12-05"))
print(format_transaction_date("2026-12-05"))
# print(normalize_date("2026-02-30"))  # ValueError`, "校验、保存与显示日期"),
        note("为什么不直接保存中文日期？", "日期字符串采用 YYYY-MM-DD 格式时，按字符串排序也能得到正确的年月日顺序。中文日期适合展示，标准日期适合存储和处理。"),
        heading("第二步：升级创建记录的函数"),
        paragraph("第四章的 create_transaction() 负责检查类型、金额和分类。本节给它增加 date 参数：用户没有指定日期时使用今天；用户导入历史记录时可以传入原始日期。分类名称在创建记录时统一清理。"),
        code(`from datetime import date, datetime
import math


def normalize_category(value):
    if not isinstance(value, str):
        raise ValueError("分类必须是字符串")

    # 删除首尾空白，并把连续空白压缩成一个空格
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


def create_transaction(kind, amount, category, note="", transaction_date=None):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    category = normalize_category(category)

    if not isinstance(note, str):
        raise ValueError("备注必须是字符串")

    if transaction_date is None:
        transaction_date = date.today().isoformat()
    else:
        transaction_date = normalize_date(transaction_date)

    return {
        "type": kind,
        "amount": float(amount),
        "category": category,
        "note": note.strip(),
        "date": transaction_date
    }`, "加入日期和分类清理的记录创建函数"),
        paragraph("注意，normalize_category() 使用 split() 去除首尾空白并压缩连续空白。它不会把中文分类翻译成其他名称，也不会擅自改变用户输入的含义。对于英文分类，后续搜索和匹配时可以使用 casefold() 做不区分大小写的比较。"),
        heading("第三步：兼容第四章已经保存的 JSON 文件"),
        paragraph("第四章的旧记录没有 date 字段。升级程序时不能因为缺少这个字段就拒绝读取全部历史数据，更不能随意把旧记录日期伪造成今天。我们让旧记录的 date 保持为空字符串，在展示时显示“日期未记录”；新记录则一定有日期。"),
        code(`def upgrade_record(item):
    if not isinstance(item, dict):
        raise ValueError("每笔记录都必须是字典")

    try:
        kind = item["type"]
        amount = item["amount"]
        category = item["category"]
    except KeyError as error:
        raise ValueError(f"记录缺少字段：{error.args[0]}") from error

    note_text = item.get("note", "")
    old_date = item.get("date")

    transaction = create_transaction(
        kind,
        amount,
        category,
        note_text,
        old_date if old_date else None
    )

    # 旧记录没有日期时，不虚构日期
    if not old_date:
        transaction["date"] = ""

    return transaction


def upgrade_records(records):
    if not isinstance(records, list):
        raise ValueError("records 必须是列表")

    return [upgrade_record(item) for item in records]`, "兼容旧记录的数据升级函数"),
        paragraph("如果旧记录本来就有 date 字段，则会校验并规范化；如果没有日期或日期为空，则保留为空。这样第四章的数据文件可以继续使用，不需要用户手动删除或重新录入。JSON 的 version 字段也可以继续保持原来的版本，新增的 date 是兼容性扩展字段。"),
        code(`# 在第四章 load_records() 校验 version 之后，
# 用升级函数替换原来的 validate_records() 返回语句
records = data.get("records")
return upgrade_records(records)`, "接入旧 JSON 文件读取流程"),
        paragraph("也就是说，load_records() 读取 JSON 后仍然先检查根对象和 version，再把 records 交给 upgrade_records()。保存函数不需要改变 JSON 的根结构，只要把包含 date 字段的 records 写回即可。"),
        heading("第四步：按备注关键词搜索"),
        paragraph("字符串的 lower() 和 casefold() 都能处理英文大小写差异。casefold() 更适合做不区分大小写的文本匹配。搜索前统一去掉关键词两端空格，空关键词直接返回空列表，避免无意中匹配全部记录。"),
        code(`def search_by_note(records, keyword):
    if not isinstance(keyword, str):
        raise ValueError("搜索关键词必须是字符串")

    keyword = keyword.strip().casefold()

    if not keyword:
        return []

    results = []

    for item in records:
        note_text = item.get("note", "")

        if keyword in note_text.casefold():
            results.append(item)

    return results


records = [
    {"type": "expense", "amount": 35, "category": "餐饮", "note": "午餐"},
    {"type": "expense", "amount": 18, "category": "交通", "note": "地铁充值"},
    {"type": "expense", "amount": 42, "category": "餐饮", "note": "晚餐"}
]

for item in search_by_note(records, "餐"):
    print(item["category"], item["note"])`, "按备注内容查找记录"),
        paragraph("搜索结果仍然是一个列表，里面的元素仍然是原来的记录字典。我们没有复制或修改 records，因此搜索只是筛选，不会改变原始账本。你还可以把 keyword in item.category 加入条件，实现按分类搜索。"),
        heading("第五步：让分类名称保持一致"),
        paragraph("用户可能输入“餐饮”、“ 餐饮 ”或“餐饮   ”。保存前用 normalize_category() 可以清除多余空白。对于英文分类，还可能出现 Food、food 和 FOOD。可以用 casefold() 构造比较键，但保留第一次出现的显示名称。"),
        code(`def category_key(category):
    return normalize_category(category).casefold()


def calculate_category_expenses(records):
    totals = {}

    for item in records:
        if item["type"] != "expense":
            continue

        display_name = normalize_category(item["category"])
        key = category_key(display_name)

        if key not in totals:
            totals[key] = {
                "category": display_name,
                "amount": 0.0
            }

        totals[key]["amount"] += item["amount"]

    return sorted(
        totals.values(),
        key=lambda item: item["amount"],
        reverse=True
    )


sample = [
    {"type": "expense", "amount": 20, "category": "餐饮", "note": ""},
    {"type": "expense", "amount": 15, "category": " 餐饮 ", "note": ""},
    {"type": "expense", "amount": 8, "category": "交通", "note": ""}
]

print(calculate_category_expenses(sample))`, "按标准化后的分类汇总"),
        paragraph("这里用字典保存分类汇总。字典的键是标准化后的比较值，字典中的 category 则保留用于显示的名称。中文分类不会受到大小写转换影响；英文分类则能合并不同大小写的写法。"),
        heading("第六步：导出为 TSV 文本文件"),
        paragraph("TSV 是以制表符分隔字段的纯文本格式。它可以用文本编辑器查看，也可以导入电子表格。虽然我们正在学习字符串处理，但如果直接调用 split 方法按制表符拆分每一行，就必须自己处理备注中出现的制表符、引号和换行符。Python 标准库 csv 已经处理了这些边界情况，只要把 delimiter 设置为制表符即可。"),
        code(`import csv
from pathlib import Path

EXPORT_FIELDS = [
    "date",
    "type",
    "amount",
    "category",
    "note"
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


export_records(records, "data/records.tsv")`, "导出为制表符分隔的文本"),
        paragraph("导出文件包含表头，字段顺序固定。utf-8-sig 可以让部分电子表格软件更容易识别 UTF-8 中文；newline 参数设置为空字符串是 csv 模块读写文件时推荐的方式。导出操作不会改变 JSON 主数据，也不会修改内存中的 records。"),
        heading("第七步：安全地从 TSV 导入记录"),
        paragraph("导入文件也属于外部输入，不能直接把 DictReader 读出的字符串字典追加进 records。必须把每行字段转换为正确类型，并复用 create_transaction() 校验金额、类型、分类和日期。我们先把所有行读取并校验到临时列表，全部成功后再返回；中途失败时不会得到一份只导入一半的结果。"),
        code(`def import_records(file_path):
    imported = []

    with Path(file_path).open(
        "r",
        encoding="utf-8-sig",
        newline=""
    ) as file:
        reader = csv.DictReader(file, delimiter="\\t")

        required_fields = set(EXPORT_FIELDS)

        if not reader.fieldnames or not required_fields.issubset(reader.fieldnames):
            raise ValueError("文本文件缺少必要的表头字段")

        for line_number, row in enumerate(reader, start=2):
            try:
                date_value = (row.get("date") or "").strip()
                transaction = create_transaction(
                    row["type"],
                    float(row["amount"]),
                    row["category"],
                    row.get("note", ""),
                    date_value or None
                )
                if not date_value:
                    transaction["date"] = ""
            except (TypeError, ValueError) as error:
                raise ValueError(
                    f"第 {line_number} 行数据无效：{error}"
                ) from error

            imported.append(transaction)

    return imported


new_records = import_records("data/records.tsv")

# 只有全部导入并校验成功，才合并并保存
records.extend(new_records)
save_records(records)`, "校验全部行后再导入"),
        note("导入时为什么先不直接 append？", "假设文件前 20 行有效，第 21 行金额错误。如果一边读取一边修改 records，程序就会留下前 20 行的部分导入结果。先收集到 imported，全部校验成功后再合并，可以避免这种半成品状态。"),
        heading("第八步：把新功能接入命令行菜单"),
        paragraph("下面展示菜单层需要增加的选项。具体交互仍然调用独立函数；搜索只显示结果，导出只生成文本文件，导入成功后才把数据合并进主列表并保存到 JSON。"),
        code(`def print_search_results(records, keyword):
    results = search_by_note(records, keyword)

    if not results:
        print("没有找到匹配的记录。")
        return

    for item in results:
        date_text = format_transaction_date(item.get("date", ""))
        print(
            f"{date_text} | {item['category']} | "
            f"{item['amount']:.2f} | {item['note']}"
        )


# 在原 main() 的菜单中增加：
#
# 5. 按备注搜索
# 6. 导出 TSV 文本
# 7. 从 TSV 文本导入
#
# 对应分支：
#
# elif choice == "5":
#     keyword = input("请输入备注关键词：")
#     print_search_results(records, keyword)
#
# elif choice == "6":
#     export_records(records, "data/records.tsv")
#     print("文本文件已导出。")
#
# elif choice == "7":
#     imported = import_records("data/records.tsv")
#     records.extend(imported)
#     save_records(records)
#     print(f"成功导入 {len(imported)} 笔记录。")`, "菜单扩展示例"),
        paragraph("在实际 main() 中，菜单分支仍应放在 try/except 中，捕获 ValueError 和 OSError，并且只有 save_records() 正常返回后才提示导入成功。导入文件路径可以在后续项目中改成由用户输入，当前先固定为 data/records.tsv，便于理解整个数据流。"),
        heading("第九步：为新功能编写测试"),
        paragraph("测试不应依赖真实账本文件。日期和分类函数可以直接测试；TSV 导入导出使用 tempfile.TemporaryDirectory() 创建临时文件。重点验证导出后再导入能够恢复记录，以及非法日期或金额不会被接受。"),
        code(`import tempfile
import unittest
from pathlib import Path

from expense_tracker import (
    create_transaction,
    normalize_category,
    normalize_date,
    search_by_note,
    export_records,
    import_records
)


class TextFeaturesTests(unittest.TestCase):
    def test_category_whitespace_is_normalized(self):
        self.assertEqual(
            normalize_category("  餐饮   外卖  "),
            "餐饮 外卖"
        )

    def test_note_search_ignores_case(self):
        items = [
            {"note": "Lunch with Alice"},
            {"note": "Buy groceries"}
        ]

        self.assertEqual(
            len(search_by_note(items, " ALICE ")),
            1
        )

    def test_date_is_normalized(self):
        self.assertEqual(
            normalize_date(" 2026-12-05 "),
            "2026-12-05"
        )

    def test_invalid_date_is_rejected(self):
        with self.assertRaises(ValueError):
            normalize_date("2026-02-30")

    def test_tsv_round_trip(self):
        records = [
            create_transaction(
                "expense",
                35.5,
                " 餐饮 ",
                "午餐\\t和饮料",
                "2026-12-05"
            ),
            {
                "type": "expense",
                "amount": 12.0,
                "category": "交通",
                "note": "旧记录",
                "date": ""
            }
        ]

        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "records.tsv"

            export_records(records, path)
            loaded = import_records(path)

        self.assertEqual(loaded, records)`, "测试日期、搜索、分类与文本交换"),
        paragraph("还应增加一个导入失败测试：准备一份包含非法金额或非法日期的 TSV 文件，断言 import_records() 抛出 ValueError。测试结束后，原来的 records 列表不应发生变化。这验证了“全部校验成功后再合并”的设计。"),
        heading("完成后的项目结构"),
        code(`expense_tracker/
    expense_tracker.py
    test_expense_tracker.py
    data/
        records.json   # 程序的主数据文件
        records.tsv    # 导入和导出的文本交换文件`, "JSON 主存储与 TSV 交换文件"),
        paragraph("现在收支记录器已经能够记录日期、按备注搜索、统一分类名称，并与普通文本文件交换数据。JSON 文件继续保存完整账本；TSV 是可随时重新生成的交换副本。建议先导出一份 TSV，用文本编辑器修改一行，再导入测试，观察程序如何验证外部数据。"),
        concepts([
            "日期使用 YYYY-MM-DD 格式存储，使用 strftime() 格式化展示",
            "strptime() 将输入文本解析为真实日期，并能发现无效日期",
            "casefold() 适合进行不区分大小写的文本匹配",
            "strip() 和 split() 可以清理分类名称中的多余空白",
            "字典可使用标准化后的分类键合并同类统计",
            "TSV 是纯文本交换格式，csv 模块负责处理字段边界和引号",
            "导入数据先全部校验，再合并到账本，避免部分导入",
            "旧 JSON 记录缺少日期时应兼容处理，不能虚构历史日期"
        ]),
        practice("练习 53：按日期范围筛选", "编写 filter_by_date(records, start_date, end_date)，只返回日期在指定范围内的记录。旧记录没有日期时应跳过，并验证开始日期不能晚于结束日期。", `def filter_by_date(records, start_date, end_date):
    # 校验日期并筛选
    pass
`),
        practice("练习 54：增加分类别名", "允许用户把“餐饮”“吃饭”“外卖”归入统一的“餐饮”分类。使用字典保存别名映射，并在创建记录时应用映射。", `CATEGORY_ALIASES = {
    "吃饭": "餐饮",
    "外卖": "餐饮"
}

def resolve_category(category):
    # 标准化名称并查找别名
    pass
`),
        practice("练习 55：导入前预览", "导入 TSV 时先统计有效记录数、收入总额和支出总额，展示预览后再由用户确认是否合并。取消时不能修改原 records。", `def preview_import(file_path):
    # 读取并校验，但不修改主账本
    pass
`),
        thinking("文本格式和程序内部数据结构应该完全一样吗？", "思考为什么 JSON 适合作为程序自己的持久化格式，而 TSV 更适合查看和交换。若备注里包含制表符、引号或换行，为什么不应该自己简单地用 split() 拆分每一行？")
    ]
);

section.outcomes = [
    "能够使用 datetime.date、strptime() 和 strftime() 处理日期输入、校验与格式化",
    "能够使用 strip()、split() 和 casefold() 清理分类名称并实现不区分大小写的备注搜索",
    "能够使用 csv 模块读写制表符分隔的文本文件",
    "能够在导入前校验所有记录，并在全部成功后再合并到账本",
    "能够兼容缺少日期字段的旧 JSON 记录，并为新功能编写自动化测试"
];

section.content.push(
    checklist([
        "我能区分日期的存储格式和显示格式",
        "我能校验日期字符串是否真实有效",
        "我能按备注关键词搜索记录且不区分英文大小写",
        "我能清理分类名称中的首尾和连续空白",
        "我能将账本导出为 TSV 文本并重新导入",
        "我能解释为什么导入时必须先校验全部记录",
        "我能让升级后的程序继续读取第四章的旧 JSON 文件"
    ])
);

export const py_05_08 = section;
export default section;
