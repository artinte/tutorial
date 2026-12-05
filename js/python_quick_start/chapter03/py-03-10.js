/* 第三章独立小节：内容块统一使用共享构造器。 */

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
    "py-03-10",
    "文档字符串、类型注解与函数测试",
    "让函数不仅能运行，还能被理解、被检查和被验证。",
    [
        paragraph("函数写出来以后，其他人如何知道它的用途、参数要求和返回结果？又如何确认修改代码后没有破坏原来的行为？本节学习三种实用工具：文档字符串用于说明函数，类型注解用于表达数据预期，测试用于验证实际结果。"),
        heading("使用文档字符串说明函数"),
        code(`def calculate_area(width, height):
    """计算矩形面积并返回结果。

    参数：
        width: 矩形的宽
        height: 矩形的高

    返回：
        矩形的面积
    """
    return width * height


print(calculate_area(5, 3))
print(calculate_area.__doc__)`, "为函数编写 docstring"),
        paragraph("文档字符串通常放在函数定义后的第一条语句位置，使用三引号编写。它会成为函数的说明文档，可以通过 help(calculate_area) 查看。参数、返回值和异常情况较多时，更应该写清楚约定。"),
        heading("使用类型注解表达预期类型"),
        code(`def calculate_total(price: float, quantity: int) -> float:
    return price * quantity


def format_price(amount: float) -> str:
    return f"¥{amount:.2f}"


total = calculate_total(39.9, 3)
print(format_price(total))`, "参数和返回值的类型注解"),
        paragraph("price: float 表示希望 price 是浮点数，-> float 表示函数预期返回浮点数。类型注解让编辑器、静态检查工具和阅读代码的人更容易理解接口，但 Python 默认不会因为传入了不符合注解的类型就自动拒绝执行。"),
        code(`def find_user(user_id: int) -> dict | None:
    if user_id == 1:
        return {"id": 1, "name": "Alice"}

    return None


print(find_user(1))
print(find_user(99))`, "用联合类型表达可能的返回结果"),
        note("类型注解不是自动的运行时校验", "注解描述的是函数接口的预期，不等于程序已经验证输入。对于来自用户、文件或网络的数据，仍然需要编写实际的条件检查和错误处理。"),
        heading("用 assert 验证函数结果"),
        code(`def calculate_discount(price, rate):
    if price < 0:
        raise ValueError("价格不能为负数")

    if not 0 <= rate <= 1:
        raise ValueError("折扣率必须在 0 到 1 之间")

    return price * (1 - rate)


assert calculate_discount(100, 0.2) == 80
assert calculate_discount(50, 0) == 50
assert calculate_discount(50, 1) == 0

print("测试通过")`, "用断言检查预期结果"),
        paragraph("assert 后面写一个应该为真的条件。如果条件为假，Python 会抛出 AssertionError。它适合在学习和开发阶段快速检查函数行为。函数本身仍然要负责处理无效输入，例如上面用 ValueError 拒绝负价格和超出范围的折扣率。"),
        heading("为边界情况设计测试"),
        code(`def calculate_average(scores):
    if not scores:
        raise ValueError("成绩列表不能为空")

    return sum(scores) / len(scores)


assert calculate_average([80, 90, 100]) == 90
assert calculate_average([60]) == 60

try:
    calculate_average([])
except ValueError as error:
    print("捕获预期错误：", error)`, "正常情况与边界情况"),
        concepts([
            "文档字符串说明函数用途、参数、返回值和限制",
            "类型注解表达参数和返回值的预期类型",
            "类型注解默认不会自动执行运行时类型检查",
            "assert 可以快速验证开发阶段的预期结果",
            "测试要覆盖正常输入、边界输入和无效输入",
            "函数职责清楚、输入输出明确时，更容易单独测试"
        ]),
        callout("不要用 assert 代替输入校验", "assert 主要用于检查程序内部的假设，Python 在优化模式下可以移除断言。面向真实用户的参数校验，应使用 if 判断并抛出合适的异常，而不是依赖 assert。"),
        practice("练习 43：为函数添加说明和注解", "为 convert_minutes(minutes) 添加文档字符串和类型注解。函数返回小时数和剩余分钟数，例如 135 分钟返回 (2, 15)。", `def convert_minutes(minutes: int) -> tuple[int, int]:
    """把分钟数转换为小时和剩余分钟。"""
    if minutes < 0:
        raise ValueError("分钟数不能为负数")

    hours = minutes // 60
    remaining = minutes % 60
    return hours, remaining


assert convert_minutes(135) == (2, 15)
assert convert_minutes(45) == (0, 45)`),
        practice("练习 44：测试成绩函数", "编写 calculate_average(scores)，为空列表时抛出 ValueError。至少用三个 assert 测试普通列表、单个成绩和边界情况。", `def calculate_average(scores: list[float]) -> float:
    if not scores:
        raise ValueError("成绩列表不能为空")

    return sum(scores) / len(scores)


assert calculate_average([80, 90, 100]) == 90
assert calculate_average([75]) == 75

try:
    calculate_average([])
except ValueError:
    print("空列表测试通过")`),
        thinking("思考", "类型注解写着 price: float，就能保证调用者一定传入数字吗？如果不能，应该由什么机制检查不可信输入？")
    ]
);

section.outcomes = [
    "能够为函数编写用途明确的文档字符串",
    "能够使用参数和返回值类型注解表达函数接口",
    "能够使用 assert 检查正常结果，并为边界和无效输入设计测试"
];

section.content.push(
    paragraph("一个实用的函数接口至少应该让读者知道：它做什么、需要什么输入、会返回什么，以及哪些输入不被接受。文档字符串负责解释，类型注解负责表达预期，测试负责验证行为；三者不能互相替代。"),
    code(`def safe_divide(a: float, b: float) -> float:
    """计算 a 除以 b；当除数为 0 时抛出 ValueError。"""
    if b == 0:
        raise ValueError("除数不能为 0")

    return a / b


assert safe_divide(10, 2) == 5
assert safe_divide(9, 3) == 3

print(safe_divide.__doc__)`, "文档、注解与测试配合"),
    checklist([
        "函数有清楚的名称和职责",
        "文档字符串说明重要的输入与输出约定",
        "类型注解表达参数和返回值的预期",
        "正常输入有测试",
        "边界情况和无效输入有测试",
        "不把 assert 当作面向用户的输入校验"
    ])
);

export const py_03_10 = section;
export default section;
