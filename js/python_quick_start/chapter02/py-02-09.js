/* PYTHON QUICK START · 第 02 章 · py-02-09 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-09",
    "条件设计：组合规则与边界测试",
    "从会写条件进阶到能把业务规则转化为可验证的逻辑，学习条件拆分、真值表、边界测试和防止条件遗漏。",
    [
    {
        "type": "paragraph",
        "text": "真实系统中的判断通常由多条规则共同决定。优惠资格可能取决于会员身份、金额、商品类别和活动状态。直接把所有条件堆在 if 后面，容易出现逻辑错误。本节重点训练：先解释规则，再设计条件，最后用测试数据证明判断正确。"
    },
    {
        "type": "heading",
        "text": "把自然语言规则拆成原子条件"
    },
    {
        "type": "paragraph",
        "text": "假设活动规则是：普通商品订单满 200 元且用户是会员可以享受优惠；指定商品无论是否会员，只要活动仍有效就可以参加。先给每个条件起名字：is_member、amount_reached、is_special_item、campaign_active。"
    },
    {
        "type": "code",
        "content": "is_member = True\namount = 180\nis_special_item = True\ncampaign_active = True\n\namount_reached = amount >= 200\nmember_offer = is_member and amount_reached\nspecial_offer = is_special_item and campaign_active\neligible = member_offer or special_offer\n\nprint(eligible)  # True",
        "title": "拆解业务规则再组合",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "拆分后的表达式更容易阅读，也便于定位错误。如果结果不符合预期，可以分别打印每个子条件，判断问题出在会员资格、金额门槛还是活动状态，而不必面对一个很长的表达式猜测。"
    },
    {
        "type": "heading",
        "text": "用真值表理解 and 与 or"
    },
    {
        "type": "paragraph",
        "text": "当只有两个布尔条件时，可以列出四种组合。and 只有两个条件都为 True 时才为 True；or 只要至少一个条件为 True 就为 True。真值表尤其适合检查权限规则、资格规则和多个开关之间的关系。"
    },
    {
        "type": "code",
        "content": "cases = [\n    (True, True),\n    (True, False),\n    (False, True),\n    (False, False),\n]\n\nfor a, b in cases:\n    print(a, b, \"AND:\", a and b, \"OR:\", a or b)",
        "title": "枚举两个条件的全部组合",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "区分“必须同时满足”和“满足其一”"
    },
    {
        "type": "paragraph",
        "text": "中文规则中“并且”“同时”“均需”通常对应 and；“或者”“任一”“至少一个”通常对应 or。但自然语言有时存在歧义，例如“会员或订单满 200 元且使用优惠券”可能有不同解释。遇到这种情况，先写出括号分组，再和需求方确认。"
    },
    {
        "type": "code",
        "content": "is_member = True\namount = 150\nhas_coupon = False\n\n# 解释 A：会员，或者（金额达标且有券）\nrule_a = is_member or (amount >= 200 and has_coupon)\n\n# 解释 B：（会员或者金额达标）并且有券\nrule_b = (is_member or amount >= 200) and has_coupon\n\nprint(rule_a)  # True\nprint(rule_b)  # False",
        "title": "括号体现业务规则的不同解释",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "边界测试：重点检查临界值"
    },
    {
        "type": "paragraph",
        "text": "边界测试不是随机挑几个数字，而是围绕规则临界点设计用例。若门槛为 200，至少检查 199、200、201；若合法年龄是 18 到 60 岁（包含端点），至少检查 17、18、60、61。边界两侧的结果最容易暴露 > 和 >= 写错的问题。"
    },
    {
        "type": "code",
        "content": "def is_adult(age):\n    return age >= 18\n\nfor age in [17, 18, 19]:\n    print(age, is_adult(age))\n\n# 预期：17 False，18 True，19 True",
        "title": "围绕门槛测试",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "等价类测试：减少重复测试"
    },
    {
        "type": "paragraph",
        "text": "如果年龄范围很大，不必测试每一个年龄。可以把输入划分为等价类：小于 18、18 到 60、超过 60，以及无效输入。每个等价类先选一个代表值，再重点测试边界。金额、成绩、折扣率也可以使用同样方法。"
    },
    {
        "type": "code",
        "content": "def classify_age(age):\n    if not isinstance(age, int):\n        return \"年龄必须是整数\"\n    if age < 0:\n        return \"年龄不能为负数\"\n    if age < 18:\n        return \"未成年\"\n    if age <= 60:\n        return \"成年\"\n    return \"老年\"\n\nfor value in [-1, 12, 35, 70, \"18\"]:\n    print(value, classify_age(value))",
        "title": "使用代表值覆盖不同输入类别",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "避免条件重叠和遗漏"
    },
    {
        "type": "paragraph",
        "text": "条件结构有两种常见风险。重叠：同一个输入同时满足多个分支，导致后面的分支被遮蔽；遗漏：某些合法输入不满足任何预期条件，最终落入错误的默认分支。对区间判断，可以画数轴或列出区间表检查。"
    },
    {
        "type": "code",
        "content": "def grade(score):\n    if not 0 <= score <= 100:\n        return \"无效成绩\"\n    if score >= 90:\n        return \"A\"\n    if score >= 80:\n        return \"B\"\n    if score >= 70:\n        return \"C\"\n    if score >= 60:\n        return \"D\"\n    return \"F\"\n\nfor score in [-1, 0, 59, 60, 69, 70, 79, 80, 89, 90, 100, 101]:\n    print(score, grade(score))",
        "title": "分级前先验证整体有效范围",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "把条件规则写成可测试函数"
    },
    {
        "type": "paragraph",
        "text": "条件判断一旦具有业务意义，就可以封装为函数。函数让规则有名字，也方便重复调用。当前章节还没有深入学习函数的全部知识，但你已经可以使用第一章学过的 def 和 return，把判断逻辑独立出来。"
    },
    {
        "type": "code",
        "content": "def can_receive_free_shipping(amount, is_member):\n    if amount < 0:\n        return False\n    return amount >= 199 or (is_member and amount >= 99)\n\ncases = [\n    (98, False),\n    (99, True),\n    (198, False),\n    (199, False),\n]\n\nfor amount, member in cases:\n    print(amount, member, can_receive_free_shipping(amount, member))",
        "title": "规则封装与测试用例",
        "language": "python"
    },
    {
        "type": "note",
        "title": "测试用例要有预期结果",
        "content": "仅仅运行代码、看到没有报错，并不能证明判断正确。每个测试用例都应该有预期结果；如果实际结果与预期不同，说明规则实现或测试理解存在问题。",
        "variant": ""
    },
    {
        "type": "practice",
        "title": "练习：设计会员积分兑换资格",
        "description": "规则：账户必须处于启用状态；积分不少于 500；并且用户满足会员身份或参加过本月活动。请先定义四个输入，再写出最终判断。至少测试积分 499、500，以及账户关闭的情况。",
        "starterCode": "account_active = True\npoints = 500\nis_member = False\njoined_campaign = True\n\n# 写出资格判断\n"
    },
    {
        "type": "thinking",
        "title": "如何证明一个条件结构没有遗漏？",
        "description": "你能否列出输入的合法范围、非法范围、临界值和不同条件组合？如果条件很多，考虑用真值表、等价类和边界值三种方法分别检查。"
    },
    {
        "type": "checklist",
        "items": [
            "能把自然语言规则拆成简单条件。",
            "能正确使用 and、or 和括号。",
            "能用真值表检查两个布尔条件。",
            "能围绕临界值设计边界测试。",
            "能使用等价类减少重复测试。",
            "能识别条件重叠、条件遗漏和分支遮蔽。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够把自然语言业务规则拆解为独立的布尔条件。",
    "能够使用真值表、and 和 or 表达必须同时满足或满足其一的规则。",
    "能够使用边界测试和等价类测试检查条件重叠、遗漏，并将规则写成可测试函数。"
];

export const py_02_09 = section;

export default section;
