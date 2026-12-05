/* PYTHON QUICK START · 第 02 章 · py-02-01 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-01",
    "比较运算与布尔逻辑",
    "从比较表达式出发，理解 bool、比较运算符、逻辑组合、短路求值和真值测试，建立可靠的条件判断基础。",
    [
    {
        "type": "paragraph",
        "text": "程序需要判断用户是否登录、库存是否充足、成绩是否及格、订单是否满足优惠条件。判断不是一句自然语言，而是一个可以执行的表达式。Python 会计算这个表达式，并得到 True 或 False。"
    },
    {
        "type": "heading",
        "text": "布尔值：判断表达式的结果"
    },
    {
        "type": "paragraph",
        "text": "bool 是 Python 的内置类型，只有两个值：True 和 False。首字母必须大写。True 不是字符串 \"True\"，False 也不是字符串 \"False\"；前者是逻辑值，后者是文本。比较表达式的结果通常就是布尔值。"
    },
    {
        "type": "code",
        "content": "age = 20\nis_adult = age >= 18\n\nprint(is_adult)\nprint(type(is_adult))\n\n# True\n# <class 'bool'>",
        "title": "把判断结果保存到变量",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "保存布尔结果有两个好处：第一，可以给复杂判断起一个有意义的名字；第二，可以在多个位置复用判断结果。变量名通常使用 is_、has_、can_ 等前缀，例如 is_logged_in、has_stock、can_purchase。"
    },
    {
        "type": "heading",
        "text": "比较运算符与边界"
    },
    {
        "type": "paragraph",
        "text": "比较运算符比较两个值，产生 True 或 False。常用运算符包括 ==（相等）、!=（不相等）、>、<、>=、<=。特别注意：= 是赋值，== 才是比较。"
    },
    {
        "type": "code",
        "content": "price = 128\nbudget = 150\n\nprint(price == budget)  # False\nprint(price != budget)  # True\nprint(price < budget)   # True\nprint(price <= budget)  # True\nprint(price > budget)   # False\nprint(price >= budget)  # False",
        "title": "比较运算符的结果",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "边界判断经常出错。例如“满 100 元可免运费”应写成 total >= 100，而不是 total > 100。前者包含 100，后者不包含 100。写规则时先用自然语言明确是否包含边界，再选择 > 或 >=。"
    },
    {
        "type": "code",
        "content": "score = 60\n\nprint(score >= 60)  # True：60 分及格\nprint(score > 60)   # False：严格高于 60 才成立\n\nage = 18\nprint(18 <= age <= 60)  # True：年龄在闭区间内",
        "title": "链式比较表达区间",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "and、or、not：组合条件"
    },
    {
        "type": "paragraph",
        "text": "and 表示所有条件都成立时整体才成立；or 表示至少一个条件成立；not 对结果取反。它们连接的是表达式，不是简单地把中文“并且”“或者”机械翻译。"
    },
    {
        "type": "code",
        "content": "age = 22\nhas_ticket = True\n\ncan_enter = age >= 18 and has_ticket\ncan_get_discount = age < 12 or age >= 65\nis_guest = not has_ticket\n\nprint(can_enter)          # True\nprint(can_get_discount)   # False\nprint(is_guest)           # False",
        "title": "组合三个基本逻辑运算",
        "language": "python"
    },
    {
        "type": "concepts",
        "items": [
            "A and B：A、B 都为真，结果才为真",
            "A or B：A、B 至少一个为真，结果就为真",
            "not A：把 A 的真假反转",
            "括号可以明确复杂表达式的分组，降低阅读成本"
        ],
        "ordered": false
    },
    {
        "type": "heading",
        "text": "优先级与括号"
    },
    {
        "type": "paragraph",
        "text": "not 的优先级高于 and，and 高于 or。复杂条件即使可以依赖优先级运行，也建议使用括号表达业务规则。括号不是多余的装饰，而是把规则分组，让代码更容易审查。"
    },
    {
        "type": "code",
        "content": "is_member = True\namount = 180\nis_special_item = False\n\n# 会员且金额达到门槛，或者购买了指定商品\neligible = (is_member and amount >= 200) or is_special_item\nprint(eligible)  # False\n\n# 如果规则是会员身份必须同时满足其中一个条件\neligible = is_member and (amount >= 200 or is_special_item)\nprint(eligible)  # True",
        "title": "括号改变业务规则的含义",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "短路求值：后面的表达式不一定执行"
    },
    {
        "type": "paragraph",
        "text": "and 在左侧为 False 时已经可以确定整体为 False，因此不会再计算右侧；or 在左侧为 True 时已经可以确定整体为 True，也不会再计算右侧。这种提前停止叫短路求值。它既能提升效率，也能帮助避免对无效对象执行操作。"
    },
    {
        "type": "code",
        "content": "text = None\n\nif text is not None and len(text) > 0:\n    print(\"有内容\")\nelse:\n    print(\"没有内容\")\n\n# 左侧为 False 时，len(text) 不会执行，因此不会触发 TypeError",
        "title": "利用短路保护后续操作",
        "language": "python"
    },
    {
        "type": "note",
        "title": "不要把短路当成隐藏副作用的技巧",
        "content": "条件表达式右侧最好只负责判断，不要依赖它完成重要的赋值、写文件或修改数据。让判断保持清晰，副作用放在明确的代码语句中。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "真值测试：不一定非要写 == True"
    },
    {
        "type": "paragraph",
        "text": "Python 中很多对象都可以被当作条件判断。0、0.0、空字符串、空列表、空元组、空字典、None 等通常是假值；非空容器和非零数字通常是真值。使用 if items: 通常比 if len(items) > 0: 更简洁。"
    },
    {
        "type": "code",
        "content": "names = []\nmessage = \"Python\"\ncount = 0\n\nif names:\n    print(\"列表有成员\")\nelse:\n    print(\"列表为空\")\n\nif message:\n    print(\"消息不为空\")\n\nif not count:\n    print(\"当前数量为 0\")",
        "title": "常见真值测试",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "真值测试需要结合业务含义。若 0 是一个有效值，例如库存为 0、折扣为 0、用户评分为 0，就不要用 if not value 来区分“没有提供”和“值为 0”。此时应使用 value is None 检查是否缺失。"
    },
    {
        "type": "code",
        "content": "discount = 0\n\nif discount is None:\n    print(\"没有设置折扣\")\nelse:\n    print(\"折扣值：\", discount)",
        "title": "区分 None 与 0",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "综合示例：订单是否满足优惠条件"
    },
    {
        "type": "code",
        "content": "is_member = True\nsubtotal = 268\nhas_coupon = False\n\n# 规则：会员满 200 元，或持有有效优惠券\ncan_use_offer = (is_member and subtotal >= 200) or has_coupon\n\nif can_use_offer:\n    print(\"可以享受优惠\")\nelse:\n    print(\"不满足优惠条件\")",
        "title": "把业务规则转换成布尔表达式",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "编写业务判断时，建议先列出规则，再给每个子规则命名。比如“会员且满 200 元”可以命名为 member_offer；“持有优惠券”可以命名为 coupon_offer；最后组合两个名字。复杂条件拆开以后，测试也更容易。"
    },
    {
        "type": "practice",
        "title": "练习：判断活动资格",
        "description": "给定年龄、会员身份和订单金额，分别计算是否满足普通用户资格、会员优惠资格和活动最终资格。至少测试年龄边界、金额边界、会员与非会员四种组合。",
        "starterCode": "age = 18\nis_member = False\namount = 200\n\n# 请在这里写出三个布尔判断\n"
    },
    {
        "type": "thinking",
        "title": "检查你的规则是否完整",
        "description": "如果订单金额恰好等于门槛，应该通过还是不通过？如果会员身份为 False，但持有优惠券，能否参加？如果金额是 0，它是缺失数据还是有效金额？把这些问题写成测试用例。"
    },
    {
        "type": "checklist",
        "items": [
            "能区分赋值 = 与比较 ==。",
            "能解释比较运算的结果为什么是 bool。",
            "能正确组合 and、or、not。",
            "能使用括号表达复杂业务规则。",
            "理解短路求值与真值测试。",
            "知道什么时候应该使用 is None。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够区分布尔值、比较运算和逻辑运算，并正确写出常见比较表达式。",
    "能够使用 and、or、not 组合条件，并解释括号、运算优先级和短路求值。",
    "能够使用真值测试判断字符串、数字和容器是否为空，并分析订单优惠条件。"
];

export const py_02_01 = section;

export default section;
