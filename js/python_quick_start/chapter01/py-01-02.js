/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-02 · print()：让程序输出信息
   ---------------------------------------------------------
   本章第 2 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_02 = {
    id: "py-01-02",
    title: "print()：让程序输出信息",
    description:
        "深入认识 print()，学习一次输出多个值、换行、分隔符以及基本输出控制。",
    objectives: [
        "用 print() 输出单个值和多个值",
        "用 sep 和 end 控制分隔符与行尾",
        "拼出一张整齐的文本表格",
    ],
    outcomes: [
        "独立制作一段包含多行文字、数字和变量的清晰输出。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "上一节中，我们已经让 Python 第一次运行起来了。接下来，我们开始认识一个非常重要、也非常常用的函数：print()。"
        },
        {
            type: "paragraph",
            text:
                "如果把一个程序看成一个正在工作的机器，那么我们不仅需要让它计算，还需要知道它计算出了什么。print() 就是 Python 提供给我们的一个非常直接的方式：让程序把信息输出出来。"
        },
        {
            type: "paragraph",
            text:
                "你会在后面的学习中反复看到 print()。调试程序时，我们可以用它观察变量的值；学习新的语法时，可以用它检查程序运行的结果；编写一个小程序时，也可以用它把最终结果展示给用户。"
        },
        {
            type: "heading",
            text: "最简单的输出"
        },
        {
            type: "paragraph",
            text:
                "最简单的 print() 用法，就是把一个值放进括号里。Python 执行这条语句以后，就会把这个值显示在输出区域。"
        },
        {
            type: "code",
            language: "python",
            title: "输出一段文字",
            content:
                `print("Hello Python")
print("你好，Python")
print("我正在学习编程")`
        },
        {
            type: "paragraph",
            text:
                "这里的 \"Hello Python\"、\"你好，Python\" 和 \"我正在学习编程\" 都是字符串。字符串就是一段文本，我们会在后面的课程中专门学习它。现在你只需要知道：把文本放在引号里面，就可以让 Python 把这段文本输出出来。"
        },
        {
            type: "attention",
            title: "注意",
            content:
                "print() 的括号不能省略，字符串两边的引号也不能随意删除。print(\"Hello\") 和 print(Hello) 对 Python 来说是完全不同的写法。"
        },
        {
            type: "heading",
            text: "print() 不只能输出文字"
        },
        {
            type: "paragraph",
            text:
                "print() 不只能输出字符串。它也可以输出数字、变量以及其他 Python 对象。"
        },
        {
            type: "code",
            language: "python",
            title: "输出数字",
            content:
                `print(10)
print(3.14)
print(2026)`
        },
        {
            type: "paragraph",
            text:
                "注意数字没有放在引号里面。print(10) 输出的是数字 10，而 print(\"10\") 输出的是字符串 \"10\"。虽然它们显示出来看起来一样，但它们在 Python 中属于不同的数据类型。"
        },
        {
            type: "code",
            language: "python",
            title: "文字和数字",
            content:
                `print("年龄：")
print(20)

print("今年是")
print(2026)`
        },
        {
            type: "paragraph",
            text:
                "这种写法当然可以工作，但如果我们希望把文字和数据放在同一行，就需要让 print() 一次输出多个值。"
        },
        {
            type: "heading",
            text: "一次输出多个值"
        },
        {
            type: "paragraph",
            text:
                "print() 可以同时接收多个值。只需要在括号里面使用逗号，把它们分开即可。"
        },
        {
            type: "code",
            language: "python",
            title: "一次输出多个值",
            content:
                `name = "Alice"
age = 20

print(name, age)
print("姓名：", name)
print("年龄：", age)`
        },
        {
            type: "paragraph",
            text:
                "运行这段代码，你会发现多个值出现在了同一行，而且不同值之间默认会有一个空格。"
        },
        {
            type: "code",
            language: "python",
            title: "默认的空格",
            content:
                `print("Python", "JavaScript", "HTML")
print("A", "B", "C")`
        },
        {
            type: "paragraph",
            text:
                "这里的逗号并不是让 Python 输出一个逗号。它的作用是告诉 print()：这里有多个需要输出的值。print() 会按照一定的规则把这些值组合起来。"
        },
        {
            type: "heading",
            text: "sep：控制值之间的分隔符"
        },
        {
            type: "paragraph",
            text:
                "刚才我们看到，print() 默认会使用一个空格分隔多个值。如果我们不希望使用空格，就可以使用 sep 参数。"
        },
        {
            type: "paragraph",
            text:
                "sep 是 separator 的缩写，可以理解为“分隔符”。它决定 print() 在多个值之间放什么内容。"
        },
        {
            type: "code",
            language: "python",
            title: "sep 参数",
            content:
                `print("2026", "10", "05", sep="-")
print("Python", "JavaScript", "HTML", sep=" | ")
print("A", "B", "C", sep="---")`
        },
        {
            type: "paragraph",
            text:
                "例如第一条语句会把三个值用短横线连接起来。原本的三个值之间不是空格，而变成了 \"-\"。"
        },
        {
            type: "code",
            language: "python",
            title: "sep 的效果",
            content:
                `print("2026", "10", "05")
print("2026", "10", "05", sep="-")

print("姓名", "Alice")
print("姓名", "Alice", sep="：")`
        },
        {
            type: "paragraph",
            text:
                "这说明 sep 并不会改变我们真正输出的值，它只是改变这些值之间如何连接。"
        },
        {
            type: "heading",
            text: "end：控制输出结束的位置"
        },
        {
            type: "paragraph",
            text:
                "除了控制值与值之间的分隔方式，print() 还可以控制一条输出结束以后发生什么。"
        },
        {
            type: "paragraph",
            text:
                "默认情况下，print() 输出完成以后会换行。也就是说，下一次 print() 会从下一行开始。"
        },
        {
            type: "code",
            language: "python",
            title: "默认会换行",
            content:
                `print("Hello")
print("Python")
print("World")`
        },
        {
            type: "paragraph",
            text:
                "如果希望输出结束以后不要换行，可以使用 end 参数。"
        },
        {
            type: "code",
            language: "python",
            title: "end 参数",
            content:
                `print("Hello", end=" ")
print("Python")

print("A", end="")
print("B", end="")
print("C")`
        },
        {
            type: "paragraph",
            text:
                "在第一组代码中，end=\" \" 表示输出 Hello 后不要换行，而是在结尾放一个空格，所以第二个 print() 会继续出现在同一行。"
        },
        {
            type: "paragraph",
            text:
                "第二组代码中，end=\"\" 表示什么都不添加。因此三个 print() 会连续输出，最终得到 ABC。"
        },
        {
            type: "heading",
            text: "sep 和 end 有什么区别？"
        },
        {
            type: "paragraph",
            text:
                "现在可以把 sep 和 end 放在一起比较。它们控制的是 print() 的两个不同位置。"
        },
        {
            type: "code",
            language: "python",
            title: "两个参数的区别",
            content:
                `print("A", "B", "C", sep="-")
print("Hello", end=" ")
print("Python")`
        },
        {
            type: "paragraph",
            text:
                "sep 控制的是一次 print() 内部，多个值之间的内容；end 控制的是这一次 print() 输出完成以后，结尾添加什么内容。"
        },
        {
            type: "paragraph",
            text:
                "理解 sep 和 end 的位置，可以帮助你更容易记住它们的作用。可以把一次 print() 想象成一串珠子：值是一颗颗珠子，sep 是穿在珠子之间的线，end 是整串结束后的那个结。两者都不改变珠子本身，只改变它们怎么连、连完之后接什么。"
        },
        {
            type: "code",
            language: "python",
            title: "用 sep 和 end 画一条分隔线",
            content:
                `# sep 把多个值连成一行
print("2026", "10", "05", sep="-")      # 2026-10-05
print("2026", "10", "05", sep="/")      # 2026/10/05
print("a", "b", "c", sep="")            # abc

# end 决定这一行结束后接什么
print("加载中", end="...")
print("完成")                            # 加载中...完成`
        },
        {
            type: "paragraph",
            text:
                "end 最实用的场景是“不换行地连续输出”。默认 end 是换行符，所以每次 print 都会另起一行；把 end 改成空字符串或空格，多次输出就能拼在同一行。做进度条、做表格、做一行行累加的结果，都靠这个。"
        },
        {
            type: "attention",
            title: "sep 和 end 只影响这一次调用",
            content:
                "它们是 print() 的参数，不是全局设置。这次写了 sep=\"-\"，下一次不写就恢复默认。想让整段程序都用一个分隔符，每次都得写一遍——或者用 f-string 自己拼，那反而更清楚。"
        },
        {
            type: "heading",
            text: "把它们组合起来"
        },
        {
            type: "paragraph",
            text:
                "当我们同时使用多个值、sep 和 end 时，就可以对输出结果进行更加精细的控制。"
        },
        {
            type: "code",
            language: "python",
            title: "组合使用",
            content:
                `name = "Alice"
city = "Taipei"
age = 20

print("姓名", name, sep="：")
print("城市", city, sep="：")
print("年龄", age, sep="：")

print("Python", end=" → ")
print("数据处理", end=" → ")
print("机器学习")`
        },
        {
            type: "paragraph",
            text:
                "这里已经开始出现一个非常重要的编程思想：同一个函数并不一定只有一种固定的使用方式。通过参数，我们可以告诉函数，希望它按照什么方式完成工作。"
        },
        {
            type: "note",
            title: "现在先记住这三个规则",
            content:
                "print(value)：输出一个值；print(a, b)：一次输出多个值；sep 和 end：分别控制值之间的分隔方式，以及输出结束后的内容。"
        },
        {
            type: "thinking",
            title: "想一想",
            description:
                "如果把 print(\"Hello Python\") 拆开写成两条语句，分别是 print(\"Hello\") 和 print(\"Python\")，Python 会按照什么顺序执行这两条语句？如果交换它们的位置，输出结果会发生什么变化？"
        },
        {
            type: "practice",
            title: "练习 2：制作标题",
            description:
                "使用 print() 输出一个简单的个人主页标题。要求至少使用一次 sep 或 end。",
            starterCode:
                `print("==========")
print("我的 Python 主页")
print("==========")`,
            answer:
                `print("=" * 24)
print("我的 Python 主页")
print("=" * 24)
print("欢迎", "来到", "我的主页", sep=" · ")`
        },
        {
            type: "practice",
            title: "练习 3：输出一张表格",
            description:
                "使用 print() 输出三行商品信息，每行包含商品名称、价格和数量。尝试使用 sep=\" | \"。",
            starterCode:
                `print("商品", "价格", "数量", sep=" | ")
print("Python书", 59.9, 2, sep=" | ")
print("键盘", 199, 1, sep=" | ")`,
            answer:
                `print("商品", "价格", "数量", sep=" | ")
print("Python书", 59.9, 2, sep=" | ")
print("键盘", 199, 1, sep=" | ")
print("鼠标", 89.9, 3, sep=" | ")`
        },
        {
            type: "practice",
            title: "练习 4：制作个人信息卡",
            description:
                "使用 print() 输出姓名、城市、年龄和职业。要求每一项都使用“标签 + 数据”的形式，并至少使用一次 sep。",
            starterCode:
                `name = "Alice"
city = "Taipei"
age = 20
job = "Student"

# 在这里输出上面四项信息
# 要求：每行是「标签 + 数据」，中间用 sep="：" 连接
# 例如：print("姓名", name, sep="：")

`,
            answer:
                `name = "Alice"
city = "Taipei"
age = 20
job = "Student"
print("========== 个人信息卡 ==========")
print("姓名", name, sep="：")
print("城市", city, sep="：")
print("年龄", age, sep="：")
print("职业", job, sep="：")
print("================================")`
        },
        {
            type: "paragraph",
            text:
                "到这里，你已经不只是知道 print()“可以输出东西”了。你已经开始理解函数、参数以及程序输出之间的关系。"
        },
        {
            type: "paragraph",
            text:
                "在后面的课程中，我们会越来越频繁地使用 print() 来观察程序运行的过程。尤其是在学习变量、条件判断、循环和函数时，print() 会成为一个非常有用的工具。"
        },
        {
            type: "callout",
            title: "这一节真正需要掌握的",
            content:
                "print() 可以输出文本、数字和变量；多个值可以同时输出；sep 控制值之间的分隔符；end 控制输出结束后的内容。更重要的是，开始习惯通过运行程序和观察输出结果来理解代码。"
        }
    ]
};
export default py_01_02;
