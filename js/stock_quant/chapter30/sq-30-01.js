/* STOCK QUANT · CHAPTER 30 · SECTION 1 */
export const sq_30_01 = {
    "id": "planned-30-1",
    "title": "常见回测偏差",
    "status": "published",
    "topics": [
        {
            "number": "30.1.1",
            "title": "未来函数、前视偏差与时间穿越"
        },
        {
            "number": "30.1.2",
            "title": "幸存者偏差、样本选择与历史成分偏差"
        },
        {
            "number": "30.1.3",
            "title": "数据挖掘、多重检验与过拟合风险"
        },
        {
            "number": "30.1.4",
            "title": "标签泄漏、特征泄漏与信息边界"
        }
    ],
    "outcomes": [
        "能够识别财务披露、指数成分、公司行为和交易时点中的未来函数。",
        "能够构造包含退市证券的历史股票池并避免幸存者偏差。",
        "能够审查标签泄漏、特征泄漏和多重试验造成的虚假显著性。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、未来函数与时间穿越"
        },
        {
            "type": "paragraph",
            "text": "未来函数是把决策时点尚不可知的信息用于历史决策。常见来源包括：用报告期末日期代替财报公告日；用今天的修订财务数据回填历史；使用当前指数成分或当前仍上市股票构建历史样本；使用当日收盘价生成信号又假定同一收盘价成交；用全天成交量判断盘中订单是否可成交。"
        },
        {
            "type": "table",
            "headers": [
                "风险来源",
                "错误做法",
                "正确做法"
            ],
            "rows": [
                [
                    "财务数据",
                    "按report_period_end直接join行情",
                    "按announcement/available_at做as-of join"
                ],
                [
                    "修订版本",
                    "用当前数据库最新历史值",
                    "保留版本并按决策时点选择"
                ],
                [
                    "指数/行业",
                    "使用当前成分和分类回填",
                    "使用历史生效区间和当时可得版本"
                ],
                [
                    "信号/成交",
                    "收盘后信号按同日收盘成交",
                    "按下一可交易时点撮合"
                ],
                [
                    "成交量",
                    "用全天成交量决定盘中成交量",
                    "使用决策时点前可见量或保守模型"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、幸存者偏差与历史证券池"
        },
        {
            "type": "paragraph",
            "text": "只使用当前仍上市股票，会排除历史退市、破产、吸收合并和长期停牌证券，通常高估历史策略表现。历史股票池应从证券生命周期表重建，包含当时上市的证券和其后退市的证券，并使用当时有效的风险警示、板块、指数成分和行业分类。退市收益和退出价格需要按真实制度处理，不能直接删除退市样本。"
        },
        {
            "type": "heading",
            "text": "三、标签泄漏与训练/测试边界"
        },
        {
            "type": "paragraph",
            "text": "若标签是未来20日收益，训练样本的标签区间可能跨越验证集起点；相邻样本的标签窗口还可能重叠。随机打乱时间序列会让未来样本进入训练集。时间序列任务应按时间切分；在交叉验证中根据标签区间purge重叠样本，并设置embargo隔离期。"
        },
        {
            "type": "formula",
            "latex": "TrainSample\\;valid\\;only\\;if\\;LabelEnd_i < TestStart",
            "explanation": "简化purge条件：训练样本的标签结束时间必须早于测试窗口起点。若标签有不规则事件窗口，应使用每个样本的真实label_start/label_end区间检查重叠。"
        },
        {
            "type": "heading",
            "text": "四、多重检验和策略筛选偏差"
        },
        {
            "type": "paragraph",
            "text": "研究者尝试越多的因子、窗口、阈值和过滤条件，偶然出现高Sharpe或高IC的概率越大。必须保存全部试验，而不只是最终策略；记录试验总数、参数搜索空间、选择标准和停止规则。可结合多重检验校正、Deflated Sharpe、Reality Check或其他适用方法，但任何单一校正都不能代替真正的样本外验证。"
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：按标签区间清除重叠样本"
        },
        {
            "type": "code",
            "language": "python",
            "title": "时间切分与purge检查",
            "content": "import pandas as pd\n\n\ndef purge_overlapping_train(train: pd.DataFrame, test_start: pd.Timestamp) -> pd.DataFrame:\n    required = {\"label_start\", \"label_end\"}\n    if required - set(train.columns):\n        raise ValueError(\"train must contain label_start and label_end\")\n    # 保守规则：标签结束时间必须早于测试窗口开始时间。\n    return train.loc[pd.to_datetime(train[\"label_end\"]) < test_start].copy()\n\n\ndef assert_no_future_features(frame: pd.DataFrame):\n    decision = pd.to_datetime(frame[\"decision_time\"])\n    available = pd.to_datetime(frame[\"feature_available_at\"])\n    if (available > decision).any():\n        raise ValueError(\"future information detected in feature set\")\n\ntrain = pd.DataFrame({\"label_start\": pd.to_datetime([\"2024-01-01\", \"2024-01-10\", \"2024-02-01\"]),\n                      \"label_end\": pd.to_datetime([\"2024-01-20\", \"2024-02-05\", \"2024-02-20\"])})\nkept = purge_overlapping_train(train, pd.Timestamp(\"2024-02-01\"))\nassert len(kept) == 1"
        },
        {
            "type": "heading",
            "text": "六、回测偏差审计清单"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节识别未来函数、幸存者偏差、标签泄漏和多重检验等回测偏差；第30.2节负责正式的样本外、Walk-forward、Purged CV和稳健性验证。偏差审计先确保实验可信，稳健性验证再评估策略是否依赖某个样本或参数。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "所有特征有available_at，且不晚于decision_time。",
                "所有标签明确起止区间，训练与测试标签不重叠。",
                "股票池包含历史退市证券，证券身份和生命周期按时点查询。",
                "指数成分、行业分类、交易规则和费率均有历史版本。",
                "信号、订单、成交和结算时间顺序正确。",
                "所有尝试和参数搜索均有记录，测试集未参与调参。"
            ]
        },
        {
            "type": "heading",
            "text": "七、时间切分案例：训练、验证与最终测试必须隔离"
        },
        {
            "type": "paragraph",
            "text": "假设研究区间为2016—2025年，可以将2016—2020年作为训练期，2021—2022年作为验证期，2023—2025年作为最终样本外测试期。训练期用于估计因子权重和模型参数；验证期用于选择少量预先定义的模型方案；最终测试期只运行一次或按事先约定的滚动规则评估，不能根据测试结果反复修改模型后仍称为样本外。"
        },
        {
            "type": "paragraph",
            "text": "如果标签是未来20个交易日收益，训练样本中最后20个交易日的标签可能跨入验证期。需要按标签实际结束时间做purge，并根据标签窗口和信息重叠设置embargo。滚动训练还应确保每个再训练时点只使用当时已披露的特征和标签。"
        },
        {
            "type": "heading",
            "text": "八、过拟合与多重试验"
        },
        {
            "type": "paragraph",
            "text": "如果研究者尝试了数百种因子、参数和股票池，再只展示表现最好的一种，最优结果很可能包含数据挖掘偏差。应保存全部试验次数、参数空间、失败结果和研究决策；报告样本外收益、回撤、换手、成本敏感性和不同市场状态表现。一个策略在训练期表现突出、验证期明显衰减、样本外失效，通常说明规律不稳定或过拟合。"
        },
        {
            "type": "callout",
            "title": "样本外不是一次切分就万事大吉",
            "content": "市场制度、交易费用、行业结构和投资者行为会变化。应采用滚动或扩展窗口复核，并保留真正未参与调参的最终测试区间。历史样本外通过也不保证未来收益。"
        },
        {
            "type": "heading",
            "text": "跨章案例第四步：收益标签、成本和样本外验证"
        },
        {
            "type": "paragraph",
            "text": "沿用4月30日15:00信号，假设策略在下一交易日开盘后执行。未来收益标签必须从实际可执行价格开始计算，而不是从4月30日收盘价或财报报告期末开始计算。若使用未来20个交易日收益作为标签，应保存label_start、label_end；训练/验证切分时，凡label_end跨越验证期边界的训练样本都应purge，并按标签重叠程度设置embargo。"
        },
        {
            "type": "paragraph",
            "text": "再假设A、B、C在持有期的教学收益分别为+5%、+2%、−3%，按目标权重40.00%、34.29%、25.71%计算，组合毛收益约为40%×5%+34.29%×2%+25.71%×(−3%)≈1.92%。这只是用于演示加权收益的虚构数据，不是历史行情，也没有扣除佣金、印花税、过户费、滑点和未成交影响。"
        },
        {
            "type": "paragraph",
            "text": "最终研究报告必须并列展示毛收益和净收益，并报告换手率、最大回撤、波动率、相对基准超额、行业/市值暴露、成交容量及不同市场阶段结果。若只有毛收益1.92%而没有交易成本和样本外表现，不能据此认定策略有效。"
        },
        {
            "type": "callout",
            "title": "端到端案例的验收条件",
            "content": "同一决策时点、同一股票池、同一财报版本、同一因子定义、同一目标权重、真实可执行成交和正确收益标签必须完全对齐。任何一环使用了未来信息，后续组合收益再漂亮也没有研究意义。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "审查一个历史选股回测，逐项检查财务公告时点、历史股票池、指数成分、收盘信号成交、标签窗口和参数搜索记录。构造一项未来函数测试和一项purge测试。"
        }
    ]
};
export default sq_30_01;
