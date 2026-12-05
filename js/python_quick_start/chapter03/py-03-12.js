/* 第三章综合实践：把参数校验、函数拆分、异常处理和测试组合起来。 */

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
    "py-03-12",
    "综合实践：命令行收支记录器",
    "独立完成一个小型程序，把输入校验、函数拆分、异常处理和单元测试串联起来。",
    [
        paragraph("前面我们分别学习了函数参数、返回值、作用域、异常处理和测试。本节不再孤立地练习某一个语法点，而是完成一个可以实际运行的小项目：命令行收支记录器。用户可以连续录入收入和支出，查看记录，并统计收入、支出与结余。"),
        heading("先明确程序要解决什么问题"),
        paragraph("程序暂时不保存到文件，数据保存在运行期间的列表中。这样我们可以把注意力集中在程序结构上。项目需要支持：录入一笔收入或支出、校验金额和类型、查看全部记录、汇总收入支出与结余、处理用户输入错误，以及在用户选择退出时正常结束。"),
        concepts([
            "数据层：用列表保存每一笔记录，每笔记录用字典表示",
            "校验层：检查交易类型、金额和必填信息",
            "业务层：添加记录、计算汇总数据",
            "展示层：把记录和统计结果整理为可读文本",
            "交互层：显示菜单、读取输入并调用业务函数",
            "测试层：不依赖 input()，直接测试可以独立调用的函数"
        ]),
        heading("第一步：设计数据结构和参数校验"),
        paragraph("先约定一笔记录的数据结构。type 只能是 income 或 expense；amount 必须是大于 0 的数字；category 和 note 使用字符串。校验函数不负责读取用户输入，只负责检查传入的数据是否有效。"),
        code(`import math\n\n\ndef validate_transaction(kind, amount, category):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    if not category.strip():
        raise ValueError("分类不能为空")


def create_transaction(kind, amount, category, note=""):
    validate_transaction(kind, amount, category)

    return {
        "type": kind,
        "amount": amount,
        "category": category.strip(),
        "note": note.strip()
    }


transaction = create_transaction(
    "expense",
    35.5,
    "餐饮",
    "午餐"
)

print(transaction)`, "先校验，再创建记录"),
        paragraph("这里使用 ValueError 表示调用者提供的数据不符合函数要求。create_transaction() 先调用校验函数，通过后才创建字典。这样无论数据来自键盘、文件还是其他函数，都可以复用同一套规则。"),
        heading("第二步：把业务计算拆成独立函数"),
        code(`def add_transaction(records, transaction):
    records.append(transaction)


def calculate_summary(records):
    income = 0
    expense = 0

    for item in records:
        if item["type"] == "income":
            income += item["amount"]
        else:
            expense += item["amount"]

    return {
        "income": income,
        "expense": expense,
        "balance": income - expense
    }


records = []

add_transaction(
    records,
    create_transaction("income", 5000, "工资")
)

add_transaction(
    records,
    create_transaction("expense", 35, "餐饮")
)

print(calculate_summary(records))`, "业务函数只处理数据"),
        paragraph("add_transaction() 负责把记录加入列表；calculate_summary() 负责计算汇总结果。它们不显示菜单、不读取键盘，也不打印报告，因此可以在其他程序中复用，也容易单独测试。"),
        heading("第三步：处理用户输入中的异常"),
        paragraph("input() 返回的始终是字符串。用户输入金额时，可能输入 35.5，也可能输入 abc、空字符串或负数。转换数字时要捕获 ValueError；转换成功后，还要继续检查金额是否大于 0。异常处理应该放在能够决定如何回应用户的交互层，而不是让每个业务函数都负责打印错误。"),
        code(`def read_amount():
    while True:
        raw = input("金额：").strip()

        try:
            amount = float(raw)
        except ValueError:
            print("请输入有效数字，例如 35 或 35.5")
            continue

        if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
            print("金额必须大于 0")
            continue

        return amount


amount = read_amount()
print("录入金额：", amount)`, "把输入错误留在输入函数中处理"),
        note("异常处理的边界", "try 代码块尽量只包围可能发生预期异常的语句。不要用 except Exception: 把所有错误都吞掉，否则真正的程序缺陷也会被隐藏。对于金额转换，捕获 ValueError 就足够了。"),
        heading("第四步：编写展示函数和交互主流程"),
        code(`def format_transaction(transaction, index):
    kind_text = "收入" if transaction["type"] == "income" else "支出"
    return (
        f"{index}. {kind_text} | "
        f"{transaction['category']} | "
        f"{transaction['amount']:.2f} | "
        f"{transaction['note']}"
    )


def print_records(records):
    if not records:
        print("暂时没有记录")
        return

    for index, item in enumerate(records, start=1):
        print(format_transaction(item, index))


def print_summary(records):
    summary = calculate_summary(records)

    print(f"总收入：{summary['income']:.2f}")
    print(f"总支出：{summary['expense']:.2f}")
    print(f"当前结余：{summary['balance']:.2f}")`, "把数据转换成适合阅读的文本"),
        paragraph("展示函数接收已经准备好的数据，只负责格式化和输出。主流程则负责显示菜单、决定调用哪个函数。这样即使以后把命令行界面换成网页界面，数据校验和统计函数也不需要重写。"),
        heading("第五步：测试核心函数"),
        paragraph("测试时不应该依赖真实键盘输入。我们直接向函数传入数据，检查返回值是否符合预期；对于无效数据，使用 assertRaises 检查函数是否抛出指定异常。Python 标准库 unittest 可以完成这些工作，不需要安装第三方包。"),
        code(`import unittest


class TransactionTests(unittest.TestCase):
    def test_create_income(self):
        item = create_transaction("income", 100, "工资")

        self.assertEqual(item["type"], "income")
        self.assertEqual(item["amount"], 100)
        self.assertEqual(item["category"], "工资")

    def test_reject_invalid_kind(self):
        with self.assertRaises(ValueError):
            create_transaction("transfer", 100, "其他")

    def test_reject_non_positive_amount(self):
        with self.assertRaises(ValueError):
            create_transaction("expense", 0, "餐饮")

    def test_calculate_summary(self):
        records = [
            create_transaction("income", 5000, "工资"),
            create_transaction("expense", 35, "餐饮"),
            create_transaction("expense", 15, "交通")
        ]

        summary = calculate_summary(records)

        self.assertEqual(summary["income"], 5000)
        self.assertEqual(summary["expense"], 50)
        self.assertEqual(summary["balance"], 4950)


if __name__ == "__main__":
    unittest.main()`, "用 unittest 验证正常情况和异常情况"),
        paragraph("上面的测试假设业务函数已经定义在同一个文件中。正式项目中，通常会把业务代码和测试代码分开放置；本节先用一个文件理解测试思路。运行测试后，每个 test_ 开头的方法都会独立执行。"),
        heading("第六步：组合成完整程序"),
        paragraph("现在把前面的函数组合起来。主流程只处理菜单和用户交互；业务规则仍然由独立函数负责。请把下面代码保存为 expense_tracker.py 后运行。输入错误会提示并重新询问，业务校验失败会显示原因，用户选择 0 则退出程序。"),
        code(`import math\n\n\ndef validate_transaction(kind, amount, category):
    if kind not in ("income", "expense"):
        raise ValueError("类型必须是 income 或 expense")

    if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
        raise ValueError("金额必须是有限的正数")

    if not category.strip():
        raise ValueError("分类不能为空")


def create_transaction(kind, amount, category, note=""):
    validate_transaction(kind, amount, category)

    return {
        "type": kind,
        "amount": amount,
        "category": category.strip(),
        "note": note.strip()
    }


def add_transaction(records, transaction):
    records.append(transaction)


def calculate_summary(records):
    income = 0.0
    expense = 0.0

    for item in records:
        if item["type"] == "income":
            income += item["amount"]
        else:
            expense += item["amount"]

    return {
        "income": income,
        "expense": expense,
        "balance": income - expense
    }


def read_amount():
    while True:
        raw = input("金额：").strip()

        try:
            amount = float(raw)
        except ValueError:
            print("输入无效，请输入数字。")
            continue

        if (
        isinstance(amount, bool)
        or not isinstance(amount, (int, float))
        or not math.isfinite(amount)
        or amount <= 0
    ):
            print("金额必须是有限的正数。")
            continue

        return amount


def read_transaction(records, kind):
    amount = read_amount()
    category = input("分类：").strip()
    note_text = input("备注（可留空）：").strip()

    transaction = create_transaction(
        kind,
        amount,
        category,
        note_text
    )

    add_transaction(records, transaction)
    print("记录已添加。")


def print_records(records):
    if not records:
        print("暂时没有记录。")
        return

    print("\\n记录列表")
    for index, item in enumerate(records, start=1):
        kind_text = "收入" if item["type"] == "income" else "支出"
        print(
            f"{index}. {kind_text} | "
            f"{item['category']} | "
            f"{item['amount']:.2f} | "
            f"{item['note']}"
        )


def print_summary(records):
    summary = calculate_summary(records)

    print("\\n收支汇总")
    print(f"总收入：{summary['income']:.2f}")
    print(f"总支出：{summary['expense']:.2f}")
    print(f"当前结余：{summary['balance']:.2f}")


def main():
    records = []

    while True:
        print("\\n===== 收支记录器 =====")
        print("1. 添加收入")
        print("2. 添加支出")
        print("3. 查看全部记录")
        print("4. 查看收支汇总")
        print("0. 退出")

        choice = input("请选择：").strip()

        try:
            if choice == "1":
                read_transaction(records, "income")

            elif choice == "2":
                read_transaction(records, "expense")

            elif choice == "3":
                print_records(records)

            elif choice == "4":
                print_summary(records)

            elif choice == "0":
                print("程序已退出。")
                break

            else:
                print("没有这个选项，请重新选择。")

        except ValueError as error:
            print(f"录入失败：{error}")


if __name__ == "__main__":
    main()`, "完整项目：expense_tracker.py"),
        note("关于换行字符串", "代码中的 \\n 是字符串里的换行转义符，运行时会输出一个空行，用于分隔菜单和报告。"),
        heading("第七步：为完整项目补充自动化测试"),
        paragraph("测试代码可以放在同目录的 test_expense_tracker.py 中。为了让测试文件能够导入业务函数，实际项目可以把上面的业务函数放在 expense_tracker.py 中；交互入口保留在 if __name__ == '__main__' 条件下，这样导入模块时不会启动菜单。"),
        code(`import unittest

from expense_tracker import (
    create_transaction,
    calculate_summary
)


class ExpenseTrackerTests(unittest.TestCase):
    def test_income_and_expense_summary(self):
        records = [
            create_transaction("income", 3200, "工资"),
            create_transaction("expense", 120, "餐饮"),
            create_transaction("expense", 80, "交通")
        ]

        result = calculate_summary(records)

        self.assertEqual(result["income"], 3200)
        self.assertEqual(result["expense"], 200)
        self.assertEqual(result["balance"], 3000)

    def test_empty_records(self):
        result = calculate_summary([])

        self.assertEqual(result["income"], 0)
        self.assertEqual(result["expense"], 0)
        self.assertEqual(result["balance"], 0)

    def test_invalid_amount(self):
        with self.assertRaises(ValueError):
            create_transaction("expense", -10, "餐饮")

    def test_non_finite_and_non_numeric_amount(self):\n        with self.assertRaises(ValueError):\n            create_transaction("expense", float("nan"), "餐饮")\n\n        with self.assertRaises(ValueError):\n            create_transaction("expense", "十元", "餐饮")\n\n    def test_empty_category(self):
        with self.assertRaises(ValueError):
            create_transaction("income", 100, "   ")


if __name__ == "__main__":
    unittest.main()`, "独立测试文件：test_expense_tracker.py"),
        paragraph("在项目目录运行 python -m unittest -v，unittest 会发现并执行测试。测试覆盖了正常收支、空记录、负数金额和空分类。每次修改业务逻辑后重新运行测试，可以更早发现回归问题。"),
        concepts([
            "参数校验要在数据进入业务流程时完成，不能只依赖界面提示",
            "使用 ValueError 表示调用者传入了不符合约定的数据",
            "输入转换处捕获 ValueError，并给用户可理解的提示",
            "函数按职责拆分，主流程只负责协调调用顺序",
            "业务函数尽量不依赖 input()，从而可以独立测试",
            "unittest 可以检查正常结果，也可以检查预期异常",
            "if __name__ == '__main__' 可以避免导入模块时启动交互程序"
        ]),
        callout("这才是完整的函数实践", "重点不是把所有代码塞进一个 main()，而是明确每个函数的责任：校验数据、创建记录、计算统计、读取输入、展示结果、组织流程。函数之间通过参数和返回值协作。"),
        practice("练习 47：增加分类统计", "新增 calculate_category_summary(records)，返回每个分类的支出总额。只统计 expense 类型，使用字典累加，并为没有支出的记录列表返回空字典。", `def calculate_category_summary(records):
    result = {}

    for item in records:
        if item["type"] != "expense":
            continue

        category = item["category"]
        result[category] = result.get(category, 0) + item["amount"]

    return result


records = [
    create_transaction("expense", 30, "餐饮"),
    create_transaction("expense", 20, "交通"),
    create_transaction("expense", 15, "餐饮"),
    create_transaction("income", 100, "工资")
]

assert calculate_category_summary(records) == {
    "餐饮": 45,
    "交通": 20
}
assert calculate_category_summary([]) == {}`),
        practice("练习 48：增加测试覆盖", "为 calculate_category_summary() 编写至少三个测试：多个分类、同一分类多笔支出、空记录列表。再考虑收入记录是否应该影响分类支出统计。", `def test_category_summary():
    records = [
        create_transaction("expense", 30, "餐饮"),
        create_transaction("expense", 20, "交通"),
        create_transaction("expense", 15, "餐饮"),
        create_transaction("income", 100, "工资")
    ]

    assert calculate_category_summary(records) == {
        "餐饮": 45,
        "交通": 20
    }
    assert calculate_category_summary([]) == {}


test_category_summary()
print("分类统计测试通过")`),
        thinking("项目复盘", "如果以后要把记录保存到 JSON 文件，哪些函数需要修改？哪些函数可以保持不变？试着把“保存和读取数据”设计成独立函数，而不要把文件操作直接塞进 calculate_summary()。")
    ]
);

section.outcomes = [
    "能够把一个稍完整的需求拆分为输入、校验、业务、展示和主流程函数",
    "能够使用 ValueError 拒绝无效参数，并在交互层捕获和处理预期异常",
    "能够使用 unittest 测试正常结果、边界情况和预期异常",
    "能够独立运行并扩展一个命令行收支记录器"
];

section.content.push(
    checklist([
        "我能解释每个函数的职责和输入输出",
        "我会在业务函数中校验关键参数",
        "我能区分输入转换错误与业务规则错误",
        "我会使用 try / except 处理预期异常",
        "我能使用 unittest 编写独立测试",
        "我能测试正常输入、空数据和无效输入",
        "我能通过 main() 组织程序，而不是把所有逻辑写在循环里"
    ])
);

export const py_03_12 = section;
export default section;
