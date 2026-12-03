/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-06 · 整数、浮点数与布尔值
   ---------------------------------------------------------
   本章第 6 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_06 = {
    id: "py-01-06",
    title: "整数、浮点数与布尔值",
    description:
        "深入认识 Python 最常见的数字和逻辑类型，理解 int、float、bool 和 None 分别表示什么，以及它们在程序中的实际作用。",
    objectives: [
        "区分 int、float、bool、None 各自的用途",
        "正确写出整数、浮点数和布尔值",
        "说明浮点数为什么会存在精度误差",
    ],
    outcomes: [
        "区分整数、浮点数、字符串、布尔值和 None，并选择合适的数据表示信息。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "上一节我们认识了 Python 的对象和类型。现在开始认识几种最常见、也最基础的数据类型：整数、浮点数、布尔值和 None。它们几乎会出现在所有 Python 程序中。"
        },
        {
            type: "paragraph",
            text:
                "例如，一个购物程序需要记录商品数量和价格，一个登录系统需要记录用户是否登录，一个搜索程序需要表示“有没有找到结果”。这些信息看起来不同，但 Python 都可以用不同类型的对象来表示。"
        },
        {
            type: "callout",
            title: "先记住一个核心概念",
            content:
                "数据类型决定了一个值是什么，以及这个值通常可以参与什么样的操作。10 是整数，19.99 是浮点数，True 是布尔值，而 None 表示当前没有值。"
        },
        {
            type: "heading",
            text: "整数 int"
        },
        {
            type: "paragraph",
            text:
                "整数就是没有小数部分的数字。正数、负数和 0 都属于整数。在 Python 中，整数类型叫做 int。"
        },
        {
            type: "code",
            language: "python",
            title: "整数 int",
            content:
                `a = 10
b = -5
c = 0

print(a)
print(b)
print(c)

print(type(a))`
        },
        {
            type: "paragraph",
            text:
                "这里的 10、-5 和 0 都是 int 类型。整数非常适合表示数量、次数、编号、积分、年龄等不需要小数的值。"
        },
        {
            type: "code",
            language: "python",
            title: "整数可以进行数学运算",
            content:
                `apples = 5
oranges = 3

total = apples + oranges
difference = apples - oranges
product = apples * oranges

print(total)
print(difference)
print(product)`
        },
        {
            type: "paragraph",
            text:
                "Python 可以直接对整数进行加、减、乘等运算。变量保存的是对象，而运算会产生新的结果。"
        },
        {
            type: "code",
            language: "python",
            title: "整数除法需要注意",
            content:
                `a = 10
b = 3

print(a / b)
print(a // b)
print(a % b)`
        },
        {
            type: "paragraph",
            text:
                "这里出现了三个不同的运算。/ 表示普通除法，结果通常是浮点数；// 表示整除，得到商的整数部分；% 表示取余，也就是除法之后剩下多少。"
        },
        {
            type: "code",
            language: "python",
            title: "整除与取余",
            content:
                `minutes = 135

hours = minutes // 60
remaining_minutes = minutes % 60

print(hours)
print(remaining_minutes)`
        },
        {
            type: "paragraph",
            text:
                "这种写法在实际程序中非常常见。例如把 135 分钟转换成小时和剩余分钟，就可以使用 // 和 %。"
        },
        {
            type: "callout",
            title: "小提示：Python 的 int 不只是 32 位或 64 位",
            content:
                "在很多编程语言中，整数通常有固定的存储范围。而 Python 的 int 可以表示非常大的整数，只要计算机内存允许，它就可以继续扩展。"
        },
        {
            type: "heading",
            text: "整数在计算机里到底是什么样子？"
        },
        {
            type: "paragraph",
            text:
                "前面说“整数就是没有小数部分的数字”，这是从人的角度看。换到计算机的角度，问题会变得有意思起来：计算机里没有“十”这个概念，它只有电的高低两种状态，也就是 0 和 1。那么一个十进制数字，是怎么变成 0 和 1 的？"
        },
        {
            type: "paragraph",
            text:
                "答案是我们从小就学过、却很少认真想的“进位”规则。我们习惯逢十进一，所以用十个符号 0 到 9。计算机只有两个符号，于是改成逢二进一。同一个数量，换一套规则数出来，就是二进制。"
        },
        {
            type: "paragraph",
            text:
                "以 13 为例。用二进制数，就是不停地问“能装下几个 2”：13 里面有 6 个 2，余 1；6 里面有 3 个 2，余 0；3 里面有 1 个 2，余 1；1 里面没有 2 了，余 1。把余数从下往上读，得到 1101。所以 13 在二进制里写作 1101。"
        },
        {
            type: "code",
            language: "python",
            title: "用 Python 看二进制",
            content:
                `print(bin(13))     # 0b1101
print(bin(10))     # 0b1010
print(bin(255))    # 0b11111111

# 反过来：把二进制文本转回整数
print(int("1101", 2))
print(0b1101)`
        },
        {
            type: "paragraph",
            text:
                "bin() 会返回一个以 0b 开头的字符串，0b 只是告诉你看的人“这是二进制”，它不是数值的一部分。反过来，写成 0b1101 的整数会被 Python 直接当成 13；也可以用 int(\"1101\", 2) 把一个二进制字符串转成整数，那个 2 就是“按二进制解释”的意思。"
        },
        {
            type: "paragraph",
            text:
                "这里有一个值得停一下的细节：上面那套“不停除以 2 取余数”的过程，用的正是这一节前面讲过的 // 和 %。13 // 2 得 6，13 % 2 得 1；再对 6 做一次，得 3 和 0……所以你觉得只是“取整和取余”的两个符号，其实正是十进制转二进制的核心工具。"
        },
        {
            type: "code",
            language: "python",
            title: "手写一遍进制转换",
            content:
                `number = 13
result = ""

while number > 0:
    result = str(number % 2) + result
    number = number // 2

print(result)      # 1101`
        },
        {
            type: "note",
            title: "这段代码里出现了下一章的内容",
            content:
                "while 循环和字符串拼接要到后面的章节才系统讲。现在不需要看懂每一行，只要注意两件事：% 2 取到的是当前的二进制位，// 2 是把已经处理过的那一位去掉。看懂这个规律，比记住代码更重要。"
        },
        {
            type: "heading",
            text: "负数是怎么表示的？"
        },
        {
            type: "paragraph",
            text:
                "如果只有 0 和 1，那“负号”要放在哪里？计算机没有负号这个符号，它的做法是：拿出一位专门表示正负，并且用一套叫做补码的规则来表示负数。以 8 位为例，-1 不是“1 前面加个减号”，而是 11111111。"
        },
        {
            type: "paragraph",
            text:
                "补码的好处是，减法可以直接用加法电路完成：减去一个数，等于加上它的补码。这样硬件只需要做加法，不必为减法单独设计一套电路。这是计算机组成原理里非常经典的一个设计取舍：用一点“看起来不直观”的表示方式，换来更简单、更快的电路。"
        },
        {
            type: "attention",
            title: "Python 的负数显示和其它语言不一样",
            content:
                "在 C 这类固定位宽的语言里，-1 存成 11111111（8 位）或 32 个 1。但 Python 的整数是变长的，没有固定位宽，所以它干脆保留负号：bin(-1) 显示 -0b1，而不是一串 1。这不是谁对谁错，而是两种不同的表示策略。"
        },
        {
            type: "code",
            language: "python",
            title: "固定位宽 vs 任意精度",
            content:
                `print(bin(-1))          # -0b1
print(2 ** 100)         # 一个 31 位的十进制数
print((2 ** 100).bit_length())`

        },
        {
            type: "paragraph",
            text:
                "在很多语言里，整数被限制在 64 位以内，超过范围就会“溢出”，变成一个莫名其妙的小数字。Python 选择了另一条路：整数位数可以随需要增长，所以 2 的 100 次方能正确算出来。代价是运算比固定位宽稍慢一点，但对绝大多数程序来说完全感觉不到。"
        },
        {
            type: "paragraph",
            text:
                "了解了这一层，有些“奇怪”的现象就说得通了。比如两个很大的整数相加不会出错，但换成浮点数就可能丢精度——因为浮点数为了表示小数，把位数分给了指数和小数部分，能精确表示的整数范围反而更小。这正是下一节要讲的内容。"
        },
        {
            type: "thinking",
            title: "为什么不用整数存电话号码？",
            description:
                "电话号码看起来全是数字，但它不参与加减乘除，而且要保留开头的 0、保留全部位数。用 int 保存会丢掉前导 0，位数一多也可能和“数值”语义混淆。这类“由数字组成、但不是数量”的数据，应该用字符串保存。类似的还有身份证号、订单号、邮编。"
        },
        {
            type: "heading",
            text: "浮点数 float"
        },
        {
            type: "paragraph",
            text:
                "浮点数是带有小数部分的数字。在 Python 中，浮点数类型叫做 float。价格、温度、距离、比例等数据，经常需要使用浮点数。"
        },
        {
            type: "code",
            language: "python",
            title: "浮点数 float",
            content:
                `price = 19.99
temperature = 26.5

print(price)
print(temperature)

print(type(price))`
        },
        {
            type: "paragraph",
            text:
                "19.99 和 26.5 都是 float。和 int 一样，float 也可以参与数学运算。"
        },
        {
            type: "code",
            language: "python",
            title: "浮点数运算",
            content:
                `price = 19.99
quantity = 3

total = price * quantity

print(total)
print(type(total))`
        },
        {
            type: "paragraph",
            text:
                "这里 price 和 quantity 分别表示价格和数量。两者相乘之后得到商品总价。因为 price 是 float，所以计算结果也是浮点数。"
        },
        {
            type: "heading",
            text: "浮点数在计算机里是怎么存的？"
        },
        {
            type: "paragraph",
            text:
                "整数只需要存一个值，浮点数却要同时表达“多大”和“多精细”。举个日常的例子：地球到太阳的距离约 1.5 亿公里，而一根头发的直径约 0.00007 米。这两个数字量级差了十几个数量级，但我们都希望能写下来。"
        },
        {
            type: "paragraph",
            text:
                "于是浮点数借用了科学计数法的思路。写 1.5 × 10⁸ 时，真正需要记录的是两样东西：有效数字 1.5，和指数 8。计算机存浮点数也是这样，把它拆成三部分：一位符号（正还是负）、一段有效数字（决定精确到哪一位）、一段指数（决定小数点落在哪里）。float 这个名字里的“浮动”，指的就是小数点的位置由指数决定，可以左右移动。"
        },
        {
            type: "paragraph",
            text:
                "这种设计让浮点数能用同样的位数表示极大和极小的数，但也带来一个代价：有效数字的位数是有限的。Python 的 float 使用双精度，有效数字大约 53 个二进制位。换算成十进制，大约相当于 15 到 17 位有效数字。超过这个长度的信息，存进去就会被截断。"
        },
        {
            type: "code",
            language: "python",
            title: "看清 float 的上限",
            content:
                `import sys

print(sys.float_info.epsilon)   # 2.220446049250313e-16

print(0.1)                      # 0.1（显示时被简化了）
print(format(0.1, ".20f"))      # 0.10000000000000000555

print(2.0 ** 53)                # 9007199254740992.0
print(2.0 ** 53 + 1)            # 还是 9007199254740992.0`
        },
        {
            type: "paragraph",
            text:
                "最后两行值得盯一会儿。2 的 53 次方是 float 能精确表示的最大连续整数，再加 1 就超出了一位有效数字的容量，于是这个 1 被直接丢掉了。这就是浮点数“精度有限”最直白的证据：不是算错了，而是没有位置存那一位。"
        },
        {
            type: "heading",
            text:
                "为什么 0.1 + 0.2 不是正好等于 0.3？"
        },
        {
            type: "paragraph",
            text:
                "如果你第一次看到下面的结果，可能会觉得很奇怪："
        },
        {
            type: "code",
            language: "python",
            title: "一个经典的浮点数问题",
            content:
                `result = 0.1 + 0.2

print(result)
print(result == 0.3)`
        },
        {
            type: "paragraph",
            text:
                "你可能希望结果是 0.3，并且比较结果是 True。但实际运行时，可能会看到类似 0.30000000000000004 的结果，并且最后的比较是 False。"
        },
        {
            type: "paragraph",
            text:
                "这不是 Python 算错了，也不是 Python 独有的问题，所有使用二进制浮点数的语言都会遇到。原因可以这样理解：十进制里写不出精确的 1/3，只能写成 0.3333…，位数再多也差一点；同理，二进制里也有写不出的十进制小数，0.1 就是其中之一。它真正的值是 0.1000000000000000055511151231257827…，只是平时显示时被简化成了 0.1。"
        },
        {
            type: "paragraph",
            text:
                "两个各自“差一点”的数相加，误差就暴露出来了。所以 0.1 + 0.2 得到的并不是数学上的 0.3，而是一个离 0.3 极近、但并不相等的数。"
        },
        {
            type: "callout",
            title: "兴趣：float 为什么会有这种现象？",
            content:
                "Python 的 float 通常使用双精度浮点数来表示，并遵循 IEEE 754 浮点数标准。理解这一点后，就能明白为什么某些十进制小数在计算机内部并不能被完全精确地保存。",
            link: {
                content:
                    "IEEE 754",
                url:
                    "https://standards.ieee.org/ieee/754/6210/"
            }
        },
        {
            type: "heading",
            text: "那浮点数还能比较吗？"
        },
        {
            type: "paragraph",
            text:
                "能用，但不要用 == 直接比。既然误差一定存在，正确的思路是问“这两个数是不是足够接近”，而不是“是不是完全相等”。Python 提供了 math.isclose() 专门做这件事。"
        },
        {
            type: "code",
            language: "python",
            title: "正确的比较方式",
            content:
                `import math

a = 0.1 + 0.2
b = 0.3

print(a == b)                 # False
print(abs(a - b) < 1e-9)      # True
print(math.isclose(a, b))     # True`
        },
        {
            type: "paragraph",
            text:
                "abs(a - b) < 1e-9 的意思是：两者相差小于十亿分之一，就认为它们相等。1e-9 是科学计数法写法，等于 0.000000001。这种“允许一点误差”的判断方式，在需要比较浮点数的场合几乎总是更合适的。"
        },
        {
            type: "paragraph",
            text:
                "这也解释了为什么在涉及金额、金融计算等对精度要求很高的场景时，不能简单地认为所有 float 计算都可以直接用于精确金额计算。后面学习更多 Python 工具时，我们还会遇到 Decimal 等专门处理精确十进制计算的工具。"
        },
        {
            type: "code",
            language: "python",
            title: "金额计算应该怎么做",
            content:
                `from decimal import Decimal

# 用 float：可能差一分钱
print(0.1 + 0.2 == 0.3)                    # False

# 用 Decimal：按十进制精确计算
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))   # True

# 或者干脆以"分"为单位用整数
price_cents = 10 + 20
print(price_cents / 100)                   # 0.3`
        },
        {
            type: "attention",
            title: "什么时候必须避开 float",
            content:
                "只要涉及钱、发票、结算、积分兑换这类“一分都不能差”的场景，就不要用 float 做最终计算。常见做法有两种：用 Decimal 按十进制算，或者把金额换成整数分再用整数运算。前者更直观，后者更快。"
        },
        {
            type: "heading",
            text: "布尔值 bool"
        },
        {
            type: "paragraph",
            text:
                "布尔值用于表示一种非常简单的状态：是或者不是、真或者假、成立或者不成立。在 Python 中，布尔类型叫做 bool，只有两个值：True 和 False。"
        },
        {
            type: "code",
            language: "python",
            title: "布尔值 bool",
            content:
                `is_logged_in = True
is_admin = False

print(is_logged_in)
print(is_admin)

print(type(is_logged_in))`
        },
        {
            type: "paragraph",
            text:
                "注意 True 和 False 的首字母必须大写。它们不是字符串，所以不要写成 \"True\" 或 \"False\"。"
        },
        {
            type: "code",
            language: "python",
            title: "bool 和字符串不是一回事",
            content:
                `a = True
b = "True"

print(type(a))
print(type(b))`
        },
        {
            type: "paragraph",
            text:
                "a 保存的是一个 bool 对象，而 b 保存的是一个字符串对象。虽然它们打印出来看起来很像，但它们的类型完全不同。"
        },
        {
            type: "heading",
            text:
                "布尔值通常来自判断"
        },
        {
            type: "paragraph",
            text:
                "在实际程序中，我们很少只是手动写 True 或 False。更常见的情况是，让 Python 根据一个条件进行判断，然后得到一个布尔值。"
        },
        {
            type: "code",
            language: "python",
            title: "比较运算会得到 bool",
            content:
                `age = 20

print(age >= 18)
print(age < 18)
print(age == 20)
print(age != 20)`
        },
        {
            type: "paragraph",
            text:
                "这些表达式的结果都是 bool。比如 age >= 18 的意思是“age 是否大于等于 18”。Python 判断之后会得到 True 或 False。"
        },
        {
            type: "code",
            language: "python",
            title: "保存判断结果",
            content:
                `age = 20

is_adult = age >= 18

print(is_adult)`
        },
        {
            type: "paragraph",
            text:
                "这就是 bool 在真实程序中的典型用法：先计算一个条件，再把结果保存到变量中。变量名通常也会使用 is、has、can 等形式，让代码读起来更像自然语言。"
        },
        {
            type: "code",
            language: "python",
            title: "多个条件",
            content:
                `age = 20
has_ticket = True

can_enter = age >= 18 and has_ticket

print(can_enter)`
        },
        {
            type: "paragraph",
            text:
                "这里使用了 and。只有年龄满足要求并且拥有门票时，can_enter 才会是 True。布尔值正是程序进行逻辑判断的基础。"
        },
        {
            type: "heading",
            text: "None：暂时没有值"
        },
        {
            type: "paragraph",
            text:
                "除了数字和 True、False，Python 还有一个非常重要的特殊值：None。None 通常用来表示“没有值”“还没有结果”或者“当前不存在一个有效对象”。"
        },
        {
            type: "code",
            language: "python",
            title: "None",
            content:
                `result = None

print(result)
print(type(result))`
        },
        {
            type: "paragraph",
            text:
                "None 有自己的类型，叫做 NoneType。它不是 0，不是空字符串，也不是 False。"
        },
        {
            type: "code",
            language: "python",
            title: "None 和其他值不同",
            content:
                `a = None
b = 0
c = ""
d = False

print(a)
print(b)
print(c)
print(d)

print(type(a))
print(type(b))
print(type(c))
print(type(d))`
        },
        {
            type: "paragraph",
            text:
                "这四个变量虽然都可以表示某种“没有内容”或“没有状态”的感觉，但它们实际上代表完全不同的东西。0 是一个整数，\"\" 是一个空字符串，False 是一个布尔值，而 None 表示没有值。"
        },
        {
            type: "heading",
            text:
                "None 在实际程序中非常常见"
        },
        {
            type: "code",
            language: "python",
            title: "表示还没有搜索结果",
            content:
                `last_search = None

print(last_search)

last_search = "Python"

print(last_search)`
        },
        {
            type: "paragraph",
            text:
                "例如，一个搜索功能刚刚启动时，还没有任何搜索结果，就可以先把 last_search 设置为 None。等用户真正搜索之后，再把结果保存进去。"
        },
        {
            type: "code",
            language: "python",
            title: "表示还没有设置",
            content:
                `selected_user = None

print(selected_user)

selected_user = "Alice"

print(selected_user)`
        },
        {
            type: "paragraph",
            text:
                "这种写法在程序开发中非常常见。None 经常表示一个变量当前还没有真正的数据。"
        },
        {
            type: "heading",
            text: "四种类型放在一起看"
        },
        {
            type: "code",
            language: "python",
            title: "同一个程序中的不同类型",
            content:
                `age = 18
price = 29.9
is_member = True
coupon = None

print(age)
print(price)
print(is_member)
print(coupon)

print(type(age))
print(type(price))
print(type(is_member))
print(type(coupon))`
        },
        {
            type: "paragraph",
            text:
                "在一个真实程序中，这些类型往往会同时出现。age 表示数量型数据，price 表示带小数的数据，is_member 表示一个状态，而 coupon 表示当前是否存在优惠券信息。"
        },
        {
            type: "callout",
            title: "可以这样理解",
            content:
                "int 更像“多少”；float 更像“多少但允许小数”；bool 更像“是不是”；None 更像“目前没有”。"
        },
        {
            type: "heading",
            text: "类型转换"
        },
        {
            type: "paragraph",
            text:
                "不同类型之间有时需要进行转换。例如，用户输入的数据通常是字符串，但我们可能需要把它转换成整数进行计算。Python 提供了 int()、float()、str() 和 bool() 等函数完成常见的类型转换。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串转换成整数",
            content:
                `age_text = "18"

age = int(age_text)

print(age)
print(type(age))`
        },
        {
            type: "paragraph",
            text:
                "这里原来的 \"18\" 是字符串，经过 int() 转换之后，得到真正的整数 18。"
        },
        {
            type: "code",
            language: "python",
            title: "整数转换成浮点数",
            content:
                `price = 20

price_float = float(price)

print(price_float)
print(type(price_float))`
        },
        {
            type: "code",
            language: "python",
            title: "数字转换成字符串",
            content:
                `score = 100

message = str(score)

print(message)
print(type(message))`
        },
        {
            type: "paragraph",
            text:
                "类型转换非常重要，因为程序中的数据经常来自不同来源。例如网页输入、文件、数据库和用户操作，都可能产生不同类型的数据。"
        },
        {
            type: "heading",
            text: "一个容易混淆的问题"
        },
        {
            type: "paragraph",
            text:
                "不要把“变量是什么类型”和“变量当前引用的对象是什么类型”混为一谈。Python 是动态类型语言，变量名本身不需要提前声明固定类型。"
        },
        {
            type: "code",
            language: "python",
            title: "变量可以重新引用不同类型的对象",
            content:
                `value = 10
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
                "这里 value 先引用一个 int 对象，然后又引用一个 str 对象，最后又引用一个 bool 对象。变量名没有被永久绑定成某一种类型。真正拥有类型的是对象。"
        },
        {
            type: "callout",
            title: "这一点非常重要",
            content:
                "动态类型并不意味着 Python 没有类型。恰恰相反，Python 中的对象都有明确的类型，只是变量名不需要像一些静态类型语言那样提前声明一个固定类型。"
        },
        {
            type: "heading",
            text: "实际场景：建立一个用户状态"
        },
        {
            type: "paragraph",
            text:
                "现在把前面学到的几种类型组合起来。假设我们正在开发一个网站，需要记录一个用户的基本状态。"
        },
        {
            type: "code",
            language: "python",
            title: "用户状态",
            content:
                `username = "Alice"
age = 20
points = 150
is_logged_in = True
is_admin = False
last_search = None

print(username)
print(age)
print(points)
print(is_logged_in)
print(is_admin)
print(last_search)`
        },
        {
            type: "paragraph",
            text:
                "这个例子里同时出现了字符串、整数、布尔值和 None。现实中的程序并不是只使用一种数据类型，而是把不同类型的数据组合起来描述一个完整的对象或状态。"
        },
        {
            type: "heading",
            text: "小结"
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "int 表示整数，例如 10、-5、0。",
                "float 表示浮点数，例如 19.99、26.5。",
                "bool 只有 True 和 False 两个值，用于表示真假和程序状态。",
                "None 通常表示当前没有值、没有结果或尚未设置。",
                "比较表达式通常会产生 bool。",
                "int()、float()、str()、bool() 可以进行常见的类型转换。",
                "Python 是动态类型语言，但 Python 中的对象依然拥有明确的类型。",
                "float 通常使用双精度浮点数表示，因此某些十进制小数无法被二进制完全精确表示。"
            ]
        },
        {
            type: "practice",
            title: "练习 13：建立用户状态",
            description:
                "创建几个变量表示用户是否登录、是否管理员、当前积分以及最后一次搜索结果。合理使用 bool、int 和 None。然后打印这些变量以及它们的类型。",
            starterCode:
                `is_logged_in = False
is_admin = False
points = 0
last_search = None

print(is_logged_in)
print(is_admin)
print(points)
print(last_search)

print(type(is_logged_in))
print(type(is_admin))
print(type(points))
print(type(last_search))`,
            answer:
                `is_logged_in = True
is_admin = False
points = 120
last_search = None
print("是否登录：", is_logged_in)
print("是否管理员：", is_admin)
print("当前积分：", points)
print("最后一次搜索：", last_search)
print(type(is_logged_in))
print(type(is_admin))
print(type(points))
print(type(last_search))`
        },
        {
            type: "practice",
            title: "练习 14：计算购物车金额",
            description:
                "创建 price 和 quantity 两个变量，分别表示商品价格和购买数量。计算总价，并观察计算结果是什么类型。",
            starterCode:
                `price = 29.9
quantity = 3

# 在这里计算总价，存进 total
# 然后打印 total，并打印它的类型（用 type()）

`,
            answer:
                `price = 29.9
quantity = 3
total = price * quantity
print(total)
print(type(total))`
        },
        {
            type: "practice",
            title: "练习 15：判断是否可以进入",
            description:
                "创建 age 和 has_ticket 两个变量。如果用户年龄大于等于 18 岁，并且拥有门票，就可以进入。请创建一个布尔变量 can_enter 保存最终结果。",
            starterCode:
                `age = 20
has_ticket = True

# 用 >= 和 and 组合出判断条件，把结果赋给 can_enter
# 提示：年龄条件 and 门票条件

print(can_enter)`,
            answer:
                `age = 20
has_ticket = True
can_enter = age >= 18 and has_ticket
print(can_enter)`
        },
        {
            type: "callout",
            title: "延伸阅读",
            content: "本节用到的 int、float、bool、None 都属于内置类型，官方文档是最准确的速查表。",
            link: {
                url: "https://docs.python.org/zh-cn/3/library/stdtypes.html",
                content: "内置类型（中文文档）"
            }
        }
    ]
};
export default py_01_06;
