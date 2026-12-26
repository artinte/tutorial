/* STOCK QUANT · CHAPTER 06 · SECTION 6.4 */
export const sq_06_04 = {
    "id": "migrated-quote-price-change",
    "title": "股票价格变化与派生行情字段",
    "description": "系统理解最新价、昨收、涨跌额、涨跌幅和日内价格区间之间的关系，并建立可用于行情接口和研究系统的派生字段口径。",
    "status": "published",
    "topics": [
        {
            "number": "6.4.1",
            "title": "最新价、昨收与开盘价的时间关系"
        },
        {
            "number": "6.4.2",
            "title": "涨跌额、涨跌幅与计算基准"
        },
        {
            "number": "6.4.3",
            "title": "日内价格区间、平盘与涨跌停边界"
        },
        {
            "number": "6.4.4",
            "title": "行情接口中的派生字段、精度与异常检查"
        }
    ],
    "outcomes": [
        "能够解释最新价、昨收、开盘价、最高价和最低价的时间含义。",
        "能够正确计算涨跌额、涨跌幅并区分绝对变化和相对变化。",
        "能够识别涨跌幅基准、展示精度、交易规则和数据源定义造成的差异。",
        "能够为行情系统设计一致的价格变化字段并进行交叉校验。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、股票价格变化与派生行情字段",
            "numbering": false
        },
        {
            "type": "heading",
            "text": "什么是股票价格变化？"
        },
        {
            "type": "paragraph",
            "text": "理解昨收、最新价、涨跌额与涨跌幅之间的关系， 看懂股票价格是如何计算和表达变化的。"
        },
        {
            "type": "paragraph",
            "text": "股票价格并不是一个固定不变的数字。 在交易过程中， 买卖双方不断提交订单并发生交易， 最新成交价格也会随之变化。"
        },
        {
            "type": "paragraph",
            "text": "因此，当我们打开股票行情页面时， 经常会看到："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价 涨跌额 涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "这三个字段实际上是在从不同角度描述同一件事情： 当前价格相对于基准价格发生了多大的变化。"
        },
        {
            "type": "heading",
            "text": "什么是最新价？"
        },
        {
            "type": "paragraph",
            "text": "最新价，也叫现价或 Last Price， 通常表示当前行情中最近一笔有效成交对应的价格。"
        },
        {
            "type": "paragraph",
            "text": "例如某只股票当前显示："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价：168.50"
        },
        {
            "type": "paragraph",
            "text": "这意味着当前行情系统记录到的最新成交价格为 168.50。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 最新价不是开盘价，也不是当天最高价或最低价。"
        },
        {
            "type": "paragraph",
            "text": "随着新的成交不断发生， 最新价也可能不断变化。"
        },
        {
            "type": "heading",
            "text": "什么是昨收？"
        },
        {
            "type": "paragraph",
            "text": "昨收，也就是 Previous Close， 通常表示前一个交易日的收盘价格。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "前一个交易日收盘价：165.00"
        },
        {
            "type": "paragraph",
            "text": "那么今天的行情页面通常会以 165.00 作为计算当日涨跌的重要参考基准。"
        },
        {
            "type": "paragraph",
            "text": "需要注意，“昨收”中的“昨”并不一定意味着自然日意义上的昨天。"
        },
        {
            "type": "paragraph",
            "text": "如果今天是星期一， 那么上一交易日可能是星期五。"
        },
        {
            "type": "paragraph",
            "text": "因此更准确的理解是： 昨收 = 上一个交易日的收盘价。"
        },
        {
            "type": "heading",
            "text": "什么是涨跌额？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额表示最新价格相对于参考价格 发生了多少绝对价格变化。"
        },
        {
            "type": "paragraph",
            "text": "在常见的股票行情场景中， 当日涨跌额通常可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌额 = 最新价 − 昨收"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 165.00 最新价 = 168.50 涨跌额 = 168.50 − 165.00 涨跌额 = 3.50"
        },
        {
            "type": "paragraph",
            "text": "因此，这只股票当前相对于上一交易日收盘价上涨了 3.50。"
        },
        {
            "type": "heading",
            "text": "什么是涨跌幅？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额告诉我们价格变化了多少元， 而涨跌幅告诉我们： 这个变化相对于基准价格占多大比例。"
        },
        {
            "type": "paragraph",
            "text": "常见计算方式为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅 = （最新价 − 昨收） ÷ 昨收 × 100%"
        },
        {
            "type": "paragraph",
            "text": "继续使用前面的例子："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 165.00 最新价 = 168.50 涨跌幅 = （168.50 − 165.00）÷ 165.00 × 100% ≈ 2.12%"
        },
        {
            "type": "paragraph",
            "text": "因此： 涨跌额是绝对变化，涨跌幅是相对变化。"
        },
        {
            "type": "heading",
            "text": "涨跌额和涨跌幅有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "两者描述的是同一次价格变化， 只是表达方式不同。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌额",
                    "text": "¥ 表示价格实际变化了多少。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "% 表示价格变化相对于昨收的比例。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "因此，两只股票即使上涨相同的金额， 涨跌幅也可能完全不同。"
        },
        {
            "type": "paragraph",
            "text": "例如一只 10 元股票上涨 1 元， 与一只 100 元股票上涨 1 元， 它们的涨跌额相同，但涨跌幅不同。"
        },
        {
            "type": "heading",
            "text": "什么是绝对价格变化和相对价格变化？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额属于绝对价格变化。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "100 元 → 105 元 变化 +5 元"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅属于相对价格变化："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "5 ÷ 100 × 100% = 5%"
        },
        {
            "type": "paragraph",
            "text": "两种表达方式都很重要。"
        },
        {
            "type": "paragraph",
            "text": "绝对变化适合描述实际价格差， 相对变化则更适合比较不同价格水平的股票。"
        },
        {
            "type": "heading",
            "text": "最新价和开盘价有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "最新价和开盘价都属于当天行情中的价格， 但它们代表的时间位置不同。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "开盘价 ↓ 当日交易开始阶段的价格 最新价 ↓ 当前最近一笔有效成交价格"
        },
        {
            "type": "paragraph",
            "text": "因此，开盘价在一个交易日中通常确定后不会随着后续成交重新定义， 而最新价可能随着交易持续不断变化。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么行情页面通常会同时展示 开盘价和最新价。"
        },
        {
            "type": "heading",
            "text": "最高价和最低价与涨跌有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "最高价和最低价描述的是当前统计区间内 价格曾经达到过的最高和最低水平。"
        },
        {
            "type": "paragraph",
            "text": "在日内行情中，可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最高价 = 当日截至当前时点的最高价格 最低价 = 当日截至当前时点的最低价格"
        },
        {
            "type": "paragraph",
            "text": "因此，最新价通常位于当前最高价和最低价之间："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最低价 ≤ 最新价 ≤ 最高价"
        },
        {
            "type": "paragraph",
            "text": "但在数据异常、字段定义不同或不同统计区间混用时， 需要进一步检查数据来源和时间范围。"
        },
        {
            "type": "heading",
            "text": "上涨和下跌是如何表示的？"
        },
        {
            "type": "paragraph",
            "text": "如果最新价高于昨收， 通常表示股票相对于上一交易日收盘价上涨。"
        },
        {
            "type": "paragraph",
            "text": "如果最新价低于昨收， 则表示股票相对于上一交易日收盘价下跌。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "上涨",
                    "text": "↑ 最新价 ＞ 昨收。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "下跌",
                    "text": "↓ 最新价 ＜ 昨收。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "平盘",
                    "text": "= 最新价 = 昨收。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "什么是平盘？"
        },
        {
            "type": "paragraph",
            "text": "如果最新价与昨收相同， 那么涨跌额为 0， 涨跌幅也为 0%。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价 = 昨收 ↓ 涨跌额 = 0 ↓ 涨跌幅 = 0%"
        },
        {
            "type": "paragraph",
            "text": "平盘并不意味着当天完全没有发生价格波动。"
        },
        {
            "type": "paragraph",
            "text": "例如某只股票当天曾经上涨， 后来又回到昨收价格， 当前最新价仍然可能显示为平盘。"
        },
        {
            "type": "heading",
            "text": "用一个完整例子理解涨跌"
        },
        {
            "type": "paragraph",
            "text": "假设某只股票："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收：100.00 开盘：101.00 最高：105.00 最低：99.50 最新：103.00"
        },
        {
            "type": "paragraph",
            "text": "那么当前涨跌额为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "103.00 − 100.00 = +3.00"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "3.00 ÷ 100.00 × 100% = +3.00%"
        },
        {
            "type": "paragraph",
            "text": "因此当前行情可以概括为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价：103.00 涨跌额：3.00 涨跌幅：3.00%"
        },
        {
            "type": "heading",
            "text": "为什么通常使用昨收计算涨跌幅？"
        },
        {
            "type": "paragraph",
            "text": "因为股票每天都会形成一个新的交易日， 需要一个统一的参考价格来描述当天相对于前一个交易日的变化。"
        },
        {
            "type": "paragraph",
            "text": "上一个交易日的收盘价具有明确的时间边界， 因此通常被用作当天涨跌的参考基准。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "上一个交易日收盘 ↓ 新交易日开始 ↓ 当前最新价 ↓ 计算涨跌和涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "这样可以让不同股票、 不同交易日之间的价格变化拥有相对统一的表达方式。"
        },
        {
            "type": "heading",
            "text": "涨跌幅为什么不是用开盘价计算？"
        },
        {
            "type": "paragraph",
            "text": "因为常见的“当日涨跌幅”定义， 是比较当前价格与上一交易日收盘价格的变化。"
        },
        {
            "type": "paragraph",
            "text": "如果使用开盘价作为基准， 得到的其实是另一种指标："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "（最新价 − 开盘价）÷ 开盘价"
        },
        {
            "type": "paragraph",
            "text": "它描述的是： 从今天开盘到当前价格发生了多大变化。"
        },
        {
            "type": "paragraph",
            "text": "这和常见行情页面中的“涨跌幅” 并不是同一个概念。"
        },
        {
            "type": "heading",
            "text": "涨跌幅为什么会不断变化？"
        },
        {
            "type": "paragraph",
            "text": "因为交易时间内最新价会不断变化。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价变化 ↓ 涨跌额变化 ↓ 涨跌幅变化"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 100 最新价 101 → 涨跌幅 1% 最新价 102 → 涨跌幅 2% 最新价 99 → 涨跌幅 -1%"
        },
        {
            "type": "paragraph",
            "text": "因此实时行情页面中的涨跌幅， 本质上也是一个随着最新价变化而实时更新的计算字段。"
        },
        {
            "type": "heading",
            "text": "涨跌幅和涨跌停有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅描述价格相对于参考价格的变化比例， 而涨跌停则涉及交易规则对价格变化范围的限制。"
        },
        {
            "type": "paragraph",
            "text": "两者概念不同，但在行情页面中经常同时出现。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 ↓ 交易规则计算允许的价格范围 ↓ 涨停价 / 跌停价"
        },
        {
            "type": "paragraph",
            "text": "不同市场、股票类别和交易制度可能存在不同规则。"
        },
        {
            "type": "paragraph",
            "text": "因此不能简单认为所有股票都有完全相同的涨跌幅限制。"
        },
        {
            "type": "heading",
            "text": "行情接口中的价格变化字段"
        },
        {
            "type": "paragraph",
            "text": "在股票行情系统中， 这些概念通常会对应明确的数据字段。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "last → 最新价 prev_close → 昨收 change → 涨跌额 change_percent → 涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "例如，一个统一行情模型可能包含："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "last = 103.00 prev_close = 100.00 change = 3.00 change_percent = 3.00"
        },
        {
            "type": "paragraph",
            "text": "这样前端页面就可以直接使用统一字段， 而不需要了解底层数据源使用什么字段名称。"
        },
        {
            "type": "heading",
            "text": "涨跌和涨跌幅应该由谁计算？"
        },
        {
            "type": "paragraph",
            "text": "在行情系统中， 一个重要问题是： 哪一层负责计算这些派生字段？"
        },
        {
            "type": "paragraph",
            "text": "如果数据源已经提供最新价、昨收、涨跌和涨跌幅， 系统可以根据统一模型直接使用或进行校验。"
        },
        {
            "type": "paragraph",
            "text": "如果数据源只提供最新价和昨收， 那么系统也可以在标准化过程中计算："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "change = last − prev_close change_percent = change ÷ prev_close × 100%"
        },
        {
            "type": "paragraph",
            "text": "对统一行情系统来说， 更重要的是保证最终暴露给上层的数据定义一致。"
        },
        {
            "type": "heading",
            "text": "为什么计算结果有时会出现小数差异？"
        },
        {
            "type": "paragraph",
            "text": "在实际行情数据中， 涨跌幅可能涉及价格精度、 计算精度和展示精度。"
        },
        {
            "type": "paragraph",
            "text": "例如实际计算结果可能是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "2.123456789%"
        },
        {
            "type": "paragraph",
            "text": "但行情页面可能只展示："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "2.12%"
        },
        {
            "type": "paragraph",
            "text": "这并不一定表示原始数据不同， 可能只是显示时进行了四舍五入。"
        },
        {
            "type": "paragraph",
            "text": "因此在数据系统中， 应该区分： 原始计算值与页面展示值。"
        },
        {
            "type": "heading",
            "text": "计算涨跌幅时需要注意什么？"
        },
        {
            "type": "paragraph",
            "text": "最基本的问题是参考价格不能直接作为普通数字处理而不做校验。"
        },
        {
            "type": "paragraph",
            "text": "例如计算："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅 = 涨跌额 ÷ 昨收"
        },
        {
            "type": "paragraph",
            "text": "如果昨收缺失或者为 0， 就不能直接进行正常的百分比计算。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "检查昨收是否存在",
                "检查昨收是否为有效数值",
                "确认价格单位和精度",
                "统一涨跌幅的单位",
                "区分原始值与展示值"
            ]
        },
        {
            "type": "heading",
            "text": "股票价格与涨跌学习中的常见误区"
        },
        {
            "type": "heading",
            "text": "误区一：把最新价当成涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最新价是价格本身， 涨跌幅是相对于参考价格计算出来的比例。"
        },
        {
            "type": "heading",
            "text": "误区二：认为涨跌额越大，涨跌幅一定越大",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌幅还取决于昨收。 不同价格水平的股票不能只通过涨跌额进行比较。"
        },
        {
            "type": "heading",
            "text": "误区三：认为昨收就是自然日的昨天收盘",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "更准确的定义是上一个交易日的收盘价。"
        },
        {
            "type": "heading",
            "text": "误区四：用开盘价代替昨收计算当日涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "这样得到的是相对于开盘价的变化， 不一定是行情页面定义的当日涨跌幅。"
        },
        {
            "type": "heading",
            "text": "误区五：忽略数据精度",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "原始价格和页面展示价格可能存在不同的小数位， 不能因为显示值不同就直接判断数据错误。"
        },
        {
            "type": "heading",
            "text": "如何阅读一张股票价格行情？"
        },
        {
            "type": "paragraph",
            "text": "当看到一张股票行情页面时， 可以按照以下顺序理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最新价",
                    "text": "01 当前最近一笔有效成交对应的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "昨收",
                    "text": "02 上一个交易日的收盘价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌额",
                    "text": "03 最新价相对于昨收的绝对变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "04 最新价相对于昨收的百分比变化。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "掌握这几个字段之后， 一张基础股票行情卡片中的核心价格信息就基本能够读懂。"
        },
        {
            "type": "heading",
            "text": "价格字段之间有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "从数据模型的角度， 这些字段并不是互相独立的。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "prev_close ↓ last − prev_close ↓ change ↓ change ÷ prev_close ↓ change_percent"
        },
        {
            "type": "paragraph",
            "text": "因此： 昨收是参考基准，最新价是当前状态， 涨跌和涨跌幅则是由两者关系产生的派生信息。"
        },
        {
            "type": "paragraph",
            "text": "理解这种关系， 对后续设计统一 Quote 数据模型非常重要。"
        },
        {
            "type": "paragraph",
            "text": "股票价格变化最核心的几个字段， 可以围绕“最新价”和“昨收”来理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最新价",
                    "text": "01 当前最近一笔有效成交对应的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "昨收",
                    "text": "02 上一个交易日的收盘价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌",
                    "text": "03 最新价与昨收之间的绝对价格差。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "04 最新价与昨收之间的相对变化比例。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "最重要的关系可以记住："
        },
        {
            "type": "callout",
            "title": "涨跌额 = 最新价 − 昨收",
            "content": "涨跌幅 = （最新价 − 昨收）÷ 昨收 × 100%"
        },
        {
            "type": "paragraph",
            "text": "价格变化字段与交易规则相互关联，但涨跌幅计算本身不等于涨跌幅限制。不同板块和证券类型的具体价格限制，应结合第4.3节交易制度学习。"
        }
    ]
};
export default sq_06_04;
