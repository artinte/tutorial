/* STOCK QUANT · CHAPTER 23 · SECTION 01 */
export const sq_23_01 = {
    "id": "planned-23-1",
    "title": "金融数据体系",
    "status": "published",
    "topics": [
        {
            "number": "23.1.1",
            "title": "行情、财务、估值与股本数据"
        },
        {
            "number": "23.1.2",
            "title": "指数、基金、宏观与行业数据"
        },
        {
            "number": "23.1.3",
            "title": "公告、新闻、研报与另类数据"
        },
        {
            "number": "23.1.4",
            "title": "免费数据、商业数据与授权边界"
        }
    ],
    "outcomes": [
        "能够区分股票量化研究所需的数据类别、粒度和时间语义。",
        "能够为行情、财务、指数、ETF及另类数据定义来源、主键、频率、单位和质量要求。",
        "能够评估数据授权、再分发和商业使用边界，并建立可追溯的数据目录。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、金融数据不是一张行情表：先建立数据地图"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节建立金融数据类型、粒度、主键和数据源授权的总体地图；第23.2节负责信息检索与证据核验，第23.3节负责PIT、版本和标准化，第23.4节负责接口采集、调度和失败恢复。"
        },
        {
            "type": "paragraph",
            "text": "股票量化研究至少涉及证券主数据、交易行情、财务报表、估值指标、股本与公司行为、指数成分及权重、基金与ETF持仓、行业分类、宏观数据和公告事件。不同数据的观察对象、频率、时间语义和修订机制不同，不能把它们简单拼成一张以股票代码为主键的宽表。"
        },
        {
            "type": "table",
            "headers": [
                "数据域",
                "典型实体/字段",
                "常见频率",
                "关键时间语义"
            ],
            "rows": [
                [
                    "证券主数据",
                    "security_id、ticker、上市/退市日期",
                    "事件驱动",
                    "代码有效区间、状态生效时间"
                ],
                [
                    "行情",
                    "OHLC、成交量、成交额、盘口",
                    "逐笔/分钟/日",
                    "交易所时间、交易日、时区"
                ],
                [
                    "财务",
                    "收入、利润、资产、现金流",
                    "季报/半年报/年报",
                    "报告期、公告时间、版本"
                ],
                [
                    "估值与股本",
                    "总市值、自由流通股本、PE/PB",
                    "日/事件驱动",
                    "价格时点、股本生效日"
                ],
                [
                    "指数与ETF",
                    "成分、权重、净值、持仓",
                    "日/定期披露",
                    "调样生效日、持仓估值日/披露日"
                ],
                [
                    "宏观与行业",
                    "利率、PMI、行业产量",
                    "月/季/日",
                    "发布日期、初值/修订值"
                ],
                [
                    "事件与文本",
                    "公告、问询函、新闻、研报",
                    "事件驱动",
                    "首次公开时间、来源版本"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、数据粒度、主键与事实表设计"
        },
        {
            "type": "paragraph",
            "text": "设计数据表时先回答一行代表什么。日行情表的一行通常是某证券某交易日；财务指标表的一行是某证券、报告期、指标、版本；指数权重表的一行是某指数、样本证券、权重计算批次和生效区间；ETF持仓表的一行是某基金、估值日、证券和披露版本。主键必须能表达这个粒度，不能只用 ticker。"
        },
        {
            "type": "formula",
            "latex": "PrimaryKey = (EntityID, ObservationTime, MetricOrInstrument, Version)",
            "explanation": "这是通用建模模板而非所有表固定使用的四列。应按事实粒度选择字段；例如日行情可用(security_id, trade_date, bar_interval)，财务版本可用(security_id, report_period_end, metric_id, revision_id)。"
        },
        {
            "type": "table",
            "headers": [
                "字段契约项",
                "必须回答的问题",
                "示例"
            ],
            "rows": [
                [
                    "定义",
                    "字段代表什么经济含义？",
                    "营业收入是合并口径还是母公司口径"
                ],
                [
                    "单位",
                    "元、万元、亿元、股、手还是百分比？",
                    "amount_unit=CNY；volume_unit=share"
                ],
                [
                    "频率",
                    "日、分钟、季度还是事件？",
                    "daily / quarterly / event"
                ],
                [
                    "时间语义",
                    "观察时间、披露时间还是生效时间？",
                    "announcement_datetime"
                ],
                [
                    "范围",
                    "全市场、单市场还是特定证券类别？",
                    "A股普通股，不含基金"
                ],
                [
                    "缺失语义",
                    "未知、不适用、未披露还是数据缺失？",
                    "NULL不能自动等同于0"
                ],
                [
                    "版本与来源",
                    "如何回溯原始文件和转换规则？",
                    "source_id、revision_id、transform_version"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "三、行情、财务和估值数据不能混用时间"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节建立金融研究数据的分类、粒度、主键与时间口径；第23.3节深入实现双时间PIT、版本化和历史可见性。本节给出建模原则和数据地图，不重复PIT查询算法和版本更正细节。"
        },
        {
            "type": "paragraph",
            "text": "行情通常按交易所交易时间组织；财务报表按报告期归属，但要到公告发布后才可用于研究；估值指标往往由价格、股本和财务数据组合计算，因此同时继承多个输入的时间约束。某日PE不能只记录PE数值，还应记录价格时点、利润口径、财务版本和计算规则。"
        },
        {
            "type": "formula",
            "latex": "Valuation(t)=Price(t)\\times Shares(t) / Fundamental_{PIT}(t)",
            "explanation": "示意市值/盈利类估值的时间约束。Price、Shares和Fundamental必须各自取决策时点可得版本；若使用报告期末数据替代披露时点，可能引入未来信息。"
        },
        {
            "type": "heading",
            "text": "四、免费、商业和自建数据的治理边界"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "免费可访问不等于可以无限制批量抓取、存储、再分发或商用。",
                "商业数据需记录合同主体、授权范围、用户数、用途、地域、保存期限和再分发限制。",
                "交易所公告等公开信息仍需遵守网站服务条款、版权和合理使用规则；公开不代表所有衍生数据库均可自由商业分发。",
                "自建采集需保存来源URL、采集时间、原始响应、文件哈希、解析器版本和错误日志。",
                "对关键字段保留至少一个可审计的原始来源，不以第三方聚合值作为唯一真相。"
            ]
        },
        {
            "type": "heading",
            "text": "五、Python数据目录与字段契约示例"
        },
        {
            "type": "code",
            "language": "python",
            "title": "定义数据集元数据并校验字段契约",
            "content": "from dataclasses import dataclass\nfrom typing import Literal\n\n@dataclass(frozen=True)\nclass DatasetSpec:\n    name: str\n    grain: str\n    primary_key: tuple[str, ...]\n    frequency: str\n    time_field: str\n    time_semantics: Literal[\"observation\", \"available\", \"valid\"]\n    source: str\n    unit: str | None = None\n\n\ndaily_bar = DatasetSpec(\n    name=\"daily_bar\",\n    grain=\"one security per exchange trading day\",\n    primary_key=(\"security_id\", \"trade_date\"),\n    frequency=\"1d\",\n    time_field=\"trade_date\",\n    time_semantics=\"observation\",\n    source=\"licensed_market_vendor\",\n    unit=\"price:CNY; volume:share; amount:CNY\",\n)\n\n\ndef validate_spec(spec: DatasetSpec) -> None:\n    if not spec.primary_key or len(set(spec.primary_key)) != len(spec.primary_key):\n        raise ValueError(\"primary_key must be non-empty and unique\")\n    if not spec.time_field or not spec.source:\n        raise ValueError(\"time_field and source are required\")\n\nvalidate_spec(daily_bar)\nassert daily_bar.primary_key == (\"security_id\", \"trade_date\")"
        },
        {
            "type": "heading",
            "text": "六、数据接入验收清单"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "同一数据集的主键唯一，且粒度定义可解释。",
                "价格、数量、金额、比例等单位统一并可转换。",
                "交易日、公告日、报告期和有效期字段不混淆。",
                "缺失值与真实零值可以区分。",
                "历史修订不覆盖原始版本。",
                "来源、授权、采集时间和转换版本可追溯。",
                "抽样数据能与交易所、公司公告或合同授权来源核对。"
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "为日行情、季度财务、指数成分权重和ETF持仓各设计一张表。逐一写出一行的含义、主键、单位、观察时间、可得时间、版本字段、数据来源和授权限制。"
        }
    ]
};
export default sq_23_01;
