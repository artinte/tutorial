/* PYTHON QUICK START · 第 02 章 · py-02-09 */
import {
    lesson, paragraph, heading, code, practice,
    thinking, concepts, checklist
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-09",
    "条件设计：组合判断与边界测试",
    "从会写 if 进阶到会设计可靠的判断规则：拆分条件、处理区间边界、减少嵌套，并用边界测试验证每一种情况。",
    [
        paragraph("真实程序里的条件通常不是一个简单的比较。一个订单是否享受优惠，可能同时取决于会员身份、订单金额、商品类别和活动时间。写这类代码时，最重要的不是把 and、or 堆在一起，而是先把规则说清楚，再把规则转换成条件。"),
        heading("先把业务规则拆成独立问题"),
        paragraph("假设某项优惠要求用户是会员，并且订单金额达到 200 元；如果是指定商品，即使不是会员也可以参加。先写成自然语言：会员且金额达标，或者购买指定商品。再使用括号表达组合关系。"),
        code("is_member = True\namount = 230\nis_special_item = False\n\neligible = (is_member and amount >= 200) or is_special_item\nprint(eligible)", "把业务规则翻译成布尔表达式"),
        paragraph("括号不仅能改变运算顺序，也能把业务规则分组，让读代码的人看出哪些条件必须同时成立、哪些条件只需满足其一。复杂条件宁可多写几个括号，也不要依赖读者记忆运算优先级。"),
        heading("区间判断与边界值"),
        paragraph("范围判断要明确端点是否包含在内。18 到 60 岁（含 18 和 60）应写成 18 <= age <= 60。若规则是年满 18 岁但未满 60 岁，则右侧应使用小于号。符号差一个等号，边界行为就会不同。"),
        code("age = 60\n\nif 18 <= age < 60:\n    print('符合年龄范围')\nelse:\n    print('不在年龄范围内')", "链式比较表达半开区间"),
        paragraph("测试条件时，不要只测试一个普通值。对于 18 到 60 的范围，至少检查 17、18、19、59、60、61。它们分别覆盖下界之外、下界本身、范围内部、上界附近、上界本身和上界之外。"),
        heading("用卫语句减少嵌套"),
        paragraph("当某些情况应该立即结束处理时，可以先检查这些例外情况并提前返回或跳过。这样的写法常被称为卫语句（guard clause）。本例用函数展示：先排除无效输入，再处理正常情况。"),
        code("def calculate_discount(amount, is_member):\n    if amount < 0:\n        return '订单金额不能为负数'\n\n    if not is_member:\n        return '当前订单不享受会员优惠'\n\n    if amount < 200:\n        return '未达到优惠门槛'\n\n    return '可以享受会员优惠'\n\nprint(calculate_discount(260, True))", "先处理异常和不满足条件的情况"),
        paragraph("卫语句并不是把所有逻辑都改成 return。它适合函数中存在清晰的提前结束条件；如果几个分支都需要继续执行后续公共步骤，普通 if / elif / else 往往更清楚。"),
        heading("避免条件覆盖和遗漏"),
        code("score = 85\n\n# 按从高到低的顺序划分互斥区间\nif not 0 <= score <= 100:\n    level = '无效成绩'\nelif score >= 90:\n    level = 'A'\nelif score >= 80:\n    level = 'B'\nelif score >= 70:\n    level = 'C'\nelif score >= 60:\n    level = 'D'\nelse:\n    level = 'F'\n\nprint(level)", "先校验总范围，再划分等级"),
        paragraph("多个 elif 按顺序执行，第一个成立的分支会被选中。因此等级判断从高到低写，避免 95 分先被 score >= 60 捕获。还要先判断数据是否在 0 到 100 之间，否则 120 也会被误判为 A。"),
        concepts([
            "先用自然语言列出规则，再写布尔表达式",
            "and 表示所有必要条件都成立，or 表示至少一个条件成立",
            "使用括号明确复杂条件的分组",
            "用 <= 表达包含端点的范围，用 < 表达不包含端点",
            "多个有重叠可能的分支要注意判断顺序",
            "卫语句可以提前处理无效输入或例外情况"
        ]),
        practice("练习 1：运费判断", "订单满 99 元免运费；会员订单满 69 元免运费；其他情况收取 8 元运费。请写出条件并分别测试普通用户 99 元、会员 69 元和普通用户 98 元。", "amount = 98\nis_member = False\n\n# 在这里计算 shipping_fee\n"),
        practice("练习 2：年龄边界", "某活动只允许 16 至 25 岁（含两端）参加。编写判断，并测试 15、16、25、26 四个年龄。", "age = 16\n\n# 在这里完成判断\n"),
        practice("练习 3：成绩校验", "成绩必须在 0 到 100 之间。有效成绩再按 90、80、60 分划分等级；无效成绩输出明确提示。", "score = 105\n\n# 在这里完成判断\n"),
        checklist([
            "能把一句业务规则拆成独立条件",
            "能解释 and 与 or 在当前规则中的含义",
            "能正确判断区间两端是否包含",
            "能测试边界值，而不只测试普通值",
            "能识别分支顺序造成的条件覆盖问题"
        ]),
        thinking("想一想", "如果一个折扣条件写成 is_member and amount >= 200 or is_special_item，和 is_member and (amount >= 200 or is_special_item) 有什么区别？请分别找一组输入，让两种写法得到不同结果。")
    ]
);
section.objectives = [
    "能够把自然语言业务规则拆分为可读、可维护的布尔条件，并正确组合 and、or 和 not。",
    "能够设计包含端点与不包含端点的数值区间，识别条件重叠和分支顺序问题，并使用卫语句提前处理无效输入。",
    "能够为每条判断规则设计边界测试，至少检查区间下限、上限及其相邻值，验证所有分支都能按预期执行。"
];

section.outcomes = ["能够把业务规则拆解为清晰的条件表达式，并通过边界测试验证判断逻辑。"];
export const py_02_09 = section;
export default section;
