/* STOCK QUANT · 13 · 13.1 · 盈利能力指标 */
export const sq_13_01 = {
    "id": "migrated-article-financial_metrics",
    "title": "盈利能力指标",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "13.1.1",
            "title": "毛利率、营业利润率与净利率"
        },
        {
            "number": "13.1.2",
            "title": "ROE、ROA、ROIC 与资本回报"
        },
        {
            "number": "13.1.3",
            "title": "杜邦分析与盈利能力驱动因素"
        },
        {
            "number": "13.1.4",
            "title": "不同行业、商业模式与盈利能力差异"
        }
    ],
    "outcomes": [
        "能够准确解释盈利能力指标涉及的核心概念，并说明其适用边界。",
        "能够围绕毛利率、营业利润率与净利率、ROE、ROA、ROIC 与资本回报、杜邦分析与盈利能力驱动因素、不同行业、商业模式与盈利能力差异等知识点开展分析，并说明判断依据、数据口径与适用边界。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "financial_metrics.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是财务指标？"
        },
        {
            "type": "paragraph",
            "text": "第 9 篇学习了三大财务报表， 我们已经知道利润、资产、负债和现金流分别是什么。 但仅仅看到这些数字，还无法判断一家公司的经营质量。"
        },
        {
            "type": "paragraph",
            "text": "这一篇开始，我们进一步学习如何把财务报表中的数据 转化为可以比较、可以分析的指标， 从而回答： 公司到底赚得怎么样、经营效率怎么样、 财务结构是否健康，以及利润是否具有质量。"
        },
        {
            "type": "paragraph",
            "text": "财务指标本质上是对财务报表数据进行进一步计算和整理。"
        },
        {
            "type": "paragraph",
            "text": "例如，一家公司净利润为 10 亿元， 单独看这个数字很难判断好坏。"
        },
        {
            "type": "paragraph",
            "text": "如果公司的净资产为 100 亿元， 那么可以进一步计算："
        },
        {
            "type": "callout",
            "title": "ROE ≈ 净利润 ÷ 平均净资产",
            "content": "这样我们就可以进一步判断： 公司使用股东投入的资本，产生利润的能力怎么样。"
        },
        {
            "type": "paragraph",
            "text": "因此，财务指标最大的作用就是： 把绝对数字转化为更容易比较的相对指标。"
        },
        {
            "type": "heading",
            "text": "常见财务指标可以分成哪些类别？"
        },
        {
            "type": "paragraph",
            "text": "为了方便理解，可以把常见财务指标分成几个方向。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "盈利能力",
                    "text": "毛利率、净利率、ROE、ROA 等。 主要回答： 公司赚钱的能力怎么样？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "成长能力",
                    "text": "营业收入增长率、净利润增长率等。 主要回答： 公司还在不在成长？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "运营能力",
                    "text": "应收账款周转率、存货周转率、 总资产周转率等。 主要回答： 公司经营效率怎么样？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "偿债能力",
                    "text": "资产负债率、流动比率等。 主要回答： 公司能不能承担自己的债务？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "现金流质量",
                    "text": "经营活动现金流、 经营现金流与净利润的关系等。 主要回答： 账面利润有没有真正转化成现金？"
                }
            ]
        },
        {
            "type": "heading",
            "text": "什么是毛利率？"
        },
        {
            "type": "paragraph",
            "text": "毛利率是非常基础、也非常重要的盈利能力指标。"
        },
        {
            "type": "paragraph",
            "text": "简化理解："
        },
        {
            "type": "callout",
            "title": "毛利率 = （营业收入 − 营业成本）÷ 营业收入",
            "content": "它反映公司销售产品或服务后， 在扣除直接成本之后还剩下多少空间。"
        },
        {
            "type": "paragraph",
            "text": "例如一家公司的营业收入为 100 亿元， 营业成本为 60 亿元， 那么毛利为 40 亿元， 毛利率就是 40%。"
        },
        {
            "type": "paragraph",
            "text": "毛利率越高，通常意味着公司拥有更大的成本空间。 但这并不意味着毛利率越高的公司一定越优秀。"
        },
        {
            "type": "paragraph",
            "text": "因为还需要考虑销售费用、研发费用、 管理费用、财务费用等其他支出。"
        },
        {
            "type": "heading",
            "text": "毛利率为什么重要？"
        },
        {
            "type": "paragraph",
            "text": "毛利率在一定程度上能够帮助我们理解一家公司的 产品竞争力和商业模式。"
        },
        {
            "type": "paragraph",
            "text": "如果一家公司长期保持较高毛利率， 可能意味着它拥有品牌、技术、渠道、 产品差异化或者其他竞争优势。"
        },
        {
            "type": "paragraph",
            "text": "但是毛利率必须结合行业比较。"
        },
        {
            "type": "paragraph",
            "text": "所以毛利率更适合回答： 公司的主营业务本身有没有较好的盈利空间？"
        },
        {
            "type": "heading",
            "text": "什么是净利率？"
        },
        {
            "type": "paragraph",
            "text": "净利率关注的是： 公司最终能够从收入中留下多少净利润。"
        },
        {
            "type": "callout",
            "title": "净利率 = 净利润 ÷ 营业收入",
            "content": "它比毛利率更接近公司的最终盈利结果。"
        },
        {
            "type": "paragraph",
            "text": "例如营业收入 100 亿元， 最终净利润为 10 亿元， 那么净利率就是 10%。"
        },
        {
            "type": "paragraph",
            "text": "如果一家公司的毛利率很高， 但净利率很低， 就说明大量利润可能被销售、管理、 研发、财务或者其他成本费用消耗掉了。"
        },
        {
            "type": "paragraph",
            "text": "因此： 毛利率看主营业务空间， 净利率看最终赚钱能力。"
        },
        {
            "type": "heading",
            "text": "什么是 ROE？"
        },
        {
            "type": "paragraph",
            "text": "ROE 是投资者非常重要的一个指标， 中文通常称为： 净资产收益率。"
        },
        {
            "type": "callout",
            "title": "ROE ≈ 净利润 ÷ 平均股东权益",
            "content": "它主要衡量公司利用股东权益创造利润的能力。"
        },
        {
            "type": "paragraph",
            "text": "假设一家公司的平均净资产为 100 亿元， 一年创造 15 亿元净利润， 那么 ROE 大约为 15%。"
        },
        {
            "type": "paragraph",
            "text": "对投资者而言，这个指标非常有意义。"
        },
        {
            "type": "paragraph",
            "text": "因为股票投资最终拥有的是企业的一部分权益， ROE 可以帮助我们观察： 企业使用股东资本的效率到底怎么样。"
        },
        {
            "type": "heading",
            "text": "ROE 越高越好吗？"
        },
        {
            "type": "paragraph",
            "text": "不能简单这样理解。"
        },
        {
            "type": "paragraph",
            "text": "ROE 较高通常是一个积极信号， 但必须进一步分析 ROE 是怎么形成的。"
        },
        {
            "type": "paragraph",
            "text": "因此看到一个很高的 ROE， 不应该马上得出“这是优秀公司”的结论。"
        },
        {
            "type": "paragraph",
            "text": "应该继续问： 这个 ROE 是靠什么产生的？"
        },
        {
            "type": "heading",
            "text": "什么是 ROA？"
        },
        {
            "type": "paragraph",
            "text": "ROA 通常称为 总资产收益率。"
        },
        {
            "type": "callout",
            "title": "ROA ≈ 净利润 ÷ 平均总资产",
            "content": "它关注的是企业利用全部资产创造利润的能力。"
        },
        {
            "type": "paragraph",
            "text": "ROA 与 ROE 的区别在于： ROE 更关注股东投入的资本， ROA 则从整个资产规模出发。"
        },
        {
            "type": "paragraph",
            "text": "通过比较 ROE 和 ROA， 我们可以进一步理解公司的资本结构和杠杆水平。"
        },
        {
            "type": "heading",
            "text": "什么是收入增长率？"
        },
        {
            "type": "paragraph",
            "text": "收入增长率主要用来判断公司的业务规模变化。"
        },
        {
            "type": "callout",
            "title": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入",
            "content": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入"
        },
        {
            "type": "paragraph",
            "text": "如果收入从 100 亿元增长到 120 亿元， 那么收入增长率就是 20%。"
        },
        {
            "type": "paragraph",
            "text": "对成长型企业来说， 收入增长是非常重要的观察指标。"
        },
        {
            "type": "paragraph",
            "text": "但需要注意： 收入增长不等于利润增长。"
        },
        {
            "type": "paragraph",
            "text": "如果公司为了扩大市场不断降价， 收入可能增长， 但利润率可能下降。"
        },
        {
            "type": "heading",
            "text": "什么是净利润增长率？"
        },
        {
            "type": "paragraph",
            "text": "净利润增长率用来观察公司最终盈利的变化速度。"
        },
        {
            "type": "paragraph",
            "text": "研究公司时， 可以把收入增长和净利润增长放在一起观察。"
        },
        {
            "type": "paragraph",
            "text": "因此，增长率最好不要只看一个数字， 而应该同时观察收入、利润和利润率。"
        },
        {
            "type": "heading",
            "text": "什么是资产负债率？"
        },
        {
            "type": "paragraph",
            "text": "资产负债率是非常常见的财务结构指标。"
        },
        {
            "type": "callout",
            "title": "资产负债率 = 总负债 ÷ 总资产",
            "content": "它可以帮助我们观察公司的资产中有多少比例来自负债。"
        },
        {
            "type": "paragraph",
            "text": "例如公司总资产 100 亿元， 总负债 40 亿元， 那么资产负债率就是 40%。"
        },
        {
            "type": "paragraph",
            "text": "资产负债率高低没有一个适用于所有行业的绝对标准。"
        },
        {
            "type": "paragraph",
            "text": "金融、房地产、制造业、互联网、 消费品等行业的资本结构差异很大。"
        },
        {
            "type": "paragraph",
            "text": "因此更合理的做法是： 和同行比较，同时观察公司自身历史变化。"
        },
        {
            "type": "heading",
            "text": "什么是流动比率？"
        },
        {
            "type": "paragraph",
            "text": "流动比率主要用来观察企业短期偿债能力。"
        },
        {
            "type": "callout",
            "title": "流动比率 = 流动资产 ÷ 流动负债",
            "content": "流动比率 = 流动资产 ÷ 流动负债"
        },
        {
            "type": "paragraph",
            "text": "流动资产包括现金、应收账款、存货等 相对较容易在短期内变现的资产。"
        },
        {
            "type": "paragraph",
            "text": "流动负债则包括短期内需要偿还的债务和经营性负债。"
        },
        {
            "type": "paragraph",
            "text": "流动比率可以帮助投资者初步判断： 公司短期资产是否能够覆盖短期负债。"
        },
        {
            "type": "paragraph",
            "text": "但同样不能机械地认为 “越高越好”。 过多的闲置资产也可能意味着资金使用效率不高。"
        },
        {
            "type": "heading",
            "text": "什么是应收账款周转率？"
        },
        {
            "type": "paragraph",
            "text": "应收账款周转率主要用于观察： 公司收回客户欠款的效率。"
        },
        {
            "type": "paragraph",
            "text": "如果公司的销售增长很快， 但客户迟迟不付款， 应收账款就可能不断增加。"
        },
        {
            "type": "paragraph",
            "text": "因此，应收账款相关指标可以帮助我们进一步判断： 销售收入背后的回款情况是否健康。"
        },
        {
            "type": "callout",
            "title": "收入增长 + 应收账款增长 + 经营现金流",
            "content": "三者应该放在一起观察。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 不同行业的信用政策不同， 周转率也会有很大差异。"
        },
        {
            "type": "heading",
            "text": "什么是存货周转率？"
        },
        {
            "type": "paragraph",
            "text": "存货周转率主要反映公司销售和消化库存的效率。"
        },
        {
            "type": "paragraph",
            "text": "对制造业、零售业和消费品行业来说， 这个指标尤其值得关注。"
        },
        {
            "type": "paragraph",
            "text": "如果存货不断增加， 但销售没有同步增长， 可能意味着产品销售压力增加。"
        },
        {
            "type": "paragraph",
            "text": "当然，企业在扩大产能、 为旺季备货或者应对供应链变化时， 存货增加也可能是正常经营行为。"
        },
        {
            "type": "callout",
            "title": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。",
            "content": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。"
        },
        {
            "type": "heading",
            "text": "什么是总资产周转率？"
        },
        {
            "type": "paragraph",
            "text": "总资产周转率主要观察： 公司利用资产创造收入的效率。"
        },
        {
            "type": "paragraph",
            "text": "简化理解："
        },
        {
            "type": "callout",
            "title": "总资产周转率 ≈ 营业收入 ÷ 平均总资产",
            "content": "总资产周转率 ≈ 营业收入 ÷ 平均总资产"
        },
        {
            "type": "paragraph",
            "text": "如果一家企业拥有大量资产， 但收入规模并不高， 资产使用效率可能相对较低。"
        },
        {
            "type": "paragraph",
            "text": "而轻资产企业通常可能拥有更高的资产周转效率。"
        },
        {
            "type": "paragraph",
            "text": "因此，资产周转率同样需要结合商业模式和行业特点判断。"
        },
        {
            "type": "heading",
            "text": "为什么现金流指标非常重要？"
        },
        {
            "type": "paragraph",
            "text": "第 9 篇已经介绍过， 利润和现金并不是完全相同的概念。"
        },
        {
            "type": "paragraph",
            "text": "对投资者来说， 一个非常重要的问题是： 公司账面上的利润，最终有没有转化成现金？"
        },
        {
            "type": "paragraph",
            "text": "因此，在研究公司时， 应该特别关注经营活动产生的现金流。"
        },
        {
            "type": "callout",
            "title": "长期来看，一家优秀企业不仅需要持续创造利润， 还需要持续产生健康的经营现金流。",
            "content": "长期来看，一家优秀企业不仅需要持续创造利润， 还需要持续产生健康的经营现金流。"
        },
        {
            "type": "heading",
            "text": "经营现金流和净利润应该怎么看？"
        },
        {
            "type": "paragraph",
            "text": "一个非常实用的观察方法， 是把经营活动现金流与净利润放在一起。"
        },
        {
            "type": "paragraph",
            "text": "如果公司长期净利润增长， 同时经营现金流也能够稳定增长， 通常说明利润具有较好的现金支撑。"
        },
        {
            "type": "paragraph",
            "text": "如果净利润长期很高， 但经营现金流长期明显偏弱， 就值得进一步研究。"
        },
        {
            "type": "paragraph",
            "text": "这并不意味着 “经营现金流小于净利润就一定有问题”， 而是提醒投资者进一步理解利润的形成过程。"
        },
        {
            "type": "heading",
            "text": "ROE 可以进一步拆解吗？"
        },
        {
            "type": "paragraph",
            "text": "可以。"
        },
        {
            "type": "paragraph",
            "text": "这是财务分析中非常重要的一步。"
        },
        {
            "type": "paragraph",
            "text": "经典的杜邦分析可以把 ROE 拆解为几个部分， 用来观察企业高 ROE 到底来自哪里。"
        },
        {
            "type": "callout",
            "title": "ROE ≈ 净利率 × 总资产周转率 × 权益乘数",
            "content": "三个部分分别帮助我们理解盈利能力、 资产使用效率和财务杠杆。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "paragraph",
            "text": "所以看到高 ROE 时， 最重要的问题不是“高不高”， 而是： “为什么高？”"
        },
        {
            "type": "heading",
            "text": "财务指标最重要的是趋势"
        },
        {
            "type": "paragraph",
            "text": "财务指标不能只看一个时间点。"
        },
        {
            "type": "paragraph",
            "text": "假设一家公司的 ROE 是："
        },
        {
            "type": "paragraph",
            "text": "即使今年 ROE 仍然不低， 但趋势已经发生变化。"
        },
        {
            "type": "paragraph",
            "text": "如果同时发现毛利率下降、 净利率下降、应收账款增加， 那么就应该进一步研究公司竞争力是否正在发生变化。"
        },
        {
            "type": "callout",
            "title": "财务分析不是寻找一个漂亮的数字， 而是观察一组数字长期如何变化。",
            "content": "财务分析不是寻找一个漂亮的数字， 而是观察一组数字长期如何变化。"
        },
        {
            "type": "heading",
            "text": "为什么要和同行比较？"
        },
        {
            "type": "paragraph",
            "text": "财务指标脱离行业背景以后， 很容易产生错误判断。"
        },
        {
            "type": "paragraph",
            "text": "假设一家公司的净利率是 8%。"
        },
        {
            "type": "paragraph",
            "text": "单独看 8% 很难判断好坏。"
        },
        {
            "type": "paragraph",
            "text": "如果同行平均只有 3%， 那么 8% 可能非常优秀。"
        },
        {
            "type": "paragraph",
            "text": "但如果同行普遍达到 20%， 那么 8% 可能就相对一般。"
        },
        {
            "type": "callout",
            "title": "财务指标应该同时进行三种比较：",
            "content": "公司自身历史比较、 同行业公司比较、 公司与自身商业模式比较。"
        },
        {
            "type": "heading",
            "text": "什么样的财务数据通常更值得关注？"
        },
        {
            "type": "paragraph",
            "text": "对一家成熟、健康的企业来说， 我们通常希望看到一组相互匹配的数据。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "收入增长",
                    "text": "主营业务规模持续扩大。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "利润增长",
                    "text": "收入增长能够转化成盈利增长。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "利润率稳定",
                    "text": "毛利率和净利率没有持续恶化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "ROE 健康",
                    "text": "股东资本能够持续产生较好的回报。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "现金流稳定",
                    "text": "利润具有较好的现金支撑。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "哪些变化值得投资者警惕？"
        },
        {
            "type": "paragraph",
            "text": "财务分析不仅是寻找优点， 同样需要寻找潜在风险。"
        },
        {
            "type": "paragraph",
            "text": "这些现象都不能直接证明公司有问题， 但都值得继续研究。"
        },
        {
            "type": "paragraph",
            "text": "财务指标更像是 “问题雷达”， 而不是简单的“好坏评分器”。"
        },
        {
            "type": "heading",
            "text": "用一个例子理解财务指标"
        },
        {
            "type": "paragraph",
            "text": "假设有两家公司 A 和 B。"
        },
        {
            "type": "paragraph",
            "text": "两家公司营业收入都是 100 亿元。"
        },
        {
            "type": "paragraph",
            "text": "从这些指标看， A 公司似乎拥有更好的盈利能力和资本回报能力。"
        },
        {
            "type": "paragraph",
            "text": "但是研究不能到这里结束。"
        },
        {
            "type": "paragraph",
            "text": "我们还应该继续问："
        },
        {
            "type": "paragraph",
            "text": "这就是财务指标真正的使用方式： 指标负责提出问题，研究负责寻找答案。"
        },
        {
            "type": "heading",
            "text": "建立自己的财务指标分析框架"
        },
        {
            "type": "paragraph",
            "text": "到这里，可以把本篇内容浓缩成一个简单的分析框架。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第一步：看增长",
                    "text": "收入和净利润有没有增长？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第二步：看盈利",
                    "text": "毛利率、净利率和 ROE 怎么样？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第三步：看效率",
                    "text": "资产、存货和应收账款使用效率怎么样？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第四步：看风险",
                    "text": "负债和短期偿债能力是否健康？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第五步：看现金",
                    "text": "利润有没有真正转化为经营现金流？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "第六步：看趋势",
                    "text": "这些指标是在改善还是恶化？"
                }
            ]
        },
        {
            "type": "heading",
            "text": "不要孤立使用任何一个财务指标"
        },
        {
            "type": "paragraph",
            "text": "这是本篇最重要的原则之一。"
        },
        {
            "type": "paragraph",
            "text": "没有任何一个财务指标能够单独判断一家公司的好坏。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "paragraph",
            "text": "所以真正专业的财务分析， 通常需要把多个指标放在一起观察。"
        },
        {
            "type": "callout",
            "title": "单个指标看“点”，多个指标看“面”， 长期趋势才能帮助我们理解“变化”。",
            "content": "单个指标看“点”，多个指标看“面”， 长期趋势才能帮助我们理解“变化”。"
        },
        {
            "type": "heading",
            "text": "财务指标最终要回到公司经营"
        },
        {
            "type": "paragraph",
            "text": "学习财务指标的最终目的， 并不是记住几十个公式。"
        },
        {
            "type": "paragraph",
            "text": "真正重要的是通过指标重新理解公司的经营。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "paragraph",
            "text": "当这些问题能够与公司的商业模式、 行业地位和竞争优势联系起来时， 财务指标才真正发挥了作用。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "财务指标是连接 财务报表 和 公司分析 的重要桥梁。"
        },
        {
            "type": "paragraph",
            "text": "最后记住："
        },
        {
            "type": "callout",
            "title": "不要为了寻找“最好的指标”， 而忽略整个公司的经营逻辑。",
            "content": "真正值得研究的是： 增长、盈利、效率、财务结构和现金流， 能不能长期形成一个相互匹配的整体。"
        }
    ]
};
export default sq_13_01;
