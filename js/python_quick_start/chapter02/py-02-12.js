/* PYTHON QUICK START · 第 02 章 · py-02-12 */
import {
    lesson, paragraph, heading, code, practice,
    thinking, note, concepts, checklist
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-12",
    "match / case：结构化多分支判断",
    "认识 Python 3.10 引入的 match / case，使用它处理固定选项和结构化数据，并理解它与 if / elif 的适用边界。",
    [
        paragraph("if / elif 非常灵活，几乎所有条件判断都能用它表达。但当程序需要根据一个值匹配很多固定选项时，连续写多个 == 判断可能显得重复。Python 3.10 引入了 match / case，为这类场景提供了更结构化的写法。"),
        note("版本要求", "match / case 从 Python 3.10 开始支持。如果运行环境是 Python 3.9 或更早版本，请使用 if / elif / else 实现相同逻辑。"),
        heading("根据固定命令选择操作"),
        code("command = 'start'\n\nmatch command:\n    case 'start':\n        print('启动程序')\n    case 'stop':\n        print('停止程序')\n    case 'pause':\n        print('暂停程序')\n    case _:\n        print('未知命令')", "match / case 基本结构"),
        paragraph("match 后面给出要检查的对象，case 逐个提供匹配模式。第一个匹配成功的 case 会执行；下划线 _ 是通配模式，表示前面都没有匹配时接受任意值。它通常放在最后作为默认分支。"),
        heading("一个 case 匹配多个固定值"),
        code("status = 404\n\nmatch status:\n    case 200 | 201:\n        print('请求成功')\n    case 400 | 401 | 403:\n        print('客户端请求或权限问题')\n    case 404:\n        print('资源不存在')\n    case 500 | 502 | 503:\n        print('服务器暂时不可用')\n    case _:\n        print('其他状态')", "使用 | 匹配多个备选值"),
        paragraph("case 200 | 201 表示匹配 200 或 201，而不是逻辑运算符 and。多个备选模式可以让相关情况放在同一分支里，避免重复编写相同处理代码。"),
        heading("match 与 if 的区别"),
        code("score = 86\n\n# 区间和复杂条件：if 更直接\nif score >= 90:\n    level = 'A'\nelif score >= 80:\n    level = 'B'\nelif score >= 60:\n    level = 'C'\nelse:\n    level = 'F'\n\nprint(level)", "范围判断仍然优先考虑 if / elif"),
        paragraph("match / case 主要用于匹配结构和固定模式，不是 if / elif 的全面替代品。像成绩区间、年龄范围、多个变量之间的逻辑关系，使用 if 往往更自然。不要为了使用新语法而把简单判断变复杂。"),
        heading("匹配简单的数据结构"),
        code("point = (0, 5)\n\nmatch point:\n    case (0, 0):\n        print('原点')\n    case (0, y):\n        print('位于 y 轴，y =', y)\n    case (x, 0):\n        print('位于 x 轴，x =', x)\n    case (x, y):\n        print('普通坐标：', x, y)", "按元组结构匹配"),
        paragraph("这里的 (0, y) 不只是检查元组是否等于某个固定值，还会在结构匹配成功时把对应位置的值绑定到变量 y。case 的顺序同样重要：更具体的模式应放在更一般的模式之前，否则一般模式可能先匹配，后面的分支就没有机会执行。"),
        heading("把菜单命令写得更清楚"),
        code("action = 'export'\n\nmatch action:\n    case 'new':\n        message = '创建新项目'\n    case 'open':\n        message = '打开已有项目'\n    case 'save':\n        message = '保存当前项目'\n    case 'export':\n        message = '导出项目文件'\n    case 'quit':\n        message = '退出程序'\n    case _:\n        message = '不支持的操作'\n\nprint(message)", "菜单命令分发"),
        concepts([
            "match 检查一个对象，case 提供匹配模式",
            "第一个匹配成功的 case 执行",
            "_ 是通配模式，通常作为默认分支",
            "case 200 | 201 可以匹配多个备选值",
            "结构模式可以匹配元组等数据结构并绑定变量",
            "match / case 需要 Python 3.10 或更高版本",
            "范围和复杂布尔条件通常仍然适合 if / elif"
        ]),
        practice("练习 1：星期名称", "给定 1 到 7 的数字，使用 match / case 输出星期名称；其他数字输出无效提示。", "day = 3\n\n# 在这里完成 match / case\n"),
        practice("练习 2：简单计算器", "给定运算符 '+'、'-'、'*'、'/'，使用 match / case 选择运算。除数为 0 时要单独处理。", "operator = '/'\na = 12\nb = 0\n\n# 在这里完成 match / case\n"),
        practice("练习 3：坐标分类", "给定一个二元组 (x, y)，使用结构模式判断它是原点、x 轴上的点、y 轴上的点还是普通点。", "point = (0, 8)\n\n# 在这里完成 match / case\n"),
        checklist([
            "知道 match / case 的最低 Python 版本要求",
            "能用 case 匹配固定选项",
            "能用 _ 处理未匹配的情况",
            "能用 | 将多个固定模式放进同一分支",
            "知道范围判断何时应该继续使用 if / elif"
        ]),
        thinking("想一想", "如果把 case (x, y) 放到 case (0, y) 前面，会发生什么？为什么更宽泛的模式通常应该放在后面？")
    ]
);
section.objectives = [
    "能够说明 match / case 的基本语法与 Python 3.10 及以上版本要求，并使用 case 匹配固定值和多个备选值。",
    "能够使用通配模式 _ 处理未匹配情况，理解模式匹配的顺序，并通过元组等结构模式提取数据。",
    "能够根据问题类型选择 match / case 或 if / elif：固定选项优先考虑 match，范围判断和复杂布尔条件通常使用 if / elif。"
];

section.outcomes = ["能够使用 match / case 处理固定选项和简单结构模式，并判断何时应继续使用 if / elif。"];
export const py_02_12 = section;
export default section;
