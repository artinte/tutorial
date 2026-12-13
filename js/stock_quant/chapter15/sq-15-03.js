/* STOCK QUANT · 15 · 15.3 · 估值方法总览 */
export const sq_15_03 = {
    "id": "migrated-article-stock_valuation",
    "title": "估值方法总览",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "15.3.1",
            "title": "相对估值与绝对估值"
        },
        {
            "number": "15.3.2",
            "title": "股权价值与企业价值估值"
        },
        {
            "number": "15.3.3",
            "title": "资产基础法与分部估值"
        },
        {
            "number": "15.3.4",
            "title": "不同企业适用的估值方法"
        }
    ],
    "outcomes": [
        "能够准确解释估值方法总览涉及的核心概念，并说明其适用边界。",
        "能够围绕相对估值与绝对估值、股权价值与企业价值估值、资产基础法与分部估值开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "stock_valuation.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是股票估值？"
        },
        {
            "type": "paragraph",
            "text": "研究完一家公司的商业模式、财务状况、成长能力和竞争优势之后， 还需要回答一个非常重要的问题： 这家公司现在值多少钱？ 本篇将从 PE、PB、PS、PEG、EV/EBITDA、股息率等常见估值指标出发， 理解股票价格与企业价值之间的关系， 并学习为什么不同类型的公司需要使用不同的估值方法。"
        },
        {
            "type": "paragraph",
            "text": "股票估值，就是尝试判断一家上市公司 大致值多少钱。"
        },
        {
            "type": "paragraph",
            "text": "股票市场每天都会给公司一个价格。 例如，一家公司当前股价为 20 元， 但这并不意味着 20 元就是它真正的价值。"
        },
        {
            "type": "paragraph",
            "text": "市场价格是投资者在交易中形成的结果， 而企业价值则与公司的盈利能力、 资产、现金流、成长空间和风险有关。"
        },
        {
            "type": "paragraph",
            "text": "因此，估值真正要解决的问题是："
        },
        {
            "type": "callout",
            "title": "股票价格是否已经反映了公司的价值和未来预期？",
            "content": "股票价格是否已经反映了公司的价值和未来预期？"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么： 好公司不一定是好股票。"
        },
        {
            "type": "paragraph",
            "text": "一家非常优秀的公司， 如果股票价格已经高到反映了未来很多年的高速增长， 那么投资者未来获得的回报仍然可能并不高。"
        },
        {
            "type": "heading",
            "text": "股票价格和企业价值有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "股票价格是市场交易出来的价格， 企业价值则是投资者根据企业基本面进行分析后， 对公司价值的一种判断。"
        },
        {
            "type": "paragraph",
            "text": "假设一家公司的股票价格是 50 元。"
        },
        {
            "type": "paragraph",
            "text": "如果投资者分析认为公司合理价值大约为 70 元， 那么可能认为股票相对便宜。"
        },
        {
            "type": "paragraph",
            "text": "如果投资者分析认为公司合理价值只有 30 元， 那么可能认为股票相对昂贵。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "股票价格 ≠ 企业价值 估值的目的，就是研究两者之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "当然，企业价值并不是一个精确到个位数的数字。 它通常是一种基于假设和概率的判断。"
        },
        {
            "type": "paragraph",
            "text": "因此估值更适合看成一个 合理区间， 而不是一个绝对准确的数字。"
        },
        {
            "type": "heading",
            "text": "什么是市值？"
        },
        {
            "type": "paragraph",
            "text": "股票估值的第一步，是理解市值。"
        },
        {
            "type": "callout",
            "title": "公司市值 =",
            "content": "股价 × 总股本"
        },
        {
            "type": "paragraph",
            "text": "例如，一家公司总股本为 10 亿股， 当前股价为 20 元， 那么公司的市值就是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "20 元 × 10 亿股 = 200 亿元"
        },
        {
            "type": "paragraph",
            "text": "市值代表市场当前给整个公司股票权益的定价。"
        },
        {
            "type": "paragraph",
            "text": "需要注意， 市值并不等于企业价值。"
        },
        {
            "type": "paragraph",
            "text": "因为企业还可能存在大量债务、现金和其他金融资产。"
        },
        {
            "type": "paragraph",
            "text": "这也是后面理解 EV（企业价值） 的基础。"
        },
        {
            "type": "heading",
            "text": "什么是 PE？为什么最常用？"
        },
        {
            "type": "paragraph",
            "text": "PE 是股票估值中最常见的指标之一。"
        },
        {
            "type": "paragraph",
            "text": "PE 的中文叫做 市盈率。"
        },
        {
            "type": "callout",
            "title": "PE =",
            "content": "市值 ÷ 净利润"
        },
        {
            "type": "paragraph",
            "text": "从每股角度理解，也可以表示为："
        },
        {
            "type": "callout",
            "title": "PE =",
            "content": "股价 ÷ 每股收益 EPS"
        },
        {
            "type": "paragraph",
            "text": "例如，一家公司市值为 100 亿元， 一年净利润为 10 亿元， 那么 PE 就是 10 倍。"
        },
        {
            "type": "paragraph",
            "text": "可以简单理解为： 如果公司未来利润保持不变， 当前市值相当于公司一年利润的多少倍。"
        },
        {
            "type": "paragraph",
            "text": "但这并不意味着投资者真的需要等待 10 年才能回本。 因为企业利润可能增长， 同时市场估值也可能发生变化。"
        },
        {
            "type": "heading",
            "text": "PE 越低是不是越便宜？"
        },
        {
            "type": "paragraph",
            "text": "不一定。"
        },
        {
            "type": "paragraph",
            "text": "这是学习估值时最容易犯的错误之一。"
        },
        {
            "type": "paragraph",
            "text": "假设公司 A 的 PE 是 10 倍， 公司 B 的 PE 是 30 倍。"
        },
        {
            "type": "paragraph",
            "text": "如果只看数字， A 看起来明显更便宜。"
        },
        {
            "type": "paragraph",
            "text": "但如果 A 是一家利润不断下降的传统企业， 而 B 是一家未来五年仍然可能高速增长的企业， 那么 30 倍 PE 并不一定比 10 倍 PE 更贵。"
        },
        {
            "type": "callout",
            "title": "PE 必须结合增长、盈利质量、行业和风险一起分析。",
            "content": "PE 必须结合增长、盈利质量、行业和风险一起分析。"
        },
        {
            "type": "paragraph",
            "text": "所以估值不能只问： “PE 是多少？”"
        },
        {
            "type": "paragraph",
            "text": "更应该问： “这个 PE 对应了什么样的未来预期？”"
        },
        {
            "type": "heading",
            "text": "静态 PE、动态 PE 和 PE TTM 有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "实际研究股票时， 经常会看到不同类型的 PE。"
        },
        {
            "type": "heading",
            "text": "静态 PE",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "静态 PE 通常使用上一完整年度的净利润计算。"
        },
        {
            "type": "paragraph",
            "text": "优点是数据相对稳定， 缺点是可能比较滞后。"
        },
        {
            "type": "heading",
            "text": "PE TTM",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "TTM 是 Trailing Twelve Months， 即过去连续十二个月。"
        },
        {
            "type": "paragraph",
            "text": "PE TTM 使用最近十二个月的利润， 因此通常比静态 PE 更能反映企业当前盈利水平。"
        },
        {
            "type": "heading",
            "text": "动态 PE",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "动态 PE 通常使用对未来利润的预测。"
        },
        {
            "type": "paragraph",
            "text": "因为未来利润本身就是预测值， 所以动态 PE 的不确定性也更高。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "静态 PE：过去完整年度 PE TTM：过去十二个月 动态 PE：未来利润预测"
        },
        {
            "type": "heading",
            "text": "PE 为什么必须和增长放在一起？"
        },
        {
            "type": "paragraph",
            "text": "股票估值本质上是在给未来盈利定价。"
        },
        {
            "type": "paragraph",
            "text": "假设公司 A PE 为 10 倍， 未来利润预计基本不增长。"
        },
        {
            "type": "paragraph",
            "text": "公司 B PE 为 30 倍， 但未来几年利润可能保持较快增长。"
        },
        {
            "type": "paragraph",
            "text": "两家公司不能简单通过 PE 高低判断谁更便宜。"
        },
        {
            "type": "paragraph",
            "text": "因为投资者购买股票， 买的不只是今天的利润， 还包括未来很多年的利润。"
        },
        {
            "type": "callout",
            "title": "估值高低，本质上与未来盈利增长预期有关。",
            "content": "估值高低，本质上与未来盈利增长预期有关。"
        },
        {
            "type": "heading",
            "text": "什么是 PEG？"
        },
        {
            "type": "paragraph",
            "text": "PEG 是把 PE 和利润增长速度联系起来的指标。"
        },
        {
            "type": "callout",
            "title": "PEG ≈ PE ÷ 盈利增长率",
            "content": "PEG ≈ PE ÷ 盈利增长率"
        },
        {
            "type": "paragraph",
            "text": "例如，一家公司 PE 为 30 倍， 预计未来利润增长率为 30%， 那么 PEG 大约为 1。"
        },
        {
            "type": "paragraph",
            "text": "PEG 的思路很简单： 如果企业增长更快， 市场可能愿意给予更高 PE。"
        },
        {
            "type": "paragraph",
            "text": "但 PEG 并不是一个精确的估值公式。"
        },
        {
            "type": "paragraph",
            "text": "最大的问题在于： 未来增长率很难准确预测。"
        },
        {
            "type": "paragraph",
            "text": "因此 PEG 更适合作为辅助指标， 而不能单独决定买卖。"
        },
        {
            "type": "heading",
            "text": "什么是 PB？"
        },
        {
            "type": "paragraph",
            "text": "PB 是 市净率。"
        },
        {
            "type": "callout",
            "title": "PB =",
            "content": "市值 ÷ 净资产"
        },
        {
            "type": "paragraph",
            "text": "从每股角度看："
        },
        {
            "type": "callout",
            "title": "PB =",
            "content": "股价 ÷ 每股净资产"
        },
        {
            "type": "paragraph",
            "text": "例如，一家公司每股净资产为 10 元， 当前股价为 20 元， 那么 PB 就是 2 倍。"
        },
        {
            "type": "paragraph",
            "text": "也就是说， 市场愿意用 2 元的价格购买公司账面上 1 元的净资产。"
        },
        {
            "type": "heading",
            "text": "什么类型的公司适合看 PB？"
        },
        {
            "type": "paragraph",
            "text": "PB 特别适合分析 资产较重、账面资产比较重要 的企业。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "银行",
                "保险",
                "证券公司",
                "部分传统制造企业",
                "部分资源类企业"
            ]
        },
        {
            "type": "paragraph",
            "text": "例如银行拥有大量金融资产和负债， 净资产是非常重要的经营基础。"
        },
        {
            "type": "paragraph",
            "text": "因此研究银行时， PB 往往比单独使用 PE 更有参考意义。"
        },
        {
            "type": "paragraph",
            "text": "但对于互联网平台、 软件公司或者品牌公司， PB 的参考价值可能明显降低。"
        },
        {
            "type": "paragraph",
            "text": "因为这些企业真正重要的价值， 可能来自品牌、客户、技术、数据和商业模式， 而这些资产并不一定完整地反映在账面净资产中。"
        },
        {
            "type": "heading",
            "text": "PB 为什么要和 ROE 一起看？"
        },
        {
            "type": "paragraph",
            "text": "单独看 PB 并不完整。"
        },
        {
            "type": "paragraph",
            "text": "一个非常重要的关系是： PB 应该结合 ROE 观察。"
        },
        {
            "type": "paragraph",
            "text": "假设两家公司 PB 都是 1.5 倍。"
        },
        {
            "type": "paragraph",
            "text": "公司 A ROE 为 5%， 公司 B ROE 为 20%。"
        },
        {
            "type": "paragraph",
            "text": "两家公司的资产创造利润的能力明显不同。"
        },
        {
            "type": "paragraph",
            "text": "如果一家企业能够长期以较高 ROE 创造利润， 市场通常可能愿意给予更高 PB。"
        },
        {
            "type": "callout",
            "title": "估值指标不能脱离盈利能力单独使用。",
            "content": "估值指标不能脱离盈利能力单独使用。"
        },
        {
            "type": "heading",
            "text": "什么是 PS？"
        },
        {
            "type": "paragraph",
            "text": "PS 是 市销率。"
        },
        {
            "type": "callout",
            "title": "PS =",
            "content": "市值 ÷ 营业收入"
        },
        {
            "type": "paragraph",
            "text": "PS 和 PE 最大的区别是： PS 使用收入， 而 PE 使用净利润。"
        },
        {
            "type": "paragraph",
            "text": "这使得 PS 在一些 收入增长很快但利润暂时较低 的公司中具有一定参考价值。"
        },
        {
            "type": "paragraph",
            "text": "例如一家新兴科技公司， 收入正在高速增长， 但由于研发和市场投入很大， 当前仍然没有明显利润。"
        },
        {
            "type": "paragraph",
            "text": "这时候 PE 可能无法使用， PS 就可能成为辅助估值指标。"
        },
        {
            "type": "heading",
            "text": "PS 有什么明显缺点？"
        },
        {
            "type": "paragraph",
            "text": "PS 最大的问题是： 收入不等于利润。"
        },
        {
            "type": "paragraph",
            "text": "假设两家公司收入都是 100 亿元。"
        },
        {
            "type": "paragraph",
            "text": "公司 A 净利润率为 20%， 公司 B 净利润率只有 2%。"
        },
        {
            "type": "paragraph",
            "text": "如果两家公司 PS 都是 3 倍， 它们的盈利能力显然完全不同。"
        },
        {
            "type": "paragraph",
            "text": "因此使用 PS 时， 必须继续观察："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "毛利率",
                "营业利润率",
                "净利率",
                "未来利润率变化",
                "经营现金流"
            ]
        },
        {
            "type": "callout",
            "title": "PS 解决的是“收入规模如何定价”， 但最终仍然需要回到利润和现金流。",
            "content": "PS 解决的是“收入规模如何定价”， 但最终仍然需要回到利润和现金流。"
        },
        {
            "type": "heading",
            "text": "什么是 EV？为什么不能只看市值？"
        },
        {
            "type": "paragraph",
            "text": "前面我们看到， 市值主要代表股东权益的市场价值。"
        },
        {
            "type": "paragraph",
            "text": "但企业经营还涉及债务和现金。"
        },
        {
            "type": "paragraph",
            "text": "因此在比较不同资本结构的公司时， 经常会使用 EV（Enterprise Value，企业价值）。"
        },
        {
            "type": "callout",
            "title": "EV ≈ 市值 + 有息负债 − 现金及现金等价物",
            "content": "EV ≈ 市值 + 有息负债 − 现金及现金等价物"
        },
        {
            "type": "paragraph",
            "text": "简单理解， EV 更接近于： 从整个企业经营角度看，它大约值多少钱。"
        },
        {
            "type": "heading",
            "text": "什么是 EV / EBITDA？"
        },
        {
            "type": "paragraph",
            "text": "EV/EBITDA 是一种常见的企业估值指标。"
        },
        {
            "type": "callout",
            "title": "EV / EBITDA =",
            "content": "企业价值 ÷ EBITDA"
        },
        {
            "type": "paragraph",
            "text": "EBITDA 可以理解为企业在扣除利息、 所得税以及折旧摊销之前的经营收益。"
        },
        {
            "type": "paragraph",
            "text": "这种指标特别适合用于比较： 资本结构不同、折旧较重的企业。"
        },
        {
            "type": "paragraph",
            "text": "例如两家公司的经营业务非常类似， 但一家负债很多， 另一家几乎没有负债。"
        },
        {
            "type": "paragraph",
            "text": "单独比较 PE 可能受到融资结构影响， EV/EBITDA 有时能够提供另外一个角度。"
        },
        {
            "type": "paragraph",
            "text": "但 EBITDA 也不是现金流， 所以同样不能脱离资本开支和现金流单独使用。"
        },
        {
            "type": "heading",
            "text": "为什么最终还要回到现金流？"
        },
        {
            "type": "paragraph",
            "text": "企业的利润很重要， 但利润并不等于真正进入公司的现金。"
        },
        {
            "type": "paragraph",
            "text": "一家公司可能账面上拥有很高利润， 但如果大量收入没有真正收回， 应收账款不断增加， 经营现金流可能并不好。"
        },
        {
            "type": "paragraph",
            "text": "从长期投资角度看， 企业最终能够为股东创造的价值， 与未来能够产生多少现金密切相关。"
        },
        {
            "type": "callout",
            "title": "利润是会计结果， 现金流更接近企业真正能够支配的资金。",
            "content": "利润是会计结果， 现金流更接近企业真正能够支配的资金。"
        },
        {
            "type": "paragraph",
            "text": "因此估值时， 不能只看 PE、PB、PS， 还需要检查："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "经营现金流",
                "资本开支",
                "自由现金流",
                "债务水平",
                "未来现金创造能力"
            ]
        },
        {
            "type": "heading",
            "text": "什么是股息率？"
        },
        {
            "type": "paragraph",
            "text": "对于成熟型企业， 股息也是股票回报的重要组成部分。"
        },
        {
            "type": "callout",
            "title": "股息率 =",
            "content": "每股股息 ÷ 股价"
        },
        {
            "type": "paragraph",
            "text": "例如一家公司每股一年分红 1 元， 当前股价为 20 元， 那么股息率约为 5%。"
        },
        {
            "type": "paragraph",
            "text": "股息率越高， 并不意味着股票一定越便宜。"
        },
        {
            "type": "paragraph",
            "text": "因为高股息可能来自："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "企业盈利稳定",
                "企业缺乏新的投资机会",
                "股票价格下跌",
                "一次性高分红"
            ]
        },
        {
            "type": "paragraph",
            "text": "因此研究股息时， 还需要观察分红是否具有持续性。"
        },
        {
            "type": "heading",
            "text": "为什么不同公司需要不同估值方法？"
        },
        {
            "type": "paragraph",
            "text": "这是股票估值中非常重要的原则。"
        },
        {
            "type": "paragraph",
            "text": "不存在一个指标能够适用于所有公司。"
        },
        {
            "type": "paragraph",
            "text": "不同企业的商业模式、资产结构、 盈利能力和成长阶段不同， 因此适合的估值方法也不同。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "银行、保险、券商 PB、PE、ROE 等指标通常更有参考价值。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "成熟盈利企业 PE、现金流、股息率等方法比较常见。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "高成长企业 PE、PEG、PS、未来利润增长等需要结合分析。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "重资产企业 PB、EV/EBITDA、资产价值等指标值得关注。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "周期行业 需要结合行业周期观察利润，而不能机械使用 PE。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "尚未盈利企业 PE 可能失效，可以观察 PS、现金消耗和未来盈利路径。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "什么是相对估值？"
        },
        {
            "type": "paragraph",
            "text": "前面介绍的 PE、PB、PS 等， 很多时候都属于相对估值思路。"
        },
        {
            "type": "paragraph",
            "text": "所谓相对估值， 就是把一家公司的估值 与其他公司或者历史水平进行比较。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "公司 PE 与行业平均 PE 比较",
                "公司 PB 与竞争对手比较",
                "当前 PE 与公司过去五年 PE 比较",
                "当前股息率与历史水平比较"
            ]
        },
        {
            "type": "paragraph",
            "text": "相对估值的优点是简单、直观， 很适合投资者进行快速比较。"
        },
        {
            "type": "paragraph",
            "text": "但它也有一个问题： 市场整体可能都很贵。"
        },
        {
            "type": "paragraph",
            "text": "如果整个行业都处于高估值状态， 那么一家公司的 PE 比行业平均低， 并不代表它绝对便宜。"
        },
        {
            "type": "heading",
            "text": "为什么要看历史估值？"
        },
        {
            "type": "paragraph",
            "text": "一家公司当前 PE 为 20 倍， 单独看这个数字其实很难判断贵不贵。"
        },
        {
            "type": "paragraph",
            "text": "如果这家公司过去五年 PE 大部分时间都在 10～15 倍， 那么 20 倍可能已经处于较高水平。"
        },
        {
            "type": "paragraph",
            "text": "但如果它过去长期处于 30～40 倍， 当前 20 倍可能反而比较便宜。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "当前估值 + 历史估值 + 行业估值 + 企业基本面"
        },
        {
            "type": "paragraph",
            "text": "这样得到的判断通常比单独看一个 PE 更可靠。"
        },
        {
            "type": "heading",
            "text": "为什么估值应该看区间，而不是一个数字？"
        },
        {
            "type": "paragraph",
            "text": "企业未来的利润、增长率、利率和竞争格局， 都存在不确定性。"
        },
        {
            "type": "paragraph",
            "text": "因此很难准确地说： “这家公司真正价值就是 37.26 元。”"
        },
        {
            "type": "paragraph",
            "text": "更合理的方法通常是建立一个估值区间。"
        },
        {
            "type": "paragraph",
            "text": "例如通过不同假设得到："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "悲观情景：30 元 中性情景：40 元 乐观情景：55 元"
        },
        {
            "type": "paragraph",
            "text": "这样投资者就可以进一步观察： 当前市场价格位于这个区间的什么位置。"
        },
        {
            "type": "heading",
            "text": "高估值真正意味着什么？"
        },
        {
            "type": "paragraph",
            "text": "高估值并不一定意味着股票马上下跌。"
        },
        {
            "type": "paragraph",
            "text": "高估值真正意味着： 市场已经对公司未来抱有较高期待。"
        },
        {
            "type": "paragraph",
            "text": "例如一家公司的 PE 已经达到 50 倍， 那么市场通常已经在价格中反映了 较高的未来盈利增长。"
        },
        {
            "type": "paragraph",
            "text": "如果未来公司真的能够高速增长， 高估值可能逐渐被增长消化。"
        },
        {
            "type": "paragraph",
            "text": "但如果未来增长低于预期， 就可能出现："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "增长不及预期 → 盈利预期下降 → 估值下降 → 股价下跌"
        },
        {
            "type": "paragraph",
            "text": "因此投资者真正需要研究的是： 当前价格隐含了什么样的未来预期？"
        },
        {
            "type": "heading",
            "text": "低估值为什么也可能是陷阱？"
        },
        {
            "type": "paragraph",
            "text": "低 PE、低 PB 并不一定代表低估。"
        },
        {
            "type": "paragraph",
            "text": "一家公司 PE 只有 6 倍， 看起来非常便宜。"
        },
        {
            "type": "paragraph",
            "text": "但如果它所在行业正在萎缩， 公司利润未来可能持续下降， 那么当前 6 倍 PE 可能并不便宜。"
        },
        {
            "type": "paragraph",
            "text": "如果未来利润下降 50%， 那么现在看起来很低的 PE， 可能只是暂时的低估值。"
        },
        {
            "type": "callout",
            "title": "低估值不一定是机会， 也可能反映市场对企业未来的担忧。",
            "content": "低估值不一定是机会， 也可能反映市场对企业未来的担忧。"
        },
        {
            "type": "heading",
            "text": "周期股为什么不能简单看 PE？"
        },
        {
            "type": "paragraph",
            "text": "周期性行业是估值学习中非常典型的例子。"
        },
        {
            "type": "paragraph",
            "text": "假设一家周期公司在行业景气高峰时， 利润达到历史最高水平。"
        },
        {
            "type": "paragraph",
            "text": "此时由于利润非常高， PE 可能只有 5 倍。"
        },
        {
            "type": "paragraph",
            "text": "看起来非常便宜。"
        },
        {
            "type": "paragraph",
            "text": "但如果行业已经接近周期顶部， 未来利润开始下降， 那么这个 5 倍 PE 可能反而处于危险阶段。"
        },
        {
            "type": "paragraph",
            "text": "相反，在行业低谷时， 公司利润可能非常低， PE 可能达到 30～40 倍。"
        },
        {
            "type": "paragraph",
            "text": "这时候单独看 PE， 反而会认为股票非常贵。"
        },
        {
            "type": "callout",
            "title": "周期股估值必须结合行业周期和正常化盈利能力。",
            "content": "周期股估值必须结合行业周期和正常化盈利能力。"
        },
        {
            "type": "heading",
            "text": "什么是 DCF？"
        },
        {
            "type": "paragraph",
            "text": "DCF 是 Discounted Cash Flow， 现金流折现模型。"
        },
        {
            "type": "paragraph",
            "text": "它的核心思想非常简单："
        },
        {
            "type": "callout",
            "title": "一家企业今天值多少钱， 取决于它未来能够产生多少现金， 以及这些未来现金在今天值多少钱。",
            "content": "一家企业今天值多少钱， 取决于它未来能够产生多少现金， 以及这些未来现金在今天值多少钱。"
        },
        {
            "type": "paragraph",
            "text": "未来的钱通常不能直接按照面值计算， 因为存在时间价值和风险。"
        },
        {
            "type": "paragraph",
            "text": "因此需要使用折现率， 将未来现金流折算到今天。"
        },
        {
            "type": "paragraph",
            "text": "DCF 的基本逻辑可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "未来自由现金流 → 折现 → 得到今天的价值"
        },
        {
            "type": "heading",
            "text": "DCF 为什么看起来很科学，却很难准确？"
        },
        {
            "type": "paragraph",
            "text": "DCF 最大的优点， 是直接从企业未来现金创造能力出发。"
        },
        {
            "type": "paragraph",
            "text": "但它最大的缺点也是： 非常依赖假设。"
        },
        {
            "type": "paragraph",
            "text": "例如你需要预测："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "未来收入增长率",
                "未来利润率",
                "资本开支",
                "营运资本变化",
                "未来自由现金流",
                "折现率",
                "长期增长率"
            ]
        },
        {
            "type": "paragraph",
            "text": "只要其中一个关键假设发生较大变化， 最终估值就可能发生明显变化。"
        },
        {
            "type": "callout",
            "title": "DCF 不是预测未来的水晶球， 而是一种帮助投资者理解“价值由什么决定”的工具。",
            "content": "DCF 不是预测未来的水晶球， 而是一种帮助投资者理解“价值由什么决定”的工具。"
        },
        {
            "type": "heading",
            "text": "什么是安全边际？"
        },
        {
            "type": "paragraph",
            "text": "安全边际是价值投资中非常重要的概念。"
        },
        {
            "type": "paragraph",
            "text": "假设你估计一家公司的合理价值大约为 100 元。"
        },
        {
            "type": "paragraph",
            "text": "如果市场价格也是 100 元， 那么你对估值错误的容忍空间非常小。"
        },
        {
            "type": "paragraph",
            "text": "如果市场价格只有 70 元， 那么即使你的估值存在一定误差， 仍然可能拥有一定缓冲。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "合理价值：100 元 市场价格：70 元 差额：30 元 这部分缓冲空间，就是安全边际思维。"
        },
        {
            "type": "paragraph",
            "text": "安全边际并不意味着股票越便宜越好， 而是提醒投资者： 估值永远存在误差。"
        },
        {
            "type": "heading",
            "text": "建立自己的股票估值框架"
        },
        {
            "type": "paragraph",
            "text": "实际研究一家公司时， 不需要一开始就计算非常复杂的模型。"
        },
        {
            "type": "paragraph",
            "text": "可以按照下面的顺序进行。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "01 · 先看公司 先理解商业模式、行业和竞争优势。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "02 · 再看盈利 收入、利润、ROE 和现金流是否健康？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "03 · 选择指标 根据企业类型选择 PE、PB、PS 或 EV/EBITDA。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "04 · 横向比较 与同行竞争对手进行估值比较。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "05 · 纵向比较 与企业自身历史估值进行比较。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "06 · 分析增长 判断当前估值对应了多少未来增长预期。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "07 · 建立区间 不追求一个精确数字，而是建立合理价值区间。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "08 · 留出安全边际 为估值错误和未来不确定性留出空间。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "用一个简单例子理解估值"
        },
        {
            "type": "paragraph",
            "text": "假设有一家制造企业 A。"
        },
        {
            "type": "paragraph",
            "text": "公司目前净利润为 10 亿元， 当前市值为 150 亿元。"
        },
        {
            "type": "paragraph",
            "text": "那么当前 PE 为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "150 ÷ 10 = 15 倍"
        },
        {
            "type": "paragraph",
            "text": "假设同行公司的平均 PE 为 20 倍。"
        },
        {
            "type": "paragraph",
            "text": "单独看起来， 公司 A 的估值低于行业平均水平。"
        },
        {
            "type": "paragraph",
            "text": "但继续研究后发现："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "公司收入增长较慢",
                "市场份额基本没有提升",
                "行业竞争越来越激烈",
                "利润率正在下降",
                "未来利润可能继续下滑"
            ]
        },
        {
            "type": "paragraph",
            "text": "那么 15 倍 PE 就不能简单认为是便宜。"
        },
        {
            "type": "paragraph",
            "text": "如果另一家公司 PE 为 25 倍， 但收入和利润增长很快， 市场份额不断提升， 竞争优势明显， 那么 25 倍 PE 也不一定更贵。"
        },
        {
            "type": "callout",
            "title": "估值必须与企业质量和未来成长结合起来看。",
            "content": "估值必须与企业质量和未来成长结合起来看。"
        },
        {
            "type": "heading",
            "text": "股票估值检查清单"
        },
        {
            "type": "paragraph",
            "text": "当你准备研究一只股票是否值得投资时， 可以依次问自己下面这些问题。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "公司当前市值是多少？",
                "当前 PE、PB、PS 分别是多少？",
                "PE 使用的是静态、TTM 还是未来预测利润？",
                "当前估值与历史估值相比处于什么位置？",
                "当前估值与同行相比处于什么位置？",
                "公司未来几年可能增长多少？",
                "当前股价已经反映了多少增长预期？",
                "如果未来增长低于预期，估值会怎样？",
                "公司是否拥有稳定的现金流？",
                "当前价格是否存在一定安全边际？"
            ]
        },
        {
            "type": "heading",
            "text": "初学者容易犯的几个估值错误"
        },
        {
            "type": "heading",
            "text": "只看 PE",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "PE 很重要，但并不适合所有企业。 银行、周期股、亏损企业等都需要结合其他方法。"
        },
        {
            "type": "heading",
            "text": "认为 PE 越低越好",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "低 PE 可能意味着股票便宜， 也可能意味着市场认为企业未来利润会下降。"
        },
        {
            "type": "heading",
            "text": "认为高 PE 一定危险",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "高 PE 可能反映企业拥有较高成长性。 关键是未来增长能否兑现。"
        },
        {
            "type": "heading",
            "text": "只和同行比较",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "行业整体可能处于高估或者低估状态， 因此还需要观察历史估值和基本面。"
        },
        {
            "type": "heading",
            "text": "把估值算得非常精确",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "企业价值本身存在大量不确定性。 精确到小数点后的估值通常没有实际意义。"
        },
        {
            "type": "heading",
            "text": "忽略未来预期",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "股票价格反映的不只是今天的利润， 还包含市场对未来的预期。"
        },
        {
            "type": "heading",
            "text": "什么才是“便宜的好股票”？"
        },
        {
            "type": "paragraph",
            "text": "真正值得研究的股票， 往往不是简单的低 PE 股票。"
        },
        {
            "type": "paragraph",
            "text": "更完整的逻辑应该是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "好公司 + 合理成长 + 健康财务 + 合理估值 + 安全边际"
        },
        {
            "type": "paragraph",
            "text": "如果一家企业拥有优秀的商业模式， 长期保持较强竞争优势， 盈利和现金流持续增长， 同时市场价格又没有过度反映未来预期， 那么它才可能成为值得长期研究的股票。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么股票研究不能只停留在 “找低 PE 股票”。"
        },
        {
            "type": "heading",
            "text": "从公司分析走向估值分析"
        },
        {
            "type": "paragraph",
            "text": "到这里，我们已经把前面的公司研究 与股票价格连接起来。"
        },
        {
            "type": "paragraph",
            "text": "前面的课程帮助我们理解："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "公司是谁？",
                "公司做什么生意？",
                "公司如何赚钱？",
                "财务状况是否健康？",
                "企业是否能够持续成长？",
                "企业为什么能够保持竞争优势？"
            ]
        },
        {
            "type": "paragraph",
            "text": "而这一篇开始回答："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "公司未来能够赚多少钱？ ↓ 市场现在给它多少钱？ ↓ 当前价格是否合理？"
        },
        {
            "type": "paragraph",
            "text": "这就是从 “研究公司” 走向 “研究股票” 的重要一步。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "股票估值并不是寻找一个神奇的数字， 而是建立价格、价值、盈利和成长之间的联系。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "市值代表市场当前给公司股票权益的定价。",
                "PE 主要从盈利角度观察股票估值。",
                "PB 主要从净资产角度观察企业价值。",
                "PS 可以用于部分尚未形成稳定利润的成长企业。",
                "EV 可以从企业整体经营价值角度进行分析。",
                "EV/EBITDA 可以辅助比较不同资本结构的企业。",
                "股息率对于成熟、高分红企业具有重要参考意义。",
                "不同类型企业应该选择不同的估值方法。",
                "高 PE 不一定贵，低 PE 也不一定便宜。",
                "估值必须结合企业成长、盈利质量和竞争优势。",
                "企业价值应该更适合用区间而不是单一数字表达。",
                "安全边际可以帮助投资者应对估值误差和未来不确定性。"
            ]
        },
        {
            "type": "callout",
            "title": "最重要的一句话：",
            "content": "不要只问一只股票的 PE 是多少， 而要问这个价格对应了多少未来盈利， 这些盈利能不能实现， 以及当前价格是否已经把未来的好消息充分反映了。"
        }
    ]
};
export default sq_15_03;
