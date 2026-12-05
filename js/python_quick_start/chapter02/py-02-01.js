/* PYTHON QUICK START · 第 02 章 · py-02-01 */
export const py_02_01 = {

            id: "py-02-01",

            title: "比较与布尔逻辑",

            description:
                "系统掌握 Python 的布尔值、比较运算符与逻辑运算。你将从真实业务判断出发，理解表达式如何产生 True 或 False，区分赋值与比较，掌握 and、or、not 的组合规则、运算优先级、短路求值、链式比较和真值测试，并学会把这些知识用于登录校验、成绩判断、资格审核和数据筛选，为 if 分支与循环控制建立可靠基础。",

            content: [

                {
                    type: "paragraph",

                    text:
                        "程序和人一样，经常需要做判断。例如：用户是否已经登录？年龄是否达到要求？成绩是否及格？库存是否还有商品？一个程序真正开始变得“聪明”，往往就是从能够根据条件做出不同选择开始的。"
                },


                {
                    type: "paragraph",

                    text:
                        "在 Python 中，这类判断最终经常会得到两个结果之一：True 或 False。True 表示条件成立，False 表示条件不成立。它们就是 Python 中最基本的布尔值。"
                },


                {
                    type: "paragraph",
                    text: "True 和 False 不只是屏幕上显示出来的两个英文单词，它们是 Python 中真正的数据值，所属类型是 bool。表达式 age >= 18 并不是一句普通描述，而是一段可以被 Python 执行的计算：解释器先读取 age 的值，再与 18 进行比较，最后产生一个布尔结果。这个结果既可以直接交给 print() 显示，也可以保存到变量中，供后续代码反复使用。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "把判断结果保存起来",
                    code: `age = 20
is_adult = age >= 18

print(is_adult)
print(type(is_adult))`
                },
                {
                    type: "paragraph",
                    text: "运行后会看到 True 和 <class 'bool'>。这说明 is_adult 保存的不是字符串 \"True\"，而是一个布尔值。字符串是文本，布尔值是逻辑结果。后续使用条件语句时，Python 会直接根据布尔值决定执行路径，不需要先把它转换成文字。"
                },



                {
                    type: "heading",

                    text:
                        "什么是 True 和 False？"
                },


                {
                    type: "paragraph",

                    text:
                        "布尔值是 Python 中非常重要的一种数据类型，英文叫 bool。它只有两个基本值：True 和 False。注意这里的 T 和 F 必须大写，因为 True 和 False 是 Python 中专门表示布尔值的关键字。"
                },


                {
                    type: "animation",

                    title:
                        "一个条件是怎样变成 True 或 False 的？",

                    duration: 2600,

                    html:
                        `
                <div class="boolean-animation">

                    <div class="boolean-value boolean-left">
                        age
                    </div>

                    <div class="boolean-operator">
                        >=
                    </div>

                    <div class="boolean-value boolean-number">
                        18
                    </div>

                    <div class="boolean-equals">
                        →
                    </div>

                    <div class="boolean-result">
                        True
                    </div>

                </div>
                `,

                    css:
                        `
                .boolean-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .boolean-value,
                .boolean-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 72px;
                    height: 54px;
                    padding: 0 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-size: 18px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .boolean-operator {
                    color: #3776AB;
                    font-size: 20px;
                    font-weight: 700;
                    opacity: 0;
                }

                .boolean-equals {
                    color: #9aa8b5;
                    font-size: 22px;
                    opacity: 0;
                }

                .boolean-result {
                    min-width: 82px;
                    color: #16834b;
                    border-color: #cfe8da;
                    background: #f4fbf7;
                }
                `,

                    js:
                        `
                const left =
                    animationRoot.querySelector(
                        ".boolean-left"
                    );

                const operator =
                    animationRoot.querySelector(
                        ".boolean-operator"
                    );

                const number =
                    animationRoot.querySelector(
                        ".boolean-number"
                    );

                const arrow =
                    animationRoot.querySelector(
                        ".boolean-equals"
                    );

                const result =
                    animationRoot.querySelector(
                        ".boolean-result"
                    );


                setTimeout(() => {

                    left.style.opacity = "1";
                    left.style.transform =
                        "translateY(0)";
                    left.style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    operator.style.opacity = "1";
                    operator.style.transition =
                        "opacity 250ms ease";

                }, 650);


                setTimeout(() => {

                    number.style.opacity = "1";
                    number.style.transform =
                        "translateY(0)";
                    number.style.transition =
                        "all 300ms ease";

                }, 900);


                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transition =
                        "opacity 250ms ease";

                }, 1350);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 1700);
                `
                },


                {
                    type: "code",

                    language: "python",

                    title: "比较运算最基础的例子",

                    code:
                        `age = 20

print(age >= 18)
print(age == 20)
print(age != 30)
print(age < 10)`
                },


                {
                    type: "paragraph",

                    text:
                        "运行这些代码以后，每一个比较表达式都会得到一个布尔值。比如 age >= 18 的结果是 True，因为 20 确实大于等于 18；而 age < 10 的结果是 False，因为 20 并不小于 10。"
                },


                {
                    type: "paragraph",
                    text: "比较运算符可以分成两类来理解。== 和 != 关注两个值是否相同；>、<、>=、<= 关注两个值之间的大小关系。比较表达式左右两侧通常是变量、常量或其他计算表达式。例如 price * quantity >= 100，Python 会先计算乘法，再判断总价是否达到 100。比较的结果仍然是 True 或 False，因此比较运算可以直接嵌入更复杂的条件中。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "把比较运算用于真实数据",
                    code: `price = 29.9
quantity = 4
total = price * quantity

print(total >= 100)
print(quantity > 0)
print(price != 0)`
                },
                {
                    type: "paragraph",
                    text: "这里先计算商品总价，再判断是否达到 100 元；第二个表达式检查购买数量是否大于 0；第三个表达式检查单价是否不等于 0。你可以把比较理解为一个统一的接口：不管左右两边的值来自哪里，只要比较有意义，最终就会得到一个可供程序使用的判断结果。"
                },
                {
                    type: "callout",
                    title: "比较不同类型的数据要谨慎",
                    text: "Python 可以比较整数和浮点数，例如 10 == 10.0 的结果是 True；但不能直接用 < 或 > 比较整数与普通字符串，例如 18 < \"20\" 会产生 TypeError。用户输入通常是字符串，需要先使用 int() 或 float() 转换，再进行数值比较。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "先转换输入，再进行比较",
                    code: `age_text = "20"
age = int(age_text)

print(age >= 18)`
                },



                {
                    type: "concepts",

                    items: [

                        "True：表示真，条件成立",

                        "False：表示假，条件不成立",

                        "==：判断两个值是否相等",

                        "!=：判断两个值是否不相等",

                        ">：判断左边是否大于右边",

                        "<：判断左边是否小于右边",

                        ">=：判断左边是否大于或等于右边",

                        "<=：判断左边是否小于或等于右边"

                    ]
                },


                {
                    type: "heading",

                    text:
                        "= 和 == 千万不要混淆"
                },


                {
                    type: "paragraph",

                    text:
                        "这里有一个 Python 初学者非常容易犯的错误：把 = 和 == 搞混。它们看起来非常接近，但作用完全不同。一个是赋值，一个是比较。"
                },


                {
                    type: "animation",

                    title:
                        "赋值和比较到底有什么区别？",

                    duration: 3000,

                    html:
                        `
                <div class="assignment-animation">

                    <div class="assignment-row">

                        <div class="assignment-label">
                            x = 10
                        </div>

                        <div class="assignment-arrow">
                            →
                        </div>

                        <div class="assignment-box">
                            <span class="assignment-name">
                                x
                            </span>

                            <span class="assignment-value">
                                10
                            </span>
                        </div>

                    </div>


                    <div class="assignment-divider">
                    </div>


                    <div class="assignment-row">

                        <div class="assignment-label">
                            x == 10
                        </div>

                        <div class="assignment-arrow">
                            →
                        </div>

                        <div class="comparison-result">
                            True
                        </div>

                    </div>

                </div>
                `,

                    css:
                        `
                .assignment-animation {
                    box-sizing: border-box;
                    min-height: 220px;
                    padding: 24px 30px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 18px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .assignment-row {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 14px;
                }

                .assignment-label {
                    min-width: 100px;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 16px;
                    font-weight: 600;
                    color: #263544;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .assignment-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }

                .assignment-box {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    min-width: 120px;
                    height: 48px;
                    padding: 0 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .assignment-name {
                    color: #3776AB;
                    font-weight: 700;
                }

                .assignment-value {
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                }

                .assignment-divider {
                    width: 160px;
                    height: 1px;
                    margin: 0 auto;
                    background: #e7edf2;
                    opacity: 0;
                }

                .comparison-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 76px;
                    height: 48px;
                    padding: 0 12px;
                    border: 1px solid #cfe8da;
                    border-radius: 8px;
                    background: #f4fbf7;
                    color: #16834b;
                    font-weight: 700;
                    opacity: 0;
                    transform: translateY(8px);
                }
                `,

                    js:
                        `
                const labels =
                    animationRoot.querySelectorAll(
                        ".assignment-label"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".assignment-arrow"
                    );

                const box =
                    animationRoot.querySelector(
                        ".assignment-box"
                    );

                const divider =
                    animationRoot.querySelector(
                        ".assignment-divider"
                    );

                const result =
                    animationRoot.querySelector(
                        ".comparison-result"
                    );


                setTimeout(() => {

                    labels[0].style.opacity = "1";
                    labels[0].style.transform =
                        "translateY(0)";
                    labels[0].style.transition =
                        "all 300ms ease";

                }, 250);


                setTimeout(() => {

                    arrows[0].style.opacity = "1";
                    arrows[0].style.transition =
                        "opacity 250ms ease";

                }, 650);


                setTimeout(() => {

                    box.style.opacity = "1";
                    box.style.transform =
                        "translateY(0)";
                    box.style.transition =
                        "all 300ms ease";

                }, 900);


                setTimeout(() => {

                    divider.style.opacity = "1";
                    divider.style.transition =
                        "opacity 250ms ease";

                }, 1350);


                setTimeout(() => {

                    labels[1].style.opacity = "1";
                    labels[1].style.transform =
                        "translateY(0)";
                    labels[1].style.transition =
                        "all 300ms ease";

                }, 1550);


                setTimeout(() => {

                    arrows[1].style.opacity = "1";
                    arrows[1].style.transition =
                        "opacity 250ms ease";

                }, 1900);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 2200);
                `
                },


                {
                    type: "code",

                    language: "python",

                    title: "比较和赋值",

                    code:
                        `x = 10

print(x == 10)
print(x != 10)`
                },


                {
                    type: "callout",

                    title:
                        "一定要记住",

                    text:
                        "= 是赋值，== 是比较。x = 10 是把 10 放进变量 x；x == 10 是询问 x 里面是不是 10。"
                },


                {
                    type: "paragraph",
                    text: "可以用一个完整的小流程记住两者的区别：先通过 = 把数据保存到变量中，再通过 == 检查变量当前保存的值是否符合预期。赋值语句通常会改变变量所关联的值；比较表达式不会修改变量，而是生成一个判断结果。把这两种操作混在一起，是初学者在写条件表达式时最常见的错误之一。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "先赋值，再判断",
                    code: `password = "python123"

is_correct = password == "python123"

print(is_correct)
print(password)`
                },
                {
                    type: "paragraph",
                    text: "上面的 is_correct 保存了比较结果，但 password 仍然是原来的字符串。比较不会把 password 改成 True，也不会把密码内容覆盖掉。阅读代码时，可以把单个等号读作“把右边的值保存给左边的变量”，把两个等号读作“检查左右两边是否相等”。"
                },



                {
                    type: "heading",

                    text:
                        "使用 and、or、not 组合条件"
                },


                {
                    type: "paragraph",

                    text:
                        "现实中的判断往往不会只有一个条件。例如，一个网站可能要求用户已经成年，并且已经购买了门票，才能进入某个活动。又或者，只要用户是管理员，或者拥有特殊权限，就允许执行某项操作。"
                },


                {
                    type: "paragraph",
                    text: "三个逻辑运算符分别表达不同的判断关系。and 表示“并且”：左右两边都成立，整个表达式才成立；or 表示“或者”：左右两边至少有一边成立，整个表达式就成立；not 表示“取反”：把原来的真变成假，把原来的假变成真。它们解决的不是数值计算问题，而是多个条件之间应该如何组合的问题。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "三个逻辑运算符的基本用法",
                    code: `has_account = True
has_paid = False
is_admin = False

print(has_account and has_paid)
print(has_account or is_admin)
print(not has_paid)`
                },
                {
                    type: "paragraph",
                    text: "第一行结果为 False，因为 and 要求两边都为 True；第二行结果为 True，因为 or 只要求至少一边为 True；第三行结果为 True，因为 not 将 has_paid 当前的 False 反转了。理解这三个规则后，可以先在纸上判断结果，再运行代码验证自己的推理。"
                },
                {
                    type: "heading",
                    text: "用真值表检查逻辑组合"
                },
                {
                    type: "paragraph",
                    text: "当条件数量增加时，凭直觉判断容易出错。真值表可以把每种输入组合逐一列出来。对于两个条件 A 和 B，and 只有在 True、True 这一行得到 True；or 除了 False、False 这一行以外都会得到 True。not 只需要看一个条件，并返回相反的结果。"
                },
                {
                    type: "concepts",
                    items: [
                        "A and B：两边都为 True，结果才为 True",
                        "A or B：至少一边为 True，结果就为 True",
                        "not A：反转 A 的布尔结果",
                        "A and not B：A 成立，并且 B 不成立",
                        "A or B：满足任意一个条件即可"
                    ]
                },
                {
                    type: "paragraph",
                    text: "组合条件时，建议先把业务规则用自然语言说清楚，再把关键词映射到运算符。“必须同时满足”通常对应 and；“满足其中任意一项”通常对应 or；“不允许、不是、尚未”等否定表达通常需要 not 或 !=。如果一句规则中出现多个“并且”和“或者”，最好使用括号明确分组，不要依赖记忆运算优先级。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "用括号表达清晰的业务规则",
                    code: `age = 22
has_ticket = True
is_blacklisted = False

can_enter = (
    age >= 18
    and has_ticket
    and not is_blacklisted
)

print(can_enter)`
                },



                {
                    type: "animation",

                    title:
                        "多个条件是怎样组合起来的？",

                    duration: 3400,

                    html:
                        `
                <div class="logic-animation">

                    <div class="logic-title">
                        age >= 18
                    </div>

                    <div class="logic-operator">
                        AND
                    </div>

                    <div class="logic-title">
                        has_ticket
                    </div>

                    <div class="logic-arrow">
                        →
                    </div>

                    <div class="logic-result">
                        True
                    </div>

                </div>
                `,

                    css:
                        `
                .logic-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .logic-title {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 105px;
                    height: 52px;
                    padding: 0 12px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 14px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .logic-operator {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 58px;
                    height: 34px;
                    border-radius: 6px;
                    background: #eef5fa;
                    color: #3776AB;
                    font-size: 12px;
                    font-weight: 700;
                    opacity: 0;
                }

                .logic-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }

                .logic-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 76px;
                    height: 52px;
                    padding: 0 12px;
                    border: 1px solid #cfe8da;
                    border-radius: 8px;
                    background: #f4fbf7;
                    color: #16834b;
                    font-size: 16px;
                    font-weight: 700;
                    opacity: 0;
                    transform: translateY(8px);
                }
                `,

                    js:
                        `
                const conditions =
                    animationRoot.querySelectorAll(
                        ".logic-title"
                    );

                const operator =
                    animationRoot.querySelector(
                        ".logic-operator"
                    );

                const arrow =
                    animationRoot.querySelector(
                        ".logic-arrow"
                    );

                const result =
                    animationRoot.querySelector(
                        ".logic-result"
                    );


                setTimeout(() => {

                    conditions[0].style.opacity = "1";
                    conditions[0].style.transform =
                        "translateY(0)";
                    conditions[0].style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    operator.style.opacity = "1";
                    operator.style.transition =
                        "opacity 250ms ease";

                }, 800);


                setTimeout(() => {

                    conditions[1].style.opacity = "1";
                    conditions[1].style.transform =
                        "translateY(0)";
                    conditions[1].style.transition =
                        "all 300ms ease";

                }, 1100);


                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transition =
                        "opacity 250ms ease";

                }, 1700);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 2100);
                `
                },


                {
                    type: "code",

                    language: "python",

                    title: "and / or / not",

                    code:
                        `age = 20
has_ticket = True

print(age >= 18 and has_ticket)
print(age >= 18 or has_ticket)
print(not has_ticket)`
                },


                {
                    type: "concepts",

                    items: [

                        "A and B：A 和 B 都为真时，结果才为真",

                        "A or B：A 和 B 至少一个为真时，结果为真",

                        "not A：把 A 的真假结果反转",

                        "and 可以理解为“并且”",

                        "or 可以理解为“或者”",

                        "not 可以理解为“取反”"

                    ]
                },


                {
                    type: "heading",

                    text:
                        "什么是短路求值？"
                },


                {
                    type: "paragraph",

                    text:
                        "Python 中还有一个非常实用的特性，叫做短路求值。简单来说，如果 Python 已经能够确定整个表达式的结果，就不会继续计算后面的部分。"
                },


                {
                    type: "animation",

                    title:
                        "False and 后面的代码还会执行吗？",

                    duration: 3000,

                    html:
                        `
                <div class="short-circuit-animation">

                    <div class="short-value">
                        False
                    </div>

                    <div class="short-operator">
                        AND
                    </div>

                    <div class="short-function">
                        check()
                    </div>

                    <div class="short-arrow">
                        →
                    </div>

                    <div class="short-result">
                        False
                    </div>

                </div>
                `,

                    css:
                        `
                .short-circuit-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .short-value,
                .short-function,
                .short-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 76px;
                    height: 52px;
                    padding: 0 12px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 14px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .short-operator {
                    color: #3776AB;
                    font-size: 12px;
                    font-weight: 700;
                    opacity: 0;
                }

                .short-function {
                    min-width: 92px;
                    color: #9a5a00;
                    background: #fffaf0;
                    border-color: #f0dfb7;
                }

                .short-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }

                .short-result {
                    color: #b34a4a;
                    background: #fff7f7;
                    border-color: #efd1d1;
                }
                `,

                    js:
                        `
                const value =
                    animationRoot.querySelector(
                        ".short-value"
                    );

                const operator =
                    animationRoot.querySelector(
                        ".short-operator"
                    );

                const functionBox =
                    animationRoot.querySelector(
                        ".short-function"
                    );

                const arrow =
                    animationRoot.querySelector(
                        ".short-arrow"
                    );

                const result =
                    animationRoot.querySelector(
                        ".short-result"
                    );


                setTimeout(() => {

                    value.style.opacity = "1";
                    value.style.transform =
                        "translateY(0)";
                    value.style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    operator.style.opacity = "1";
                    operator.style.transition =
                        "opacity 250ms ease";

                }, 750);


                setTimeout(() => {

                    functionBox.style.opacity = "0.45";
                    functionBox.style.transform =
                        "translateY(0)";
                    functionBox.style.transition =
                        "all 300ms ease";

                }, 1100);


                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transition =
                        "opacity 250ms ease";

                }, 1550);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 1950);
                `
                },


                {
                    type: "code",

                    language: "python",

                    title: "观察短路求值",

                    code:
                        `def check():
    print("check() 被执行")
    return True


print(False and check())

print(True or check())`
                },


                {
                    type: "paragraph",

                    text:
                        "运行这段代码时，你会发现 check() 并没有被执行。对于 False and check()，左边已经是 False，整个表达式不可能变成 True，所以 Python 不需要继续计算右边。"
                },


                {
                    type: "paragraph",

                    text:
                        "同样，对于 True or check()，左边已经是 True，整个表达式一定为 True，因此 Python 也不会继续执行 check()。这就是短路求值。"
                },


                {
                    type: "paragraph",
                    text: "短路求值不仅能减少不必要的计算，还能帮助我们安全地组织条件。比如先检查一个变量是否为 None，再访问它的属性；或者先检查列表是否非空，再读取第一个元素。因为 and 会在左边为假时停止，后面的表达式就不会被执行，这样可以避免对不存在的数据进行访问。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "利用短路求值保护后续操作",
                    code: `username = "alice"

if username is not None and len(username) > 0:
    print("用户名有效")`
                },
                {
                    type: "paragraph",
                    text: "这里的判断顺序非常重要。Python 先判断 username is not None；只有它成立，才会继续计算 len(username) > 0。如果 username 是 None，and 的结果已经确定为 False，len(None) 就不会执行，因此不会产生类型错误。这种把“前置条件”放在左侧的写法，在实际项目中非常常见。"
                },
                {
                    type: "callout",
                    title: "短路不是跳过整个表达式",
                    text: "短路只会停止计算尚未执行的后续部分。左侧表达式仍然会执行一次；如果左侧已经决定了整体结果，右侧才会被跳过。调试时可以通过函数中的 print() 观察某个函数是否真的被调用。"
                },



                {
                    type: "callout",

                    title:
                        "记住这个规律",

                    text:
                        "and 遇到左边 False 时可能提前结束；or 遇到左边 True 时可能提前结束。"
                },


                {
                    type: "heading",

                    text:
                        "Python 支持链式比较"
                },


                {
                    type: "paragraph",

                    text:
                        "Python 还有一个非常方便的语法：链式比较。比如我们想判断一个人的年龄是否同时满足“大于等于 18 岁”和“小于 60 岁”，可以直接写成 18 <= age < 60。"
                },


                {
                    type: "animation",

                    title:
                        "18 <= age < 60 是什么意思？",

                    duration: 3200,

                    html:
                        `
                <div class="chain-animation">

                    <div class="chain-number">
                        18
                    </div>

                    <div class="chain-operator">
                        ≤
                    </div>

                    <div class="chain-age">
                        age = 25
                    </div>

                    <div class="chain-operator">
                        <
                    </div>

                    <div class="chain-number">
                        60
                    </div>

                    <div class="chain-arrow">
                        →
                    </div>

                    <div class="chain-result">
                        True
                    </div>

                </div>
                `,

                    css:
                        `
                .chain-animation {
                    box-sizing: border-box;
                    min-height: 190px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    flex-wrap: wrap;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .chain-number,
                .chain-age,
                .chain-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 54px;
                    height: 48px;
                    padding: 0 10px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 14px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .chain-age {
                    min-width: 88px;
                    color: #3776AB;
                }

                .chain-operator {
                    color: #3776AB;
                    font-size: 18px;
                    font-weight: 700;
                    opacity: 0;
                }

                .chain-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }

                .chain-result {
                    min-width: 68px;
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }
                `,

                    js:
                        `
                const numbers =
                    animationRoot.querySelectorAll(
                        ".chain-number"
                    );

                const age =
                    animationRoot.querySelector(
                        ".chain-age"
                    );

                const operators =
                    animationRoot.querySelectorAll(
                        ".chain-operator"
                    );

                const arrow =
                    animationRoot.querySelector(
                        ".chain-arrow"
                    );

                const result =
                    animationRoot.querySelector(
                        ".chain-result"
                    );


                setTimeout(() => {

                    numbers[0].style.opacity = "1";
                    numbers[0].style.transform =
                        "translateY(0)";
                    numbers[0].style.transition =
                        "all 300ms ease";

                }, 250);


                setTimeout(() => {

                    operators[0].style.opacity = "1";
                    operators[0].style.transition =
                        "opacity 250ms ease";

                }, 650);


                setTimeout(() => {

                    age.style.opacity = "1";
                    age.style.transform =
                        "translateY(0)";
                    age.style.transition =
                        "all 300ms ease";

                }, 900);


                setTimeout(() => {

                    operators[1].style.opacity = "1";
                    operators[1].style.transition =
                        "opacity 250ms ease";

                }, 1350);


                setTimeout(() => {

                    numbers[1].style.opacity = "1";
                    numbers[1].style.transform =
                        "translateY(0)";
                    numbers[1].style.transition =
                        "all 300ms ease";

                }, 1600);


                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transition =
                        "opacity 250ms ease";

                }, 2050);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 2350);
                `
                },


                {
                    type: "code",

                    language: "python",

                    title: "链式比较",

                    code:
                        `age = 25

print(18 <= age < 60)

score = 86

print(0 <= score <= 100)`
                },


                {
                    type: "paragraph",

                    text:
                        "这种写法非常接近数学中的表达方式，也符合 Python 强调可读性的设计思想。相比写成两个比较条件再使用 and，链式比较有时候会更加简洁。"
                },


                {
                    type: "paragraph",
                    text: "链式比较适合描述一个值必须落在某个范围内的情况。18 <= age < 60 可以读作“age 大于等于 18，并且小于 60”。它并不是把三个数字从左到右随意比较，而是同时检查相邻的两个关系。边界符号决定临界值是否包含在范围中：18 <= age 包含 18，age < 60 则不包含 60。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "检查年龄是否处于指定范围",
                    code: `age = 18

print(18 <= age < 60)
print(18 < age < 60)
print(18 <= age <= 60)`
                },
                {
                    type: "paragraph",
                    text: "当 age 等于 18 时，第一个表达式为 True，第二个表达式为 False，第三个表达式也为 True。由此可见，范围判断不仅要关注数字，还要仔细选择 < 还是 <=。在成绩区间、折扣门槛、温度范围、日期范围等问题中，边界条件往往决定程序是否正确。"
                },
                {
                    type: "callout",
                    title: "链式比较的含义",
                    text: "a < b < c 表示 a < b 且 b < c。Python 会按链式比较规则处理，并且中间表达式只计算一次。"
                },



                {
                    type: "heading",

                    text:
                        "什么是真值？"
                },


                {
                    type: "paragraph",

                    text:
                        "到这里，我们知道 True 和 False 是布尔值。但 Python 中还有一个很有意思的规则：很多其他类型的数据，也可以被 Python 判断成“真”或者“假”。这种判断叫做真值测试，也就是 Truth Value Testing。"
                },


                {
                    type: "animation",

                    title:
                        "不同的数据，也可以被判断成 True 或 False",

                    duration: 3600,

                    html:
                        `
                <div class="truth-animation">

                    <div class="truth-item truth-zero">

                        <div class="truth-value">
                            0
                        </div>

                        <div class="truth-arrow">
                            →
                        </div>

                        <div class="truth-result false">
                            False
                        </div>

                    </div>


                    <div class="truth-item truth-text">

                        <div class="truth-value">
                            "Python"
                        </div>

                        <div class="truth-arrow">
                            →
                        </div>

                        <div class="truth-result true">
                            True
                        </div>

                    </div>


                    <div class="truth-item truth-list">

                        <div class="truth-value">
                            []
                        </div>

                        <div class="truth-arrow">
                            →
                        </div>

                        <div class="truth-result false">
                            False
                        </div>

                    </div>

                </div>
                `,

                    css:
                        `
                .truth-animation {
                    box-sizing: border-box;
                    min-height: 230px;
                    padding: 24px 30px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .truth-item {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    width: 100%;
                }

                .truth-value,
                .truth-result {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 82px;
                    height: 40px;
                    padding: 0 12px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 13px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(6px);
                }

                .truth-arrow {
                    color: #9aa8b5;
                    font-size: 18px;
                    opacity: 0;
                }

                .truth-result.true {
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }

                .truth-result.false {
                    color: #b34a4a;
                    background: #fff7f7;
                    border-color: #efd1d1;
                }
                `,

                    js:
                        `
                const items =
                    animationRoot.querySelectorAll(
                        ".truth-item"
                    );


                items.forEach(
                    (item, index) => {

                        const value =
                            item.querySelector(
                                ".truth-value"
                            );

                        const arrow =
                            item.querySelector(
                                ".truth-arrow"
                            );

                        const result =
                            item.querySelector(
                                ".truth-result"
                            );

                        const base =
                            300 +
                            index * 900;


                        setTimeout(() => {

                            value.style.opacity = "1";
                            value.style.transform =
                                "translateY(0)";
                            value.style.transition =
                                "all 280ms ease";

                        }, base);


                        setTimeout(() => {

                            arrow.style.opacity = "1";
                            arrow.style.transition =
                                "opacity 220ms ease";

                        }, base + 300);


                        setTimeout(() => {

                            result.style.opacity = "1";
                            result.style.transform =
                                "translateY(0)";
                            result.style.transition =
                                "all 280ms ease";

                        }, base + 520);

                    }
                );
                `
                },


                {
                    type: "paragraph",

                    text:
                        "一般来说，None、False、数字 0、空字符串以及空容器会被认为是假，而其他多数非空对象会被认为是真。我们可以使用 bool() 直接观察一个值的真值。"
                },


                {
                    type: "paragraph",
                    text: "真值测试的重点是：Python 并不要求条件位置只能出现 True 或 False。解释器会尝试把对象转换成逻辑意义上的真或假。常见的假值包括 False、None、整数或浮点数的零、空字符串、空列表、空元组、空字典、空集合等。相反，非零数字、非空字符串以及包含元素的容器通常都是真值。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "观察常见数据的真值",
                    code: `values = [
    False,
    None,
    0,
    0.0,
    "",
    [],
    {},
    "Python",
    [1, 2],
    10
]

for value in values:
    print(repr(value), "=>", bool(value))`
                },
                {
                    type: "paragraph",
                    text: "这段代码把不同类型的值放在列表中，逐个交给 bool() 检查。repr() 用来显示值本身的表示形式，因此空字符串会显示为两个引号，空列表会显示为 []。请特别留意：空字符串是假值，但字符串 \"0\" 不是空字符串，因此它是真值；数字 0 是假值，但数字 1 是真值。判断的是对象本身是否具有真值，而不是它看起来像不像数字零。"
                },
                {
                    type: "heading",
                    text: "空值、零值与字符串零不是一回事"
                },
                {
                    type: "paragraph",
                    text: "初学者经常把 0、\"0\"、None 和空字符串混为一谈。它们的类型和含义完全不同：0 是整数，\"0\" 是包含一个字符的字符串，None 表示当前没有值，\" \" 则是包含一个空格的非空字符串。它们在真值测试中的结果也不同。尤其要注意，带空格的字符串并不为空，bool(\" \") 的结果是 True。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "比较几个容易混淆的值",
                    code: `print(bool(0))
print(bool("0"))
print(bool(None))
print(bool(""))
print(bool(" "))`
                },



                {
                    type: "code",

                    language: "python",

                    title: "观察 Python 的真值",

                    code:
                        `values = [
    0,
    1,
    "",
    "Python",
    [],
    [1, 2, 3],
    None
]

for value in values:
    print(repr(value), "=>", bool(value))`
                },


                {
                    type: "paragraph",

                    text:
                        "这也是为什么后面我们可以看到这样的代码：if username:。它并不一定要求 username 必须写成 True 或 False。只要 username 不是空字符串，Python 就可以把它判断为真。"
                },


                {
                    type: "paragraph",
                    text: "在业务代码中，真值测试经常用于检查用户是否填写了内容、列表中是否有待处理任务、字典中是否存在数据。例如 if items: 通常比 if len(items) > 0: 更简洁；if not items: 则可以表达“当前没有任何项目”。不过，真值测试只回答“是否为空或是否为零”等逻辑问题，并不能替代业务校验。一个只包含空格的用户名仍然是真值，但从业务角度看可能并不是有效用户名。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "真值判断与具体业务校验",
                    code: `username = "   "

if username:
    print("字段不是空字符串")

if username.strip():
    print("去除空格后仍然有内容")
else:
    print("用户名不能只包含空格")`
                },
                {
                    type: "paragraph",
                    text: "第一项判断只检查原始字符串是否为空，因此三个空格会被当作真值；第二项先使用 strip() 去掉字符串两端的空白字符，再检查剩余内容是否为空。由此可以看出，语法层面的真值判断和业务层面的有效性判断不是同一件事。真正开发程序时，要先明确要检查的规则，再选择合适的表达式。"
                },



                {
                    type: "heading",

                    text:
                        "这些知识为什么重要？"
                },


                {
                    type: "paragraph",

                    text:
                        "现在你可能会觉得，我们只是学了一些 True、False、>、<、and、or、not，好像都是非常简单的东西。但这些内容实际上是后面控制程序流程的基础。"
                },


                {
                    type: "paragraph",
                    text: "把这些知识放在一起看，就能发现一个完整判断通常包含三个步骤。第一步，准备数据，例如用户年龄、订单金额、库存数量或登录状态；第二步，使用比较运算符把业务要求转化为条件；第三步，使用 and、or、not 把多个条件组织成一条明确规则。最后得到的结果会交给 if、while 等控制结构，决定程序接下来执行什么。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "综合案例：判断订单是否满足优惠条件",
                    code: `order_amount = 168
is_member = True
has_coupon = False

eligible = (
    order_amount >= 100
    and (is_member or has_coupon)
)

print("是否满足优惠条件：", eligible)`
                },
                {
                    type: "paragraph",
                    text: "这个案例把业务规则写成了一个可读的条件：订单金额至少达到 100 元，并且用户是会员或持有优惠券。括号明确规定了 or 的组合范围，避免读代码的人误解判断顺序。修改订单金额、会员状态或优惠券状态，就可以观察结果如何变化。你也可以尝试把规则改成“会员且有优惠券”，比较 and 与 or 带来的差异。"
                },
                {
                    type: "heading",
                    text: "逻辑表达式的优先级与括号"
                },
                {
                    type: "paragraph",
                    text: "当一个表达式同时出现比较运算、not、and 和 or 时，Python 会按照运算优先级处理。比较运算通常先于逻辑运算；not 的优先级高于 and；and 的优先级又高于 or。也就是说，A or B and C 会先计算 B and C，再与 A 做 or。虽然语言有明确规则，但在教学和团队代码中，建议用括号把业务分组写出来，让条件的含义一眼就能看懂。"
                },
                {
                    type: "code",
                    language: "python",
                    title: "用括号避免逻辑歧义",
                    code: `a = True
b = False
c = True

print(a or b and c)
print(a or (b and c))
print((a or b) and c)`
                },
                {
                    type: "paragraph",
                    text: "前两个表达式含义相同，因为 and 的优先级高于 or；第三个表达式通过括号改变了分组方式，因此结果可能不同。不要把括号看成多余的装饰：它既能表达程序真正的逻辑，也能降低自己和其他开发者阅读、修改代码时出错的概率。"
                },



                {
                    type: "animation",

                    title:
                        "从条件判断走向 if",

                    duration: 3300,

                    html:
                        `
                <div class="if-preview-animation">

                    <div class="if-condition">
                        age >= 18
                    </div>

                    <div class="if-arrow">
                        →
                    </div>

                    <div class="if-result">
                        True
                    </div>

                    <div class="if-arrow">
                        →
                    </div>

                    <div class="if-code">
                        执行代码
                    </div>

                </div>
                `,

                    css:
                        `
                .if-preview-animation {
                    box-sizing: border-box;
                    min-height: 190px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    flex-wrap: wrap;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .if-condition,
                .if-result,
                .if-code {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 92px;
                    height: 52px;
                    padding: 0 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 14px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .if-result {
                    min-width: 70px;
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }

                .if-code {
                    min-width: 110px;
                    color: #3776AB;
                    background: #f5f9fc;
                }

                .if-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }
                `,

                    js:
                        `
                const condition =
                    animationRoot.querySelector(
                        ".if-condition"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".if-arrow"
                    );

                const result =
                    animationRoot.querySelector(
                        ".if-result"
                    );

                const codeBox =
                    animationRoot.querySelector(
                        ".if-code"
                    );


                setTimeout(() => {

                    condition.style.opacity = "1";
                    condition.style.transform =
                        "translateY(0)";
                    condition.style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    arrows[0].style.opacity = "1";
                    arrows[0].style.transition =
                        "opacity 250ms ease";

                }, 800);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 1050);


                setTimeout(() => {

                    arrows[1].style.opacity = "1";
                    arrows[1].style.transition =
                        "opacity 250ms ease";

                }, 1600);


                setTimeout(() => {

                    codeBox.style.opacity = "1";
                    codeBox.style.transform =
                        "translateY(0)";
                    codeBox.style.transition =
                        "all 300ms ease";

                }, 1900);
                `
                },


                {
                    type: "paragraph",

                    text:
                        "下一章学习 if 时，程序就会根据这些条件决定应该执行哪一段代码。再往后学习 while 和 for 时，我们也会不断遇到条件判断。可以说，布尔逻辑是程序进行决策的基础。"
                },


                {
                    type: "practice",

                    title:
                        "练习 13：年龄判断",

                    description:
                        "创建一个 age 变量，判断一个人是否达到成年年龄。要求分别使用比较运算和 if 语句完成。",

                    starterCode:
                        `age = 20

# 在这里完成你的代码
`
                },


                {
                    type: "practice",

                    title:
                        "练习 14：成绩与资格判断",

                    description:
                        "创建 score、attendance 两个变量。如果成绩不低于 60 且出勤率不低于 80%，输出“通过”；否则输出“未通过”。",

                    starterCode:
                        `score = 86
attendance = 90

# 在这里完成你的代码
`
                },


                {
                    type: "practice",

                    title:
                        "练习 15：多个条件",

                    description:
                        "判断一个数字是否同时满足：大于 10、小于 100，并且能够被 3 整除。",

                    starterCode:
                        `number = 36

# 在这里完成你的代码
`
                },


                {
                    type: "practice",

                    title:
                        "练习 16：登录条件",

                    description:
                        "创建 username 和 password。只有 username 为 admin 且 password 为 123456 时才输出“登录成功”。",

                    starterCode:
                        `username = "admin"
password = "123456"

# 在这里完成你的代码
`
                },


                {
                    type: "thinking",

                    title:
                        "想一想",

                    description:
                        "为什么 if 语句不要求条件一定写成 == True？例如 if age >= 18: 就已经足够了？如果把条件写成 if bool(age >= 18):，又会发生什么？"
                },


                {
                    type: "paragraph",

                    text:
                        "这一章的重点并不是背下所有比较运算符，而是建立一个非常重要的编程思维：程序可以根据条件判断当前发生了什么，然后根据判断结果决定下一步应该做什么。"
                },


                {
                    type: "paragraph",

                    text:
                        "当你能够理解 True 和 False，理解比较运算符，能够使用 and、or、not 组合条件以后，你就已经开始真正理解程序是怎样做决定的了。下一章，我们就把这些条件真正交给 if，让 Python 根据你的判断执行不同的代码。"
                }

            ]
        ,
    outcomes: [
    "编写包含比较运算和 and、or、not 的条件表达式，判断一个实际问题是否满足要求。"
],
};

// 将旧代码块的 code 字段统一为共享渲染器使用的 content。
py_02_01.content = py_02_01.content.map(block => {
    if (block?.type !== "code" || block.content !== undefined) return block;
    const { code, ...rest } = block;
    return { ...rest, content: code ?? "" };
});

export default py_02_01;
