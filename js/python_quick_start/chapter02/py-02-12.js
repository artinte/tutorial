/* PYTHON QUICK START · 第 02 章 · py-02-12 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-12",
    "match / case：结构化模式匹配",
    "理解 Python 3.10 引入的结构化模式匹配，掌握固定值、多个备选值、通配符、序列结构和守卫条件，并明确它与 if / elif 的边界。",
    [
    {
        "type": "paragraph",
        "text": "if / elif 能表达几乎所有条件判断。但当任务是根据一个对象的形状或固定选项选择处理方式时，连续比较可能显得冗长。Python 3.10 引入 match / case 结构化模式匹配，允许程序按值或数据结构的模式进行分支。"
    },
    {
        "type": "note",
        "title": "版本要求",
        "content": "match / case 从 Python 3.10 开始支持。若运行环境为 Python 3.9 或更早版本，应改用 if / elif / else。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "match / case 的基本结构"
    },
    {
        "type": "code",
        "content": "command = \"start\"\n\nmatch command:\n    case \"start\":\n        print(\"启动程序\")\n    case \"pause\":\n        print(\"暂停程序\")\n    case \"stop\":\n        print(\"停止程序\")\n    case _:\n        print(\"未知命令\")",
        "title": "根据固定命令匹配",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "match 后面是待匹配的对象；每个 case 后面是一个模式。Python 从上到下尝试模式，找到第一个匹配项后执行对应代码块，然后结束整个 match 结构。case _ 是通配模式，匹配任何值，通常作为最后的默认分支。"
    },
    {
        "type": "heading",
        "text": "匹配多个固定值"
    },
    {
        "type": "paragraph",
        "text": "使用竖线 | 可以在同一个 case 中列出多个备选模式。只要其中一个值匹配，就会执行这个分支。这里的 | 是模式中的“或”，不是把值做按位运算。"
    },
    {
        "type": "code",
        "content": "status = 503\n\nmatch status:\n    case 200 | 201 | 204:\n        print(\"请求成功\")\n    case 400 | 401 | 403:\n        print(\"请求或权限问题\")\n    case 404:\n        print(\"资源不存在\")\n    case 500 | 502 | 503:\n        print(\"服务器暂时不可用\")\n    case _:\n        print(\"其他状态\")",
        "title": "把相关状态码归入同一分支",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "通配符 _ 与变量捕获"
    },
    {
        "type": "paragraph",
        "text": "_ 表示接受任意值但不关心它是什么。与之不同，普通名称可以捕获匹配到的值并绑定到变量。需要注意：case name 并不是判断对象是否等于字符串 \"name\"，它通常表示捕获任意值到变量 name。"
    },
    {
        "type": "code",
        "content": "result = (\"ok\", 200)\n\nmatch result:\n    case (\"ok\", code):\n        print(\"成功，状态码：\", code)\n    case (\"error\", message):\n        print(\"失败原因：\", message)\n    case _:\n        print(\"未知结果结构\")",
        "title": "匹配时捕获数据",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "如果需要匹配一个普通字符串常量，应写成带引号的字符串模式；不要把普通变量名误认为常量比较。Python 的模式匹配语法具有捕获变量的含义，这是初学者容易混淆的地方。"
    },
    {
        "type": "heading",
        "text": "序列模式：匹配元组和列表结构"
    },
    {
        "type": "paragraph",
        "text": "模式匹配不仅能判断一个值，还能检查序列的结构。例如坐标可以按 (0, 0)、(0, y)、(x, 0) 和 (x, y) 分别处理。具体模式应放在一般模式之前，否则一般模式可能先捕获所有情况。"
    },
    {
        "type": "code",
        "content": "point = (0, 5)\n\nmatch point:\n    case (0, 0):\n        print(\"原点\")\n    case (0, y):\n        print(\"位于 y 轴，y =\", y)\n    case (x, 0):\n        print(\"位于 x 轴，x =\", x)\n    case (x, y):\n        print(\"普通坐标：\", x, y)\n    case _:\n        print(\"不是有效坐标结构\")",
        "title": "根据坐标结构分支",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "序列模式要求结构和长度符合模式。对于包含多个元素的序列，可以使用 *rest 捕获剩余部分；这在解析命令参数、记录字段和简单消息结构时很有用。"
    },
    {
        "type": "code",
        "content": "record = (\"Alice\", 20, \"Beijing\", \"Python\")\n\nmatch record:\n    case (name, age, *details):\n        print(\"姓名：\", name)\n        print(\"年龄：\", age)\n        print(\"其他信息：\", details)",
        "title": "使用 * 捕获剩余元素",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "守卫条件：模式匹配成功后再增加判断"
    },
    {
        "type": "paragraph",
        "text": "case 模式后面可以使用 if 添加守卫条件（guard）。首先要匹配模式，然后再检查守卫条件；两者都成立时才执行分支。守卫适合模式本身无法表达的额外业务条件。"
    },
    {
        "type": "code",
        "content": "point = (8, 3)\n\nmatch point:\n    case (x, y) if x == y:\n        print(\"位于 y = x 直线上\")\n    case (x, y) if x > y:\n        print(\"位于直线上方\")\n    case (x, y):\n        print(\"位于直线下方\")",
        "title": "模式与守卫组合",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "匹配字典结构"
    },
    {
        "type": "paragraph",
        "text": "字典模式可以检查指定键是否存在，并把对应值捕获到变量。额外键通常不会导致模式失败，因此它适合处理字段较多、但只关心部分字段的数据记录。"
    },
    {
        "type": "code",
        "content": "event = {\n    \"type\": \"login\",\n    \"user\": \"alice\",\n    \"source\": \"web\"\n}\n\nmatch event:\n    case {\"type\": \"login\", \"user\": username}:\n        print(username, \"登录成功\")\n    case {\"type\": \"payment\", \"amount\": amount}:\n        print(\"收到付款：\", amount)\n    case _:\n        print(\"其他事件\")",
        "title": "按字典中的关键字段分支",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "match 与 if / elif 如何选择"
    },
    {
        "type": "paragraph",
        "text": "match 擅长固定值、结构形状和模式分组；if / elif 擅长范围判断、任意布尔表达式和复杂业务条件。不要为了使用新语法而把简单范围判断改写成复杂模式。"
    },
    {
        "type": "code",
        "content": "score = 86\n\n# 范围判断：if / elif 更直观\nif score >= 90:\n    level = \"A\"\nelif score >= 80:\n    level = \"B\"\nelif score >= 60:\n    level = \"C\"\nelse:\n    level = \"D\"\n\n# 固定命令：match 更适合\ncommand = \"save\"\nmatch command:\n    case \"open\": action = \"打开\"\n    case \"save\": action = \"保存\"\n    case \"close\": action = \"关闭\"\n    case _: action = \"未知操作\"\n\nprint(level, action)",
        "title": "两种语法各自擅长的任务",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "常见错误与调试"
    },
    {
        "type": "list",
        "items": [
            "忘记 Python 版本要求，在 3.9 环境中使用 match。",
            "把 case name 当作字符串常量判断，实际却捕获了任意值。",
            "把 case _ 放在前面，导致后续分支没有机会执行。",
            "先写宽泛结构，再写具体结构，造成具体分支被遮蔽。",
            "误以为 match 会像多个独立 if 一样执行所有匹配分支；实际上只执行第一个匹配分支。"
        ],
        "ordered": false
    },
    {
        "type": "practice",
        "title": "练习：实现命令解析器",
        "description": "使用 match / case 处理 \"create\"、\"list\"、\"delete\"、\"quit\" 四种命令。再处理一个形如 (\"move\", x, y) 的元组命令，捕获坐标并输出。未知命令统一提示。",
        "starterCode": "command = (\"move\", 10, 20)\n\n# 使用 match / case 解析命令\n"
    },
    {
        "type": "thinking",
        "title": "什么情况下不应该使用 match？",
        "description": "如果判断规则是“金额大于 200 且用户为会员”，或者“分数处于 60 到 80 之间”，使用 match 会不会更清晰？试着分别写出 match 和 if 版本，比较可读性。"
    },
    {
        "type": "checklist",
        "items": [
            "能读懂 match / case 的执行顺序。",
            "知道 _ 是通配模式。",
            "区分固定值模式与变量捕获。",
            "能匹配元组、列表和字典结构。",
            "能使用 if 守卫增加条件。",
            "能判断 match 与 if / elif 的适用边界。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够使用 match / case 匹配固定值、多个备选值和通配模式。",
    "能够使用序列模式、字典模式和守卫条件匹配结构化数据。",
    "能够判断 match / case 与 if / elif 的适用场景，并识别版本要求和常见匹配错误。"
];

export const py_02_12 = section;

export default section;
