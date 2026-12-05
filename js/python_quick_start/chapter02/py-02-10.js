/* PYTHON QUICK START · 第 02 章 · py-02-10 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-10",
    "range()：控制数字范围与循环步长",
    "掌握 range 的 start、stop、step 参数，理解左闭右开、倒序、步长和空范围，减少索引与循环次数错误。",
    [
    {
        "type": "paragraph",
        "text": "for 可以遍历已有数据，也可以配合 range() 产生一系列整数。range 常用于重复固定次数、生成索引、按步长移动和倒序遍历。理解它的三个参数，就能准确控制循环范围。"
    },
    {
        "type": "heading",
        "text": "range(stop)：从 0 开始"
    },
    {
        "type": "code",
        "content": "for number in range(5):\n    print(number)\n\n# 0\n# 1\n# 2\n# 3\n# 4",
        "title": "range(5) 不包含 5",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "range(5) 表示从 0 开始，到 5 之前结束。它产生 0、1、2、3、4，一共 5 个整数。结束值 stop 不包含在结果中，这种规则称为左闭右开区间 [0, 5)。"
    },
    {
        "type": "heading",
        "text": "range(start, stop)：指定起点和终点"
    },
    {
        "type": "code",
        "content": "for number in range(3, 8):\n    print(number)\n\n# 3 4 5 6 7\n\nprint(list(range(1, 6)))\n# [1, 2, 3, 4, 5]",
        "title": "指定起点",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "range(3, 8) 从 3 开始，到 8 之前结束。若要包含 7，stop 就写 8。对于整数区间 [start, end]，常见写法是 range(start, end + 1)。range 本身是可迭代对象；使用 list(range(...)) 可以把它转换成列表以便观察内容。"
    },
    {
        "type": "heading",
        "text": "range(start, stop, step)：指定步长"
    },
    {
        "type": "code",
        "content": "print(list(range(0, 11, 2)))\n# [0, 2, 4, 6, 8, 10]\n\nprint(list(range(1, 10, 3)))\n# [1, 4, 7]",
        "title": "每次按步长前进",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "step 表示每次增加多少。正步长从小到大移动，负步长从大到小移动。step 不能为 0，否则会触发 ValueError。步长不一定能刚好抵达 stop，最后一个值只要仍在范围内就会产生。"
    },
    {
        "type": "heading",
        "text": "倒序遍历"
    },
    {
        "type": "code",
        "content": "for number in range(5, 0, -1):\n    print(number)\n\n# 5 4 3 2 1",
        "title": "使用负步长",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "倒序时，起点通常大于终点，步长使用负数。range(5, 0, -1) 包含 5，但不包含 0。若希望包含 0，应写 range(5, -1, -1)。"
    },
    {
        "type": "heading",
        "text": "range 与列表索引"
    },
    {
        "type": "paragraph",
        "text": "当确实需要修改列表中的某个位置，或者需要同时使用索引和值时，可以遍历索引。但如果只需要元素本身，直接 for item in items 通常更清楚。"
    },
    {
        "type": "code",
        "content": "names = [\"Alice\", \"Bob\", \"Chen\"]\n\nfor index in range(len(names)):\n    print(index, names[index])\n\n# 0 Alice\n# 1 Bob\n# 2 Chen",
        "title": "通过索引访问列表",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "range(len(items)) 是一种常见模式，但不要把它当成所有循环的默认写法。只处理元素时直接遍历列表；需要索引和值时使用 enumerate()，下一节会深入介绍。"
    },
    {
        "type": "heading",
        "text": "range 是可迭代对象，不是预先生成的列表"
    },
    {
        "type": "paragraph",
        "text": "range 对象保存的是起点、终点和步长等规则，不需要提前创建一大串整数。它支持迭代、成员测试、长度和索引等操作。只有在需要列表特有操作或调试查看时，才有必要显式转换为 list。"
    },
    {
        "type": "code",
        "content": "numbers = range(2, 12, 2)\n\nprint(numbers)        # range(2, 12, 2)\nprint(len(numbers))   # 5\nprint(numbers[0])     # 2\nprint(8 in numbers)   # True\nprint(list(numbers))  # [2, 4, 6, 8, 10]",
        "title": "range 对象的常见操作",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "空范围与常见边界错误"
    },
    {
        "type": "paragraph",
        "text": "如果步长方向与起止方向不一致，range 不会报错，而是产生空序列。例如 range(5, 1) 默认步长为正数，因此没有任何值。若循环体没有执行，应该检查 start、stop 和 step 的方向。"
    },
    {
        "type": "code",
        "content": "print(list(range(5, 1)))       # []\nprint(list(range(1, 5, -1)))    # []\n\n# 错误：step 不能为 0\n# list(range(1, 5, 0))",
        "title": "空范围与无效步长",
        "language": "python"
    },
    {
        "type": "heading",
        "text": "根据问题推导 range 参数"
    },
    {
        "type": "paragraph",
        "text": "写 range 前先回答三个问题：从哪里开始？在哪个值之前停止？每次移动多少？例如遍历 1 到 100 的偶数，起点 2，停止值 101，步长 2；倒数 10 到 1，起点 10，停止值 0，步长 -1。"
    },
    {
        "type": "code",
        "content": "even_numbers = list(range(2, 101, 2))\ncountdown = list(range(10, 0, -1))\n\nprint(even_numbers[:5])  # [2, 4, 6, 8, 10]\nprint(countdown)         # [10, 9, ..., 1]",
        "title": "把自然语言转成参数",
        "language": "python"
    },
    {
        "type": "practice",
        "title": "练习：生成课程编号",
        "description": "使用 range() 生成 1 到 20 的编号、1 到 20 的偶数、20 到 1 的倒序列表，以及从 5 开始每次增加 5 且小于 50 的数列。解释每个 stop 为什么这样写。",
        "starterCode": ""
    },
    {
        "type": "thinking",
        "title": "为什么 range 的 stop 不包含在内？",
        "description": "思考两个连续区间 range(0, 5) 与 range(5, 10) 是否会重叠或遗漏。左闭右开区间可以怎样帮助切分数据？"
    },
    {
        "type": "checklist",
        "items": [
            "能解释 range(stop) 的起点和结束规则。",
            "能使用 start、stop、step 三个参数。",
            "能使用负步长倒序。",
            "知道 range 不会预先创建完整列表。",
            "能识别空范围和 step=0。",
            "能正确使用 range(len(items)) 的场景。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够解释 range() 的 stop 不包含规则，以及 start、stop 和 step 的含义。",
    "能够使用正步长、负步长和合适的边界完成区间遍历、间隔遍历和倒序遍历。",
    "能够根据任务推导 range 参数，并避免空范围、索引越界等常见错误。"
];

export const py_02_10 = section;

export default section;
