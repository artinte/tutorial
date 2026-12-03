/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-04 · 变量与赋值
   ---------------------------------------------------------
   本章第 4 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_04 = {
    id: "py-01-04",
    title: "变量与赋值",
    description:
        "理解为什么程序需要变量，认识变量、对象、赋值和内存之间的关系，建立 Python 最重要的基础心智模型之一。",
    objectives: [
        "解释变量名、对象和赋值之间的关系",
        "用 = 给变量赋值，并读取它的值",
        "区分「重新绑定」和「修改对象」",
    ],
    outcomes: [
        "创建变量、为变量赋值，并通过修改变量观察程序结果变化。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经学会了如何让 Python 输出文字和数字。但是，一个真正的程序不会只输出固定的数据。程序通常需要记住很多信息，例如用户的名字、年龄、商品价格、游戏分数以及计算过程中的结果。"
        },
        {
            type: "paragraph",
            text:
                "如果每次使用数据都把具体内容直接写在代码里，程序会越来越难修改。因此，我们需要一种办法给数据起一个名字。这个名字，就是变量名。"
        },
        {
            type: "heading",
            text: "没有变量会怎么样"
        },
        {
            type: "code",
            language: "python",
            title: "没有变量会怎么样？",
            content:
                `print("Alice")
print("Alice")
print("Alice")`
        },
        {
            type: "paragraph",
            text:
                "如果我们以后想把 Alice 改成 Bob，就需要找到所有出现 Alice 的地方并进行修改。变量可以让我们只保存一次数据，然后在程序的其他地方重复使用它。"
        },
        {
            type: "code",
            language: "python",
            title: "使用变量",
            content:
                `name = "Alice"

print(name)
print(name)
print(name)`
        },
        {
            type: "paragraph",
            text:
                "这里的 name 就是一个变量名。我们可以把它理解成程序里的一个名字，而 \"Alice\" 是这个名字当前关联的数据。"
        },
        {
            type: "paragraph",
            text:
                "变量的价值不只是“少打几个字”。更重要的变化是：数据有了名字，程序就有了一个可以讨论的对象。没有变量时，代码里全是字面量，你没法说“这个用户名”或“那个总价”，只能指着具体的值说事。一旦有了名字，逻辑就能被描述出来。"
        },
        {
            type: "code",
            language: "python",
            title: "从写死到可配置",
            content:
                `# 写死：想换个人就得改三处
print("Alice 下单成功")
print("已通知 Alice")
print("欢迎下次再来，Alice")

# 有变量：只改一处
customer = "Alice"

print(customer, "下单成功")
print("已通知", customer)
print("欢迎下次再来，", customer)`
        },
        {
            type: "paragraph",
            text:
                "这个差别在程序变大时会变得非常明显。一个真实项目里，同一个数据可能出现在几十个地方。如果都写死，改一次就要翻遍全文，而且极容易漏掉一处。改一处就能全局生效，这是变量带来的第一个实际收益。"
        },
        {
            type: "attention",
            title: "先记住变量是什么",
            content:
                "初学阶段，可以先把变量理解成“给数据起的一个名字”。以后我们会逐渐看到，Python 的变量并不是一个简单的盒子，而是一个指向对象的名字。"
        },
        {
            type: "heading",
            text: "赋值时到底发生了什么"
        },
        {
            type: "paragraph",
            text:
                "那么，执行 name = \"Alice\" 的时候，Python 到底做了什么？可以先用一个非常简单的模型理解：Python 在内存中准备好表示 \"Alice\" 的数据，然后让名字 name 与这个数据建立关联。"
        },
        {
            type: "animation",
            title: "变量赋值发生了什么？",
            duration: 2400,
            html:
                `
                <div class="variable-animation">

                    <div class="va-code">
                        <span class="va-code-keyword">
                            name
                        </span>

                        <span class="va-code-operator">
                            =
                        </span>

                        <span class="va-code-value">
                            "Alice"
                        </span>
                    </div>


                    <div class="va-flow">

                        <div class="va-variable-box">

                            <div class="va-box-label">
                                变量名
                            </div>

                            <div class="va-box-value">
                                name
                            </div>

                        </div>


                        <div class="va-arrow">
                            →
                        </div>


                        <div class="va-memory-box">

                            <div class="va-box-label">
                                内存中的对象
                            </div>

                            <div class="va-object-type">
                                str
                            </div>

                            <div class="va-object-value">
                                "Alice"
                            </div>

                        </div>

                    </div>


                    <div class="va-explanation">

                        <div class="va-step">

                            <strong>①</strong>

                            Python 看到变量名
                            <b>name</b>

                        </div>


                        <div class="va-step">

                            <strong>②</strong>

                            Python 准备字符串对象
                            <b>"Alice"</b>

                        </div>


                        <div class="va-step">

                            <strong>③</strong>

                            让变量
                            <b>name</b>
                            与这个对象建立关联

                        </div>


                        <div class="va-step">

                            <strong>④</strong>

                            以后使用
                            <b>name</b>
                            时，Python 就可以找到这个对象

                        </div>

                    </div>

                </div>
                `,
            css:
                `
                .variable-animation {

                    box-sizing: border-box;

                    width: 100%;

                    padding: 24px;

                    background: #f7f9fc;

                    border: 1px solid #dce4ec;

                    border-radius: 8px;

                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;

                }


                .va-code {

                    display: inline-flex;

                    align-items: center;

                    gap: 8px;

                    padding: 10px 14px;

                    margin-bottom: 28px;

                    background: #202833;

                    border-radius: 6px;

                    color: #ffffff;

                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;

                    font-size: 14px;

                }


                .va-code-keyword {

                    color: #8ecbff;

                }


                .va-code-operator {

                    color: #ffffff;

                }


                .va-code-value {

                    color: #b7e4a8;

                }


                .va-flow {

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    gap: 18px;

                    min-height: 150px;

                }


                .va-variable-box,
                .va-memory-box {

                    box-sizing: border-box;

                    min-width: 150px;

                    padding: 16px;

                    background: #ffffff;

                    border: 1px solid #ccd7e2;

                    border-radius: 8px;

                    text-align: center;

                    box-shadow:
                        0 4px 14px rgba(
                            30,
                            50,
                            70,
                            0.06
                        );

                }


                .va-memory-box {

                    min-width: 190px;

                }


                .va-box-label {

                    margin-bottom: 8px;

                    color: #7a8794;

                    font-size: 11px;

                }


                .va-box-value {

                    color: #1f2d3d;

                    font-size: 18px;

                    font-weight: 600;

                }


                .va-object-type {

                    margin-bottom: 5px;

                    color: #7c8b99;

                    font-size: 11px;

                }


                .va-object-value {

                    color: #2563eb;

                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;

                    font-size: 18px;

                    font-weight: 600;

                }


                .va-arrow {

                    color: #7d8b99;

                    font-size: 26px;

                }


                .va-explanation {

                    display: grid;

                    gap: 8px;

                    margin-top: 22px;

                }


                .va-step {

                    padding: 9px 12px;

                    background: #ffffff;

                    border-radius: 5px;

                    color: #596776;

                    font-size: 12px;

                    line-height: 1.7;

                }


                .va-step strong {

                    margin-right: 5px;

                    color: #2563eb;

                }


                .va-step b {

                    color: #1f2d3d;

                }


                @media (max-width: 600px) {

                    .variable-animation {

                        padding: 16px;

                    }


                    .va-flow {

                        flex-direction: column;

                        gap: 10px;

                    }


                    .va-arrow {

                        transform: rotate(90deg);

                    }


                    .va-variable-box,
                    .va-memory-box {

                        width: 100%;

                    }

                }
                `,
            js:
                `
                const animation =
                    animationRoot.querySelector(
                        ".variable-animation"
                    );

                if (animation) {

                    const steps =
                        animation.querySelectorAll(
                            ".va-step"
                        );

                    steps.forEach(
                        (step, index) => {

                            step.style.opacity = "0";

                            step.style.transform =
                                "translateY(8px)";

                            setTimeout(
                                () => {

                                    step.style.transition =
                                        "all 0.4s ease";

                                    step.style.opacity = "1";

                                    step.style.transform =
                                        "translateY(0)";

                                },
                                300 + index * 500
                            );

                        }
                    );

                }
                `
        },
        {
            type: "paragraph",
            text:
                "这里暂时不需要记住复杂的内存原理。你只需要知道：程序运行时，数据需要存放在计算机的内存中，而变量提供了一个方便的名字，让我们能够找到并使用这些数据。"
        },
        {
            type: "note",
            title: "关于内存",
            content:
                "可以把内存简单理解成程序运行时存放数据的地方。变量并不是数据本身，而是程序访问数据时使用的名字。"
        },
        {
            type: "paragraph",
            text:
                "这句话值得再拆一层：变量名和对象是两样东西，而且数量不对等。一个对象可以有好几个名字，一个名字在不同时刻也可以指向不同对象。可以用 Python 内置的 id() 看一个对象的“身份证号”，用 is 判断两个名字是不是指向同一个对象。"
        },
        {
            type: "code",
            language: "python",
            title: "两个名字，一个对象",
            content:
                `a = "Alice"
b = a

print(a is b)        # True   两个名字指向同一个对象
print(id(a) == id(b))  # True

a = "Bob"            # a 改指别处，b 不受影响
print(a)             # Bob
print(b)             # Alice  仍然指向原来那个对象
print(a is b)        # False`
        },
        {
            type: "paragraph",
            text:
                "最后三行是这个模型的关键。把 a 重新指向 \"Bob\" 时，b 完全没有变——因为没有“修改字符串”这件事，只是 a 换了个目标。所以“给变量赋值”准确的说法是“让这个名字指向一个新的对象”，而不是“把值放进一个盒子里”。"
        },
        {
            type: "attention",
            title: "为什么这个区别重要",
            content:
                "如果变量真是盒子，那给盒子换个内容，所有看到这个盒子的人都会看到新内容。但 Python 里名字只是标签，换标签不影响别人手里的标签。理解这一点，以后学列表、字典时就不会被“为什么改了一个，另一个也变了”弄糊涂——那类对象可以被原地修改，和字符串、数字不同。"
        },
        {
            type: "paragraph",
            text:
                "还有一个小实验能加深印象：Python 会把一些常用的小整数和短字符串缓存起来复用，所以两个分别写出来的 256 可能指向同一个对象。但这属于实现细节，不要依赖它来判断程序逻辑——判断值相等永远用 ==，is 只用来判断“是不是同一个对象”。"
        },
        {
            type: "code",
            language: "python",
            title: "== 和 is 不是一回事",
            content:
                `x = 256
y = 256

print(x == y)    # True   值相等
print(x is y)    # True   恰好是同一个对象（小整数被复用）

p = [1, 2]
q = [1, 2]

print(p == q)    # True   内容相同
print(p is q)    # False  是两个不同的对象`
        },
        {
            type: "heading",
            text: "= 不是数学里的等号"
        },
        {
            type: "paragraph",
            text:
                "接下来再看 =。Python 中的 = 叫做赋值运算符。它和数学中的等号并不完全一样。写成 name = \"Alice\"，并不是在问“name 是否等于 Alice”，而是在告诉 Python：让 name 关联到 \"Alice\"。"
        },
        {
            type: "code",
            language: "python",
            title: "赋值不是数学等号",
            content:
                `age = 20

print(age)`
        },
        {
            type: "paragraph",
            text:
                "赋值通常可以理解成一个从右向左发生的过程。Python 会先得到右边的值，再让左边的变量名与这个值建立关联。"
        },
        {
            type: "code",
            language: "python",
            title: "先计算，再赋值",
            content:
                `price = 100
quantity = 3

total = price * quantity

print(total)`
        },
        {
            type: "paragraph",
            text:
                "执行 total = price * quantity 时，Python 会先找到 price 和 quantity 当前对应的数据，计算 100 × 3，得到 300，然后让 total 与计算得到的结果建立关联。"
        },
        {
            type: "animation",
            title: "total = price * quantity",
            duration: 1600,
            html:
                `
                <div class="assignment-animation">

                    <div class="aa-code">
                        total = price * quantity
                    </div>


                    <div class="aa-row">

                        <div class="aa-item">
                            <div class="aa-name">
                                price
                            </div>

                            <div class="aa-value">
                                100
                            </div>
                        </div>


                        <div class="aa-symbol">
                            ×
                        </div>


                        <div class="aa-item">
                            <div class="aa-name">
                                quantity
                            </div>

                            <div class="aa-value">
                                3
                            </div>
                        </div>


                        <div class="aa-symbol">
                            =
                        </div>


                        <div class="aa-item aa-result">
                            <div class="aa-name">
                                total
                            </div>

                            <div class="aa-value">
                                300
                            </div>
                        </div>

                    </div>


                    <div class="aa-caption">
                        先找到数据 → 计算 → 得到结果 → 让 total 关联结果
                    </div>

                </div>
                `,
            css:
                `
                .assignment-animation {

                    box-sizing: border-box;

                    width: 100%;

                    padding: 24px;

                    background: #f7f9fc;

                    border: 1px solid #dce4ec;

                    border-radius: 8px;

                }


                .aa-code {

                    margin-bottom: 24px;

                    padding: 11px 14px;

                    background: #202833;

                    border-radius: 6px;

                    color: #ffffff;

                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;

                    font-size: 13px;

                }


                .aa-row {

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    gap: 12px;

                    flex-wrap: wrap;

                }


                .aa-item {

                    min-width: 82px;

                    padding: 12px;

                    background: #ffffff;

                    border: 1px solid #d5dee7;

                    border-radius: 7px;

                    text-align: center;

                }


                .aa-name {

                    margin-bottom: 5px;

                    color: #7a8794;

                    font-size: 11px;

                }


                .aa-value {

                    color: #1f2d3d;

                    font-size: 18px;

                    font-weight: 600;

                }


                .aa-symbol {

                    color: #8492a0;

                    font-size: 20px;

                }


                .aa-result {

                    border-color: #9dbce0;

                    background: #f2f7ff;

                }


                .aa-caption {

                    margin-top: 20px;

                    text-align: center;

                    color: #687786;

                    font-size: 12px;

                }


                @media (max-width: 600px) {

                    .aa-row {

                        gap: 8px;

                    }

                    .aa-item {

                        min-width: 65px;

                    }

                }
                `,
            js:
                `
                const box =
                    animationRoot.querySelector(
                        ".assignment-animation"
                    );

                if (box) {

                    const items =
                        box.querySelectorAll(
                            ".aa-item"
                        );

                    items.forEach(
                        (item, index) => {

                            item.style.opacity = "0";

                            setTimeout(
                                () => {

                                    item.style.transition =
                                        "opacity 0.4s ease";

                                    item.style.opacity = "1";

                                },
                                index * 400
                            );

                        }
                    );

                }
                `
        },
        {
            type: "paragraph",
            text:
                "最能说明“= 不是等号”的，是这一行：x = x + 5。在数学课上，这个式子会被判错——哪有一个数等于它自己加五？但在 Python 里它完全合法，而且非常常用。因为它不是等式，而是一道指令：先算出右边 x + 5 的结果，再让 x 指向那个新结果。"
        },
        {
            type: "code",
            language: "python",
            title: "数学上不成立，程序里很正常",
            content:
                `x = 10
x = x + 5

print(x)      # 15`
        },
        {
            type: "paragraph",
            text:
                "既然右边总是先算，那右边的 x 和左边的 x 其实是“两个时刻的同一个名字”。右边用的是旧的 x（10），算完得到 15，再把这个 15 交给新的 x。理解了这一点，x = x + 1 这种“让变量自己加一”的写法就一点也不神秘了。"
        },
        {
            type: "paragraph",
            text:
                "因为“自己加一”太常见，Python 提供了简写：x += 1 等价于 x = x + 1。同类的还有 -=、*=、/=、//=、%=。这种写法不只是省字，也让“在原值上累加”这个意图更明显。"
        },
        {
            type: "code",
            language: "python",
            title: "累加与简写",
            content:
                `count = 0
count += 1
count += 1

print(count)      # 2

n = 17
n //= 5
print(n)          # 3

s = 5
s *= 3
print(s)          # 15`
        },
        {
            type: "attention",
            title: "= 和 == 打错一个字符就会出大问题",
            content:
                "想比较时写成 =，会变成赋值——判断条件失效，但程序照样运行；想赋值时写成 ==，会得到一个布尔值，变量根本没被赋值。两种都不报错，只是行为完全不同。遇到“条件永远成立”或“变量莫名其妙是 True/False”的怪现象，先回头检查这两个符号。"
        },
        {
            type: "code",
            language: "python",
            title: "比较：用 ==",
            content:
                `name = "Alice"      # 赋值：让 name 指向 "Alice"
print(name == "Alice")   # 比较：问“是不是相等”，得到 True

print(name == "Bob")     # False`
        },
        {
            type: "heading",
            text: "重新赋值"
        },
        {
            type: "paragraph",
            text:
                "变量最大的价值之一，是让程序可以在运行过程中保存不断变化的数据。变量保存的数据发生变化时，我们可以让变量重新关联到新的数据。"
        },
        {
            type: "code",
            language: "python",
            title: "变量可以重新赋值",
            content:
                `score = 60

print(score)

score = 90

print(score)`
        },
        {
            type: "paragraph",
            text:
                "这里不是把数字 60 直接“变成”90，而是变量 score 原来关联 60，后来又重新关联到了 90。对于初学者来说，可以先把它理解成：变量的指向发生了变化。"
        },
        {
            type: "paragraph",
            text:
                "变量也可以参与计算。执行 x = x + 5 时，Python 会先读取 x 当前的值，再进行加法，最后把新的结果重新赋给 x。"
        },
        {
            type: "code",
            language: "python",
            title: "变量参与计算",
            content:
                `x = 10

print(x)

x = x + 5

print(x)

x = x * 2

print(x)`
        },
        {
            type: "thinking",
            title: "想一想",
            description:
                "执行 x = x + 5 时，右边的 x 和左边的 x 是同一个变量吗？Python 为什么可以先读取 x，再把新的结果重新赋给 x？"
        },
        {
            type: "heading",
            text: "变量可以保存不同类型的数据"
        },
        {
            type: "paragraph",
            text:
                "变量并不只能保存数字，也可以保存字符串、布尔值以及以后会学习到的列表、字典、函数和其他对象。Python 会根据实际数据决定它是什么类型，因此我们不需要提前告诉 Python 这个变量只能保存哪一种类型的数据。"
        },
        {
            type: "code",
            language: "python",
            title: "变量可以保存不同类型的数据",
            content:
                `name = "Alice"
age = 20
height = 1.68
is_student = True

print(name)
print(age)
print(height)
print(is_student)`
        },
        {
            type: "paragraph",
            text:
                "这也是 Python 比较方便的地方。我们可以直接创建变量，不需要像一些编程语言那样先写一大段类型声明。"
        },
        {
            type: "code",
            language: "python",
            title: "查看变量的类型",
            content:
                `name = "Alice"
age = 20
height = 1.68
is_student = True

print(type(name))
print(type(age))
print(type(height))
print(type(is_student))`
        },
        {
            type: "paragraph",
            text:
                "一个变量在程序运行过程中也可以重新关联到其他类型的数据。例如，x 一开始关联一个整数，之后也可以重新关联一个字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "变量可以重新绑定",
            content:
                `x = 100

print(x)
print(type(x))

x = "Hello"

print(x)
print(type(x))`
        },
        {
            type: "attention",
            title: "变量不是固定的盒子",
            content:
                "初学时可以把变量想象成一个装数据的盒子，这个比喻很好理解。但随着学习深入，你会发现更准确的说法是：变量名与对象建立关联。变量可以重新绑定到另一个对象。"
        },
        {
            type: "heading",
            text: "多个变量与同时赋值"
        },
        {
            type: "paragraph",
            text:
                "Python 还允许多个变量同时赋值。这种写法非常方便，也能帮助我们理解“多个名字可以分别关联不同对象”。"
        },
        {
            type: "code",
            language: "python",
            title: "多个变量",
            content:
                `x = 10
y = 20

print(x)
print(y)

x = x + 5

print(x)
print(y)`
        },
        {
            type: "code",
            language: "python",
            title: "同时赋值",
            content:
                `a = 10
b = 20

a, b = b, a

print(a)
print(b)`
        },
        {
            type: "paragraph",
            text:
                "a, b = b, a 看起来有一点特别。可以先把它理解成 Python 会先取得右边的两个值，再把它们分别赋给左边的两个变量，因此不需要我们自己创建一个临时变量。"
        },
        {
            type: "code",
            language: "python",
            title: "变量交换",
            content:
                `a = 10
b = 20

a, b = b, a

print("a =", a)
print("b =", b)`
        },
        {
            type: "heading",
            text: "变量命名"
        },
        {
            type: "paragraph",
            text:
                "变量名也需要遵守一定的规则。一般来说，变量名应该能够表达它保存的数据含义。看到 total、price、username 这样的名字，其他程序员通常能够快速知道它们大概表示什么。"
        },
        {
            type: "code",
            language: "python",
            title: "好的变量名",
            content:
                `username = "Alice"
age = 20
product_price = 99.9
total_price = product_price * 3

print(username)
print(total_price)`
        },
        {
            type: "attention",
            title: "变量命名建议",
            content:
                "变量名尽量表达含义。不要为了省几个字符，把 name 写成 n、total_price 写成 tp。代码短一点并不一定更容易理解。"
        },
        {
            type: "code",
            language: "python",
            title: "变量名的基本规则",
            content:
                `user_name = "Alice"
age2 = 20
total_price = 99.9

# 下面这些写法不推荐或不能使用

# 2age = 20
# user-name = "Alice"
# class = "Python"`
        },
        {
            type: "concepts",
            items: [
                "变量：程序中用于访问数据的名字。",
                "对象：程序运行时实际存在的数据。",
                "内存：程序运行时保存数据的地方。",
                "赋值：让变量名与某个对象建立关联。",
                "=：赋值运算符，不是数学意义上的等号。",
                "重新赋值：让变量重新关联到另一个对象。",
                "Python 不需要提前声明变量类型。",
                "变量名应该尽量表达数据的含义。"
            ]
        },
        {
            type: "note",
            title: "这一节真正要理解的东西",
            content:
                "暂时不要纠结 Python 内部复杂的内存管理。现在只需要建立一个简单模型：数据运行时会存在于内存中，变量是我们访问这些数据的名字，而赋值就是让变量与数据建立关联。"
        },
        {
            type: "practice",
            title: "练习 8：个人信息",
            description:
                "创建 name、age、city、height 四个变量，并分别保存你的姓名、年龄、城市和身高，然后把它们打印出来。",
            starterCode:
                `name = ""
age = 0
city = ""
height = 0.0

print(name)
print(age)
print(city)
print(height)`,
            answer:
                `name = "Alice"
age = 20
city = "Taipei"
height = 1.68
print(name)
print(age)
print(city)
print(height)`
        },
        {
            type: "practice",
            title: "练习 9：计算总价",
            description:
                "创建 price 和 quantity 两个变量，计算商品总价，并把计算结果保存到 total 变量中。",
            starterCode:
                `price = 99.9
quantity = 3

# 在这里创建 total

print(total)`,
            answer:
                `price = 99.9
quantity = 3
total = price * quantity
print(total)`
        },
        {
            type: "practice",
            title: "练习 10：修改变量",
            description:
                "让 score 先保存 60，然后把它重新赋值为 90，最后输出修改后的结果。",
            starterCode:
                `score = 60

print(score)

# 在这里重新赋值

print(score)`,
            answer:
                `score = 60
print(score)
score = 90
print(score)`
        },
        {
            type: "practice",
            title: "练习 11：交换变量",
            description:
                "让 a 最终变成 20，b 最终变成 10。尝试使用 Python 的同时赋值完成交换。",
            starterCode:
                `a = 10
b = 20

# 在这里完成交换

print("a =", a)
print("b =", b)`,
            answer:
                `a = 10
b = 20
a, b = b, a
print("a =", a)
print("b =", b)`
        },
        {
            type: "thinking",
            title: "最后想一想",
            description:
                "如果程序没有变量，只能把所有数据直接写进代码里，那么当程序越来越复杂时，会发生什么？为什么变量会成为几乎所有程序都离不开的工具？"
        },
        {
            type: "callout",
            title: "本节小结",
            content:
                "变量让程序能够记住和重复使用数据。执行 name = \"Alice\" 时，可以先理解为 Python 在内存中准备数据，并让变量名 name 与这个对象建立关联。变量可以重新赋值，也可以参与计算。理解“变量名 → 对象 → 内存”这条基本关系，是继续学习 Python 的重要基础。"
        }
    ]
};
export default py_01_04;
