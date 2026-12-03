/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-03 · 注释：给代码写说明
   ---------------------------------------------------------
   本章第 3 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_03 = {
    id: "py-01-03",
    title: "注释：给代码写说明",
    description:
        "理解注释为什么存在，以及如何使用单行注释、代码说明和文档字符串，让程序更容易阅读和维护。",
    objectives: [
        "说明注释为什么存在，并写出单行注释",
        "判断哪些信息值得写进注释，哪些只是重复代码",
        "用文档字符串给函数写一句说明",
    ],
    outcomes: [
        "使用注释解释代码意图，并区分注释与真正执行的语句。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "程序不仅是写给计算机执行的，也是写给人阅读的。当代码越来越长，仅仅依靠代码本身，往往很难快速理解它为什么这样写。注释就是程序员留在代码中的说明文字。"
        },
        {
            type: "heading",
            text: "注释不会参与程序执行"
        },
        {
            type: "paragraph",
            text:
                "Python 执行程序时，会忽略以 # 开头的单行注释。因此，注释不会参与程序的计算，也不会改变正常的执行结果。"
        },
        {
            type: "code",
            language: "python",
            title: "最简单的注释",
            content:
                `# 这是一个注释

print("Hello Python")

# Python 会执行上面的 print
# 但不会执行这些注释文字`
        },
        {
            type: "attention",
            title: "注意",
            content:
                "注释不会被 Python 当作普通代码执行。以 # 开头的内容通常只用于帮助程序员理解代码。"
        },
        {
            type: "paragraph",
            text:
                "最常见的注释方式是在代码前面使用 #。如果一行代码后面还有注释，也可以把 # 写在代码后面。"
        },
        {
            type: "code",
            language: "python",
            title: "行尾注释",
            content:
                `name = "Alice"      # 用户姓名
age = 20              # 用户年龄

print(name)
print(age)`
        },
        {
            type: "heading",
            text: "什么样的注释有价值"
        },
        {
            type: "paragraph",
            text:
                "注释最重要的价值不是解释代码“做了什么”，而是在必要的时候解释代码“为什么这样做”。如果代码本身已经非常清楚，就没有必要再写一条完全重复的注释。"
        },
        {
            type: "code",
            language: "python",
            title: "什么是重复注释",
            content:
                `# 定义年龄
age = 20

# 判断年龄是否大于等于 18
is_adult = age >= 18

# 输出结果
print(is_adult)`
        },
        {
            type: "paragraph",
            text:
                "上面的注释并没有错，但它们几乎只是把代码翻译成中文。更有价值的注释，应该告诉阅读代码的人一些仅靠代码不容易看出来的信息。"
        },
        {
            type: "code",
            language: "python",
            title: "解释为什么这样写",
            content:
                `price = 99.9
quantity = 3

# 新用户首次购买可以享受 8 折优惠
discount = 0.8

total = price * quantity * discount

print(total)`
        },
        {
            type: "thinking",
            title: "想一想",
            description:
                "如果把上面的注释删除，程序还能正常运行吗？如果答案是可以，那么注释对程序本身有什么作用？"
        },
        {
            type: "heading",
            text: "暂时关闭一段代码"
        },
        {
            type: "paragraph",
            text:
                "注释还可以暂时关闭一小段代码。把代码前面加上 # 后，Python 就不会执行这一行。这种方式有时被称为“注释掉代码”。"
        },
        {
            type: "code",
            language: "python",
            title: "暂时关闭代码",
            content:
                `print("开始运行")

# print("这一行暂时不运行")

print("程序结束")`
        },
        {
            type: "attention",
            title: "不要滥用注释掉的代码",
            content:
                "开发过程中可以暂时注释掉代码进行测试，但长期保留大量已经不用的代码会让程序越来越难阅读。如果确定不再需要，通常应该直接删除。"
        },
        {
            type: "paragraph",
            text:
                "注释掉代码最典型的场景是排查问题。程序结果不对，但不确定是哪一行造成的，就可以把可疑的几行暂时注释掉，看结果是否变正常。这叫做“二分排查”——一次砍掉一半，比逐行猜要快得多。"
        },
        {
            type: "code",
            language: "python",
            title: "排查时的一次尝试",
            content:
                `subtotal = 119.8
discount = 0.8

# 怀疑是折扣这一步算错了，先关掉它
# final_price = subtotal * discount
final_price = subtotal

print(final_price)`
        },
        {
            type: "paragraph",
            text:
                "找到问题后，记得把注释恢复或直接删掉。留着一堆被注释的代码，过一段时间连自己都不确定哪行才是真正在跑的——“代码即文档”这句话在这里是反过来的：被注释的代码是噪音。"
        },
        {
            type: "note",
            title: "注释掉时要整行、整块地关",
            content:
                "把 # 写在行首最清楚。如果在代码末尾追加 # 来关闭，容易只关掉一半，或者把后面的语句也一起注释掉。多行代码可以用三引号临时包起来，但那是字符串，不是注释，语义上略有不同，正式场合还是逐行加 # 更稳妥。"
        },
        {
            type: "heading",
            text: "文档字符串 docstring"
        },
        {
            type: "paragraph",
            text:
                "除了使用 # 写普通注释，Python 还经常使用三引号字符串来编写多行说明。特别是在函数、类和模块中，这种字符串可以作为文档字符串，也就是 docstring。"
        },
        {
            type: "code",
            language: "python",
            title: "函数中的 docstring",
            content:
                `def greet(name):
    """
    根据姓名生成一条问候语。
    """
    return f"你好，{name}！"


print(greet("Alice"))`
        },
        {
            type: "paragraph",
            text:
                "docstring 与普通 # 注释的用途并不完全相同。普通注释主要用于解释代码，而 docstring 通常用于描述函数、类或者模块的用途，让其他程序员知道这个对象是做什么的。"
        },
        {
            type: "code",
            language: "python",
            title: "描述函数的作用",
            content:
                `def calculate_total(price, quantity):
    """
    根据商品单价和数量计算总价。
    """
    return price * quantity


total = calculate_total(99, 3)

print(total)`
        },
        {
            type: "paragraph",
            text:
                "函数的 docstring 还可以通过 __doc__ 访问。这也是它和普通注释的一个重要区别。普通 # 注释不会成为 Python 对象的一部分，而 docstring 可以被程序读取。"
        },
        {
            type: "code",
            language: "python",
            title: "读取 docstring",
            content:
                `def greet(name):
    """
    返回一条问候语。
    """
    return f"你好，{name}！"


print(greet.__doc__)`
        },
        {
            type: "concepts",
            items: [
                "普通注释：使用 #，主要帮助程序员理解代码。",
                "行尾注释：写在代码后面，用于补充说明。",
                "docstring：使用字符串描述函数、类或模块。",
                "好注释：重点解释代码为什么这样设计。",
                "坏注释：只是机械重复代码已经表达出来的信息。"
            ]
        },
        {
            type: "note",
            title: "记住这一点",
            content:
                "注释的目标不是让代码看起来更“复杂”，而是让未来的自己和其他程序员更容易理解代码。代码越清楚，需要解释的地方反而越少。"
        },
        {
            type: "practice",
            title: "练习 5：给程序加注释",
            description:
                "给下面程序增加 3 条有意义的注释。不要只是写“定义变量”“计算结果”“输出结果”这种重复代码的注释。尝试解释这个程序中的业务规则或计算目的。",
            starterCode:
                `price = 99.9
quantity = 3
discount = 0.8

total = price * quantity * discount

print(total)`,
            answer:
                `# 商品单价 99.9 元，一次购买 3 件
price = 99.9
quantity = 3
# 折扣系数 0.8 表示打八折，也就是只需支付原价的 80%
discount = 0.8
# 先算出未打折的总金额，再乘上折扣，得到实际应付金额
total = price * quantity * discount
print(total)`
        },
        {
            type: "practice",
            title: "练习 6：编写一个带 docstring 的函数",
            description:
                "创建一个 calculate_average() 函数，接收两个数字并返回它们的平均值。为函数添加一段简短的 docstring，然后调用函数并输出结果。",
            starterCode:
                `def calculate_average(a, b):
    """
    在这里写函数说明
    """
    return (a + b) / 2


result = calculate_average(80, 90)

print(result)`,
            answer:
                `def calculate_average(a, b):
    """
    计算两个数字的平均值。
    参数 a、b 是数字，返回它们的平均数。
    """
    return (a + b) / 2
result = calculate_average(80, 90)
print(result)`
        },
        {
            type: "practice",
            title: "练习 7：区分注释和代码",
            description:
                "观察下面的程序，尝试判断哪些内容会被 Python 执行，哪些内容只是给程序员看的说明。然后运行程序验证你的判断。",
            starterCode:
                `# 计算两个数字的和

a = 10
b = 20

# result 保存最终计算结果
result = a + b

# print 用于显示结果
print(result)`,
            answer:
                `# 以 # 开头的内容不会被 Python 执行，只是给人看的说明
a = 10
b = 20
# 下面这行会被执行，计算出 30
result = a + b
# print() 会被执行，所以屏幕上会显示 30
print(result)`
        },
        {
            type: "thinking",
            title: "最后想一想",
            description:
                "如果一段代码必须写很多注释才能让别人看懂，那么问题一定是“注释写得不够多”吗？有没有可能应该先把代码本身改得更加清楚？"
        },
        {
            type: "callout",
            title: "本节小结",
            content:
                "注释是程序员和程序员之间沟通的一种方式。使用 # 可以编写普通注释，使用 docstring 可以描述函数、类和模块。写注释时，不要机械翻译代码，而应该优先解释代码背后的原因、规则和设计意图。"
        },
        {
            type: "callout",
            title: "延伸阅读",
            content: "PEP 8 是 Python 官方的代码风格指南，「注释」一节说明了什么样的注释才算好注释。",
            link: {
                url: "https://peps.python.org/pep-0008/#comments",
                content: "PEP 8 · Comments"
            }
        }
    ]
};
export default py_01_03;
