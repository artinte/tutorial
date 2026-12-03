/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-14 · 实战：购物计算器
   ---------------------------------------------------------
   本章第 14 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_14 = {
    id: "py-01-14",
    title: "实战：购物计算器",
    description:
        "把数字、变量、类型转换、运算和 f-string 组合起来，完成一个真正的小型购物计算器。",
    objectives: [
        "把价格、数量、折扣写成表达式",
        "用变量保存中间结果，让计算过程清晰",
        "输出一份可读的结算清单",
    ],
    outcomes: [
        "独立完成包含输入、计算和输出的多步骤小程序。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "上一节我们制作了个人信息卡，这一节继续做一个更有实际意义的小程序：购物计算器。它不再只是把数据打印出来，而是需要根据商品价格和数量进行计算，然后把计算结果整理成清晰的购物明细。"
        },
        {
            type: "callout",
            title: "这一次，我们开始真正处理数据",
            content:
                "购物计算器的核心流程非常简单：先准备商品数据，再计算小计、折扣和最终价格，最后把结果输出出来。这个过程已经非常接近真实程序的基本工作方式。"
        },
        {
            type: "heading",
            text: "先从一个商品开始"
        },
        {
            type: "paragraph",
            text:
                "先不要急着加入折扣。我们只处理一个商品：商品名称是字符串，单价是浮点数，购买数量是整数。总价则通过“单价 × 数量”计算得到。"
        },
        {
            type: "code",
            language: "python",
            title: "准备购物数据",
            content:
                `product = "Python 编程书"
price = 59.9
quantity = 2

total = price * quantity

print(product)
print(price)
print(quantity)
print(total)`
        },
        {
            type: "paragraph",
            text:
                "这段代码短，但里面每个决定都在影响后面的写法。单价用 float 而不是 int，因为真实价格带小数；数量用 int，因为不会买半本书；名称用字符串，因为它只用于展示和拼接。回头看第 1.6 节讲的类型选择，这里就是它在起作用的场景。"
        },
        {
            type: "paragraph",
            text:
                "还有一点值得注意：total 不是随手写的一个数字，而是由另外两个变量算出来的。这样一来，只要改动 price 或 quantity，total 会跟着变。如果直接把 119.8 写死在代码里，价格一改就得手工重算——这就是“用变量表达关系”和“用数字记录结果”的区别。"
        },
        {
            type: "code",
            language: "python",
            title: "改一个，另一个跟着变",
            content:
                `price = 59.9

for quantity in [1, 2, 3]:
    print(quantity, "本 →", price * quantity)`
        },
        {
            type: "heading",
            text: "先把商品数据写进变量"
        },
        {
            type: "paragraph",
            text:
                "购物计算器暂时不从键盘读取数据，而是先把商品名称、单价和购买数量写进变量。这样每次运行的结果都一致，便于观察计算过程。真实项目里，这些值可能来自商品页面、订单系统或用户输入。"
        },
        {
            type: "code",
            language: "python",
            title: "获取商品信息",
            content:
                `product = "Python 编程书"
price = 59.9
quantity = 2

total = price * quantity

print(f"商品：{product}")
print(f"总价：{total:.2f} 元")`
        },
        {
            type: "attention",
            title: "价格和数量的类型",
            content:
                "单价适合用浮点数保存，购买数量适合用整数保存。选对类型之后，price * quantity 才能得到符合预期的总价。"
        },
        {
            type: "heading",
            text: "计算商品小计"
        },
        {
            type: "paragraph",
            text:
                "现在加入购买数量。一个商品的小计就是单价乘以数量。这里没有新的语法，重点是把前面学过的变量和算术运算组合起来。"
        },
        {
            type: "code",
            language: "python",
            title: "计算小计",
            content:
                `price = 59.9
quantity = 2

subtotal = price * quantity

print(f"单价：{price:.2f} 元")
print(f"数量：{quantity}")
print(f"小计：{subtotal:.2f} 元")`
        },
        {
            type: "paragraph",
            text:
                "为什么这里要给金额加上 .2f？因为不写的话，输出可能是 119.80000000000001 这样的数字。价格是浮点数，浮点数在计算机里存的是近似值，乘一下误差就露出来了。.2f 的作用是“显示时只保留两位小数”，让结果看起来像钱的样子。"
        },
        {
            type: "code",
            language: "python",
            title: "格式化前后的差别",
            content:
                `price = 59.9
quantity = 2
subtotal = price * quantity

print(subtotal)              # 119.8
print(f"{subtotal}")         # 119.8
print(f"{subtotal:.2f}")     # 119.80   ← 像金额

# 换个数字就能看出误差
print(0.1 + 0.2)             # 0.30000000000000004
print(f"{0.1 + 0.2:.2f}")    # 0.30`
        },
        {
            type: "paragraph",
            text:
                "注意 .2f 只改变“怎么显示”，不改变数值本身。subtotal 仍然是那个浮点数，只是在打印时被四舍五入到两位小数。所以它适合做展示，不能用来“修正”计算——真正的金额计算还得靠 Decimal 或者整数分。"
        },
        {
            type: "image",
            html:
                `
<div class="price-calc-figure">

    <div class="price-calc-item">
        <span class="price-calc-label">单价</span>
        <strong>59.90 元</strong>
    </div>

    <div class="price-calc-symbol">×</div>

    <div class="price-calc-item">
        <span class="price-calc-label">数量</span>
        <strong>2</strong>
    </div>

    <div class="price-calc-symbol">=</div>

    <div class="price-calc-item result">
        <span class="price-calc-label">小计</span>
        <strong>119.80 元</strong>
    </div>

</div>
`,
            css:
                `
.price-calc-figure {
    box-sizing: border-box;
    width: 100%;
    padding: 30px 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: #ffffff;
}

.price-calc-item {
    box-sizing: border-box;
    min-width: 105px;
    padding: 14px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
}

.price-calc-item.result {
    background: #f4f8fb;
}

.price-calc-label {
    display: block;
    margin-bottom: 6px;
    color: #7b8794;
    font-size: 10px;
}

.price-calc-item strong {
    color: #344454;
    font-family:
        "SFMono-Regular",
        Consolas,
        monospace;
    font-size: 14px;
    font-weight: 600;
}

.price-calc-symbol {
    color: #9aa7b4;
    font-size: 18px;
}
`,
            caption:
                "购物计算器最基本的计算关系：单价 × 数量 = 小计。"
        },
        {
            type: "heading",
            text: "加入折扣"
        },
        {
            type: "paragraph",
            text:
                "现实中的购物通常还会有折扣。例如 0.8 可以表示八折，0.9 可以表示九折。最终价格可以使用“小计 × 折扣”计算。"
        },
        {
            type: "code",
            language: "python",
            title: "计算折后价格",
            content:
                `subtotal = 119.8
discount = 0.8

final_price = subtotal * discount

print(f"原价：{subtotal:.2f} 元")
print(f"折扣：{discount:.0%}")
print(f"折后：{final_price:.2f} 元")`
        },
        {
            type: "paragraph",
            text: "这里的 discount = 0.8 是程序内部使用的数值，而 f-string 中的 {discount:.0%} 可以把它显示成 80%。"
        },
        {
            type: "heading",
            text: "计算节省了多少钱"
        },
        {
            type: "paragraph",
            text:
                "知道原价和折后价格之后，还可以计算这次购物节省了多少钱。这里再次使用减法。"
        },
        {
            type: "code",
            language: "python",
            title: "计算节省金额",
            content:
                `subtotal = 119.8
final_price = 95.84

saved = subtotal - final_price

print(f"节省：{saved:.2f} 元")`
        },
        {
            type: "paragraph",
            text:
                "如果把上面那行的 .2f 去掉，直接打印 saved，你会看到 23.959999999999994，而不是期望的 23.96。这不是 Python 算错了，而是两个浮点数相减时，各自的近似误差被暴露了出来。加上 .2f 之后看起来正常了，但那个“差一点点”的值仍然在里面。"
        },
        {
            type: "code",
            language: "python",
            title: "看不见的误差",
            content:
                `subtotal = 119.8
final_price = 95.84

saved = subtotal - final_price

print(saved)              # 23.959999999999994
print(f"{saved:.2f}")     # 23.96

# 误差累积起来会更明显
total = 0
for _ in range(10):
    total += 0.1

print(total)              # 0.9999999999999999
print(total == 1.0)       # False`
        },
        {
            type: "attention",
            title: "金额计算不要靠“看起来对了”",
            content:
                "格式化能让输出好看，但判断是否相等时不能依赖它。以后用条件判断写“金额是否等于 23.96”时，如果直接比较浮点数，很可能永远不成立。涉及金额比较时，要么用 Decimal，要么换成整数分再算，要么用 math.isclose 判断“足够接近”。"
        },
        {
            type: "code",
            language: "python",
            title: "用整数分做金额计算",
            content:
                `# 全部换算成"分"，全程整数运算
subtotal_cents = 11980
final_cents = 9584

saved_cents = subtotal_cents - final_cents

print(saved_cents)              # 2396
print(saved_cents / 100)        # 23.96
print(saved_cents == 2396)      # True  比较也可靠`
        },
        {
            type: "heading",
            text: "把所有计算组合起来"
        },
        {
            type: "paragraph",
            text:
                "现在已经有了三个核心计算：单价 × 数量得到小计，小计 × 折扣得到最终价格，小计 - 最终价格得到节省金额。把它们组合起来，就得到了一个完整的购物计算器。"
        },
        {
            type: "code",
            language: "python",
            title: "完整购物计算器",
            content:
                `product = "Python 编程书"
price = 59.9
quantity = 2
discount = 0.8

subtotal = price * quantity
final_price = subtotal * discount
saved = subtotal - final_price

print()
print("========== 购物明细 ==========")
print(f"商品：{product}")
print(f"单价：{price:.2f} 元")
print(f"数量：{quantity}")
print("------------------------------")
print(f"原价：{subtotal:.2f} 元")
print(f"折扣：{discount:.0%}")
print(f"折后：{final_price:.2f} 元")
print(f"节省：{saved:.2f} 元")
print("==============================")`
        },
        {
            type: "animation",
            title: "完整购物计算流程",
            duration: 2800,
            html:
                `
<div class="shop-program-flow">

    <div class="shop-step">
        <span class="shop-step-number">1</span>
        <strong>商品数据</strong>
        <small>价格 / 数量</small>
    </div>

    <div class="shop-arrow">→</div>

    <div class="shop-step">
        <span class="shop-step-number">2</span>
        <strong>计算小计</strong>
        <small>价格 × 数量</small>
    </div>

    <div class="shop-arrow">→</div>

    <div class="shop-step">
        <span class="shop-step-number">3</span>
        <strong>应用折扣</strong>
        <small>小计 × 折扣</small>
    </div>

    <div class="shop-arrow">→</div>

    <div class="shop-step">
        <span class="shop-step-number">4</span>
        <strong>输出结果</strong>
        <small>f-string</small>
    </div>

</div>
`,
            css:
                `
.shop-program-flow {
    box-sizing: border-box;
    width: 100%;
    padding: 28px 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    background: #ffffff;
    overflow-x: auto;
}

.shop-step {
    flex: 0 0 120px;
    min-height: 82px;
    padding: 12px 9px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
    opacity: .25;
    transform: translateY(7px);
}

.shop-step-number {
    display: block;
    margin-bottom: 5px;
    color: #3776ab;
    font-size: 10px;
}

.shop-step strong {
    display: block;
    color: #344454;
    font-size: 12px;
    font-weight: 600;
}

.shop-step small {
    display: block;
    margin-top: 5px;
    color: #8a96a3;
    font-size: 9px;
}

.shop-arrow {
    flex: 0 0 auto;
    color: #a2adb8;
    font-size: 16px;
    opacity: .2;
}
`,
            js:
                `
const steps =
    animationRoot.querySelectorAll(
        ".shop-step"
    );

const arrows =
    animationRoot.querySelectorAll(
        ".shop-arrow"
    );

steps.forEach(step => {
    step.style.transition =
        "opacity .35s ease, transform .35s ease";
});

arrows.forEach(arrow => {
    arrow.style.transition =
        "opacity .25s ease";
});

steps.forEach((step, index) => {

    setTimeout(() => {

        step.style.opacity = "1";
        step.style.transform =
            "translateY(0)";

        if (arrows[index]) {
            setTimeout(() => {
                arrows[index].style.opacity =
                    "1";
            }, 250);
        }

    }, 250 + index * 550);

});
`
        },
        {
            type: "heading",
            text: "网站环境下的可运行版本"
        },
        {
            type: "paragraph",
            text:
                "下面把测试数据写进变量，继续完成折扣、节省金额和完整购物明细的计算。这样依然可以完整练习变量、计算和 f-string。"
        },
        {
            type: "code",
            language: "python",
            title: "可直接运行的版本",
            content:
                `product = "Python 编程书"
price = 59.9
quantity = 2
discount = 0.8

subtotal = price * quantity
final_price = subtotal * discount
saved = subtotal - final_price

print("========== 购物明细 ==========")
print(f"商品：{product}")
print(f"单价：{price:.2f} 元")
print(f"数量：{quantity}")
print("------------------------------")
print(f"原价：{subtotal:.2f} 元")
print(f"折扣：{discount:.0%}")
print(f"折后：{final_price:.2f} 元")
print(f"节省：{saved:.2f} 元")
print("==============================")`
        },
        {
            type: "concepts",
            items: [
                {
                    title: "变量",
                    text:
                        "保存商品名称、单价、数量和折扣等数据。"
                },
                {
                    title: "类型",
                    text:
                        "商品名称使用 str，价格使用 float，数量使用 int。"
                },
                {
                    title: "运算",
                    text:
                        "通过乘法、减法完成小计、折后价格和节省金额的计算。"
                },
                {
                    title: "格式化",
                    text:
                        "使用 f-string 控制价格的小数位数，并把折扣显示成百分比。"
                }
            ]
        },
        {
            type: "callout",
            title: "注意：程序中的数据和显示格式是两回事",
            content:
                "例如 discount = 0.8 是程序内部真正保存的数值，而 f\"{discount:.0%}\" 只是把这个数值显示成 80%。程序计算时使用数据本身，展示给用户时再决定它应该长什么样。"
        },
        {
            type: "heading",
            text: "升级：从一个商品变成购物车"
        },
        {
            type: "paragraph",
            text:
                "真正的购物车通常不会只有一个商品。下一步可以增加第二个商品，分别计算两个商品的小计，再把它们相加得到购物车总价。"
        },
        {
            type: "practice",
            title: "练习 38：升级购物车",
            description:
                "增加第二个商品。分别计算两个商品的小计，再计算购物车原价、统一折扣、折后价格和节省金额。先使用固定数据完成程序。",
            starterCode:
                `product1 = "Python 编程书"
price1 = 59.9
quantity1 = 2

product2 = "Python 练习册"
price2 = 29.9
quantity2 = 3

discount = 0.9

# 一、分别算两个商品的小计：subtotal1、subtotal2
# 二、算出购物车原价 subtotal、折后价 final_price、节省金额 saved
# 三、输出购物清单
#    金额保留两位小数，折扣用百分比格式（:.0%）

`,
            answer:
                `product1 = "Python 编程书"
price1 = 59.9
quantity1 = 2
product2 = "Python 练习册"
price2 = 29.9
quantity2 = 3
discount = 0.9
subtotal1 = price1 * quantity1
subtotal2 = price2 * quantity2
subtotal = subtotal1 + subtotal2
final_price = subtotal * discount
saved = subtotal - final_price
print()
print("========== 购物清单 ==========")
print(f"{product1}：{price1:.2f} × {quantity1}")
print(f"{product2}：{price2:.2f} × {quantity2}")
print("------------------------------")
print(f"原价：{subtotal:.2f} 元")
print(f"折扣：{discount:.0%}")
print(f"折后：{final_price:.2f} 元")
print(f"节省：{saved:.2f} 元")
print("==============================")`
        },
        {
            type: "practice",
            title: "练习 39：满减计算器",
            description:
                "假设购物满 200 元减 30 元。创建商品金额 subtotal，判断是否达到满减金额，并计算最终需要支付的金额。",
            starterCode:
                `subtotal = 258.80
threshold = 200
reduction = 30

final_price = subtotal

print(f"商品原价：{subtotal:.2f} 元")

# 如果满足满减条件，
# 请把 final_price 修改为减去 reduction 后的价格

print(f"最终价格：{final_price:.2f} 元")`,
            answer:
                `subtotal = 258.80
threshold = 200
reduction = 30
final_price = subtotal
if subtotal >= threshold:
    final_price = subtotal - reduction
print(f"商品原价：{subtotal:.2f} 元")
print(f"最终价格：{final_price:.2f} 元")`
        },
        {
            type: "practice",
            title: "练习 40：制作购物小票",
            description:
                "使用固定数据制作一张完整的小票。至少包含商品名称、数量、单价、小计、折扣、最终价格和节省金额。尽量使用 f-string 让输出整齐。",
            starterCode:
                `product1 = "Python 编程书"
price1 = 59.9
quantity1 = 2

product2 = "Python 练习册"
price2 = 29.9
quantity2 = 1

discount = 0.85

subtotal1 = price1 * quantity1
subtotal2 = price2 * quantity2

subtotal = subtotal1 + subtotal2
final_price = subtotal * discount
saved = subtotal - final_price

print("================================")
print("            购物小票")
print("================================")

# 在这里完成小票输出

print("================================")`,
            answer:
                `product1 = "Python 编程书"
price1 = 59.9
quantity1 = 2
product2 = "Python 练习册"
price2 = 29.9
quantity2 = 1
discount = 0.85
subtotal1 = price1 * quantity1
subtotal2 = price2 * quantity2
subtotal = subtotal1 + subtotal2
final_price = subtotal * discount
saved = subtotal - final_price
print("================================")
print("            购物小票")
print("================================")
print(f"商品：{product1}")
print(f"单价：{price1:.2f} 元")
print(f"数量：{quantity1}")
print(f"小计：{subtotal1:.2f} 元")
print(f"商品：{product2}")
print(f"单价：{price2:.2f} 元")
print(f"数量：{quantity2}")
print(f"小计：{subtotal2:.2f} 元")
print("--------------------------------")
print(f"原价：{subtotal:.2f} 元")
print(f"折扣：{discount:.0%}")
print(f"最终价格：{final_price:.2f} 元")
print(f"节省：{saved:.2f} 元")
print("================================")`
        },
        {
            type: "checklist",
            title: "本节应该掌握",
            items: [
                "能够使用变量保存商品数据",
                "能够区分字符串、整数和浮点数",
                "能够使用乘法和减法完成实际计算",
                "理解小计、折扣、最终价格之间的关系",
                "能够使用 f-string 格式化金额",
                "能够使用百分比格式化折扣",
                "能够把多个计算步骤组合成一个完整程序",
                "能够把一个商品扩展成多个商品"
            ]
        }
    ]
};
export default py_01_14;
