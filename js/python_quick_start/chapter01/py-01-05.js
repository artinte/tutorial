/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-05 · 对象与数据类型
   ---------------------------------------------------------
   本章第 5 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_05 = {
    id: "py-01-05",
    title: "对象与数据类型",
    description:
        "理解 Python 中的数据并不是简单的“变量盒子”，而是对象；变量名可以引用不同类型的对象。",
    objectives: [
        "说明 Python 中的数据都是对象",
        "用 type() 查看一个值的数据类型",
        "判断同一个变量名能否先后引用不同类型的对象",
    ],
    outcomes: [
        "识别常见基本数据类型，并用 type() 检查数据类型。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经看到，变量可以保存数字、文字以及 True、False 等不同的数据。现在我们进一步看看：这些数据在 Python 里面到底是什么？"
        },
        {
            type: "heading",
            text: "Python 中的数据都是对象"
        },
        {
            type: "paragraph",
            text:
                "Python 中的数据都是对象。对象可以理解成程序运行时实际存在的数据实体。一个对象具有自己的类型和值，而它的类型决定了它可以进行哪些操作。"
        },
        {
            type: "paragraph",
            text:
                "例如，18 是一个整数对象，19.9 是一个浮点数对象，\"Python\" 是一个字符串对象，而 True 是一个布尔对象。它们的类型不同，因此 Python 对它们能够执行的操作也不同。"
        },
        {
            type: "code",
            language: "python",
            title: "查看数据的类型",
            content:
                `age = 18
price = 19.9
name = "Python"
is_student = True

print(type(age))
print(type(price))
print(type(name))
print(type(is_student))`
        },
        {
            type: "paragraph",
            text:
                "运行这段代码，你会看到 int、float、str 和 bool。type() 可以帮助我们查看一个对象属于什么类型。"
        },
        {
            type: "note",
            title: "这里先不要被“类型”吓到",
            content:
                "你现在不需要背很多类型。初学阶段先记住：整数通常是 int，小数通常是 float，文字通常是 str，True 和 False 是 bool。随着学习继续，你会自然遇到更多类型。"
        },
        {
            type: "practice",
            title: "小练习：猜猜它们是什么类型",
            description:
                "下面四个值分别属于哪种类型？先在心里猜一遍，再让程序打印出来对照。注意第三个和第四个的区别。",
            starterCode:
                `a = 42
b = 3.0
c = "3.0"
d = False

# 逐个打印 a、b、c、d 的类型
# 提示：type(变量)

`,
            answer:
                `a = 42
b = 3.0
c = "3.0"
d = False

print(type(a))   # <class 'int'>
print(type(b))   # <class 'float'>
print(type(c))   # <class 'str'>
print(type(d))   # <class 'bool'>`
        },
        {
            type: "heading",
            text: "变量没有固定类型"
        },
        {
            type: "paragraph",
            text:
                "那么，变量本身有没有固定类型呢？Python 和一些需要提前声明类型的语言不太一样。一个变量名可以先引用一个整数对象，之后又引用一个字符串对象。"
        },
        {
            type: "code",
            language: "python",
            title: "变量可以引用不同类型",
            content:
                `value = 100

print(value)
print(type(value))

value = "Python"

print(value)
print(type(value))

value = True

print(value)
print(type(value))`
        },
        {
            type: "paragraph",
            text:
                "注意一个非常重要的概念：这里并不是变量 value 自己从 int 变成了 str，再变成 bool。更准确地说，是 value 这个名字先后引用了不同类型的对象。"
        },
        {
            type: "paragraph",
            text:
                "这也是 Python 被称为动态类型语言的重要原因之一。写 Python 代码时，通常不需要在变量创建之前声明“这个变量只能保存整数”或者“这个变量只能保存字符串”。"
        },
        {
            type: "attention",
            title: "动态类型 ≠ Python 没有类型",
            content:
                "Python 并不是没有类型，也不是等到程序结束才知道类型。对象在运行时始终具有自己的类型。所谓动态类型，主要是指变量名不需要提前声明一个固定类型，它可以在运行过程中引用不同类型的对象。"
        },
        {
            type: "paragraph",
            text:
                "所以，这里最好不要简单理解成“Python 会自动推导变量的类型”。更准确的说法是：对象本身具有类型，Python 在程序运行时可以知道这个对象是什么类型；变量名只是用来引用对象。"
        },
        {
            type: "paragraph",
            text:
                "这和一些静态类型语言的思路不同。在某些语言中，你需要明确写出变量的类型，例如 int、float 或 String。Python 通常不要求你在变量名前面写这些类型。"
        },
        {
            type: "code",
            language: "python",
            title: "Python 不要求这样声明变量",
            content:
                `age = 18
name = "Python"

print(type(age))
print(type(name))`
        },
        {
            type: "paragraph",
            text:
                "Python 会根据运行时对象本身来处理这些数据。对于刚开始学习 Python 的你来说，这是一件好事：暂时不需要花大量时间记忆类型声明规则，可以先专注于程序本身。"
        },
        {
            type: "concepts",
            items: [
                "int：整数对象，例如 18、100、-5",
                "float：浮点数对象，例如 3.14、19.9",
                "str：字符串对象，例如 \"Python\"",
                "bool：布尔对象，只包含 True 和 False",
                "NoneType：None 所属的类型，表示没有值",
                "变量名：程序中用于引用对象的名字"
            ]
        },
        {
            type: "paragraph",
            text:
                "动态类型带来了很大的灵活性，但也要付出代价。因为类型要到运行时才确定，很多错误只有等程序真的跑起来才会暴露。静态类型语言在编译阶段就能拦住的问题，Python 可能要等到某个分支被执行到才会出错。"
        },
        {
            type: "code",
            language: "python",
            title: "同一个函数，不同的输入",
            content:
                `def double(x):
    return x * 2

print(double(10))       # 20
print(double("ab"))     # abab   不报错，但含义完全不同

print(double(None))     # TypeError`
        },
        {
            type: "paragraph",
            text:
                "注意第二行：传字符串进去不会报错，因为 * 对字符串是“重复”，它恰好是一个合法操作。这种“能跑但不是你的本意”的错误，比直接报错更难发现。第三行传 None 才终于报错，因为 None 不支持乘法。"
        },
        {
            type: "paragraph",
            text:
                "Python 也提供了类型注解，可以在代码里写上期望的类型，比如 def add(a: int, b: int) -> int。但要清楚：注解主要是给人看的，也是给工具做检查用的，解释器运行时并不会因此拒绝其他类型。它提高了可读性，但不是强制约束。"
        },
        {
            type: "code",
            language: "python",
            title: "类型注解不会强制拦截",
            content:
                `def add(a: int, b: int) -> int:
    return a + b

print(add(1, 2))        # 3
print(add("1", "2"))    # 12   注解写了 int，照样能传字符串`
        },
        {
            type: "note",
            title: "怎么和动态类型相处",
            content:
                "两个习惯能避开大部分麻烦：一是变量名说清含义（用 age 而不是 x），二是关键位置做检查（比如 int() 转换失败时就报错）。动态类型不是“不用管类型”，而是“由你自己负责类型正确”。"
        },
        {
            type: "heading",
            text: "附：int 与 float 的底层表示"
        },
        {
            type: "paragraph",
            text:
                "到这里，我们已经知道了 int 和 float 这些类型。不过，如果你对计算机底层有一点兴趣，还可以继续问一个问题：18 和 19.9 到底是怎样存进计算机内存里的？"
        },
        {
            type: "callout",
            title: "兴趣：int 和 float 是怎么表示的？",
            content:
                "计算机最终使用二进制保存和处理数据。整数和浮点数采用的表示方式并不完全一样。Python 的 int 可以表示非常大的整数，并不是简单固定占用 4 个或 8 个字节；而 Python 的 float 通常使用双精度浮点数来表示，并遵循 IEEE 754 浮点数标准。",
            link: {
                content:
                    "IEEE 754 — Floating-Point Arithmetic",
                url:
                    "https://standards.ieee.org/ieee/754/6210/"
            }
        },
        {
            type: "paragraph",
            text:
                "例如，整数 18 在计算机底层可以表示成二进制形式。对于 float 来说，情况会更有意思：很多十进制小数无法用二进制有限、精确地表示，因此计算机只能保存一个非常接近它的值。"
        },
        {
            type: "code",
            language: "python",
            title: "为什么 0.1 + 0.2 不是 0.3？",
            content:
                `print(0.1 + 0.2)

print(
    0.1 + 0.2 == 0.3
)`
        },
        {
            type: "paragraph",
            text:
                "你可能会看到 0.30000000000000004，以及 False。这里并不是 Python 算错了，而是浮点数的二进制表示存在精度限制。0.1、0.2 和 0.3 这样的十进制小数，在计算机内部并不能都被精确表示。"
        },
        {
            type: "note",
            title: "现在只需要把它当成一个兴趣知识",
            content:
                "暂时不需要学习 IEEE 754 的全部规则，也不需要记住浮点数的二进制结构。知道计算机表示数字时存在范围和精度问题就已经足够。以后学习科学计算、数据分析或者金融计算时，我们还会再次遇到它。"
        },
        {
            type: "paragraph",
            text:
                "如果你以后想继续深入，可以沿着这条路线学习：二进制 → 整数表示 → 浮点数 → IEEE 754 → Python 对象模型 → CPython 中的 int 和 float。"
        },
        {
            type: "practice",
            title: "练习 12：类型实验室",
            description:
                "创建至少 8 个变量，覆盖 int、float、str、bool、None，然后使用 type() 检查类型。再尝试让同一个变量依次引用不同类型的对象。",
            starterCode:
                `number = 100
price = 19.9
name = "Python"
is_ready = True
result = None

print(type(number))
print(type(price))
print(type(name))
print(type(is_ready))
print(type(result))

value = 100
print(type(value))

value = "Python"
print(type(value))

value = True
print(type(value))`,
            answer:
                `number = 100
price = 19.9
name = "Python"
is_ready = True
result = None
count = 7
title = "教程"
flag = False
print(type(number))
print(type(price))
print(type(name))
print(type(is_ready))
print(type(result))
print(type(count))
print(type(title))
print(type(flag))
value = 100
print(type(value))
value = "Python"
print(type(value))
value = True
print(type(value))`
        }
    ]
};
export default py_01_05;
