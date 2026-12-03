/* PYTHON QUICK START · 第 02 章 · py-02-01 */
export const py_02_01 = {

            id: "py-02-01",

            title: "比较与布尔逻辑",

            description:
                "理解 True、False、比较运算符以及 and、or、not，为后面的 if 和循环打基础。你会学习如何让 Python 判断条件、组合多个条件，并理解短路求值、链式比较和真值测试。",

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
