/* STOCK QUANT · sq.23.03 */
export const sq_23_03 = {
    "id": "planned-23-3",
    "title": "数据管理与标准化",
    "status": "published",
    "topics": [
        {
            "number": "23.3.1",
            "title": "证券主数据、代码映射与标的生命周期"
        },
        {
            "number": "23.3.2",
            "title": "交易日历、时间序列和多市场对齐"
        },
        {
            "number": "23.3.3",
            "title": "财务披露时点、历史版本与 point-in-time 数据"
        },
        {
            "number": "23.3.4",
            "title": "数据字典、元数据、血缘与质量规则"
        },
        {
            "number": "23.3.5",
            "title": "原始层、标准层与研究层：金融数据分层管理"
        },
        {
            "number": "23.3.6",
            "title": "公司行为、复权因子与历史行情序列重建"
        },
        {
            "number": "23.3.7",
            "title": "数据快照、版本冻结与历史修订追踪"
        },
        {
            "number": "23.3.8",
            "title": "行情字段单位、异常校验与数据质量处置"
        }
    ],
    "outcomes": [
        "能够准确解释数据管理与标准化涉及的核心概念，并说明其适用边界。",
        "能够围绕证券主数据、代码映射与标的生命周期、交易日历、时间序列和多市场对齐、财务披露时点、历史版本与 point-in-time 数据开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、PIT数据的核心：研究时点只能看到当时已公开的信息"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节负责证券主数据、财务披露、公司行为和历史版本的PIT建模；第23.2节判断来源是否可信，第23.4节解决如何稳定采集和更新，第29—30章在回测中使用这些历史可得数据。"
        },
        {
            "type": "paragraph",
            "text": "Point-in-Time（PIT，时点可得）数据回答的不是“这家公司后来披露了什么”，而是“在历史决策时点，市场当时已经能够知道什么”。财务数据至少要区分报告期、公告披露时间、数据供应商入库时间和研究系统实际可用时间。报告期末不是信息可得时间；例如三季报对应9月30日，但在公告发布前，策略不能使用该报告中的利润、资产负债和持仓信息。"
        },
        {
            "type": "formula",
            "latex": "AvailableAt(x)=\\max(DisclosureTime(x),\\ IngestTime(x),\\ QualityReleaseTime(x))",
            "explanation": "这是研究系统中较保守的可用时间定义：披露后数据还需经过采集和质量检查，只有通过研究流水线并对策略开放后才可使用。若研究目标模拟公开信息策略，可用披露时间；若模拟真实系统运行，应使用实际入库/发布时点。必须明确研究口径，不能混用。"
        },
        {
            "type": "table",
            "headers": [
                "时间字段",
                "含义",
                "用途"
            ],
            "rows": [
                [
                    "report_period_end",
                    "财务数据对应的报告期末",
                    "识别Q1/H1/9M/FY等报告期间，不代表可用"
                ],
                [
                    "announcement_datetime",
                    "公告首次公开的日期和时间",
                    "公开信息策略的核心可得时间"
                ],
                [
                    "source_published_at",
                    "数据源页面或文件发布时间",
                    "核验供应商发布时间与公告时间差异"
                ],
                [
                    "ingested_at",
                    "研究系统抓取并持久化时间",
                    "重建当时系统是否已收到数据"
                ],
                [
                    "validated_at",
                    "质量校验通过时间",
                    "避免把尚未校验的数据用于生产研究"
                ],
                [
                    "effective_from / effective_to",
                    "该版本在事实维度上的有效区间",
                    "描述证券分类、行业归属等随时间变化的属性"
                ],
                [
                    "revision_id / source_version",
                    "更正版本与来源版本",
                    "保留原始披露及后续更正，不覆盖历史"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、双时间模型：事实何时成立，系统何时知道"
        },
        {
            "type": "paragraph",
            "text": "建议对重要金融数据采用双时间（bitemporal）模型。valid_time描述事实在现实世界中适用的期间；transaction_time描述研究系统何时记录或获知该事实。财务报表可以使用 report_period_end 表达报告覆盖期间，announcement_datetime 表达信息公开时间；证券简称、行业分类、上市状态和指数成分等也应保存生效区间与记录时间。"
        },
        {
            "type": "formula",
            "latex": "PITQuery(t)=\\{x\\mid x.valid\\_from\\le t<x.valid\\_to,\\ x.available\\_at\\le t\\}",
            "explanation": "查询时点t的记录必须同时满足事实有效区间和信息可得时间。对于公告更正，旧版本在更正公告前仍是当时可见版本；更正后查询应选择新版本，但历史回测不能回写成当时已经知道更正结果。"
        },
        {
            "type": "heading",
            "text": "三、财务数据版本：原始披露、更正公告和供应商重述"
        },
        {
            "type": "paragraph",
            "text": "同一公司、同一报告期、同一指标可能存在首次披露、主动更正、监管要求更正、供应商映射修订等多个版本。数据仓库应追加保存版本，而不是UPDATE覆盖旧记录。至少区分 source_document_id、revision_id、announcement_datetime、ingested_at、supersedes_revision_id、restatement_reason 和 raw_value。若供应商回溯修订历史数据库，还要保存每次下载快照，避免今天下载的历史表被误当成过去当时可见的数据。"
        },
        {
            "type": "table",
            "headers": [
                "版本",
                "公告可得时间",
                "报告期",
                "归档规则"
            ],
            "rows": [
                [
                    "v1 首次披露",
                    "2025-04-20 18:00",
                    "2024-12-31",
                    "保留原始值及文件哈希"
                ],
                [
                    "v2 更正公告",
                    "2025-04-25 18:00",
                    "2024-12-31",
                    "新增版本，关联supersedes=v1"
                ],
                [
                    "供应商映射修订",
                    "2025-05-02 09:00",
                    "2024-12-31",
                    "保留源文件版本和映射规则版本"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "示例：某公司2024年年报在2025年4月20日18:00首次披露，4月25日18:00发布更正。4月24日收盘前的PIT查询只能返回v1；4月26日的查询可以返回v2。若策略在4月21日交易，却使用今天下载的v2历史数据，就发生了版本前视偏差。"
        },
        {
            "type": "heading",
            "text": "四、证券主数据与标的生命周期也必须PIT"
        },
        {
            "type": "paragraph",
            "text": "证券代码不是永久不变且全市场唯一的实体主键。应使用内部 security_id 作为稳定标识，并记录交易所、市场、证券类别、代码、简称、上市日、退市日、暂停上市/终止上市状态、代码变更和证券类型变更。代码可能在不同市场重复，也可能因转板、吸收合并、简称变化或重新上市发生映射变化。历史股票池必须按当时上市状态和证券身份构建，不能只从当前仍上市证券列表倒推历史样本。"
        },
        {
            "type": "table",
            "headers": [
                "字段",
                "建议类型",
                "说明"
            ],
            "rows": [
                [
                    "security_id",
                    "稳定内部ID",
                    "跨代码变更维持实体关联；合并/换股关系另存事件"
                ],
                [
                    "exchange / market",
                    "受控枚举",
                    "如上交所、深交所、北交所及市场板块"
                ],
                [
                    "ticker / ticker_valid_from / ticker_valid_to",
                    "代码与有效区间",
                    "保留历史代码映射，不能只保存当前代码"
                ],
                [
                    "listing_date / delisting_date",
                    "日期",
                    "构造历史可投资股票池"
                ],
                [
                    "status / status_effective_at",
                    "状态与生效时间",
                    "上市、停牌、退市整理、终止上市等"
                ],
                [
                    "successor_security_id",
                    "可空关联",
                    "吸收合并、换股或证券转换关系，不可简单视作同一股票连续收益"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、交易日历和多市场时间对齐"
        },
        {
            "type": "paragraph",
            "text": "行情、财务公告、基金持仓和宏观数据使用不同时间频率。日线价格按交易日索引，财务数据按报告期和公告时点，ETF持仓按估值日和披露日，宏观数据还可能有初值与修订值。对齐时应先定义策略决策时间、市场时区和交易日历，再执行as-of join；禁止把未来发布的数据向前填充。周末或节假日公告还需明确下一可交易时点，盘后公告通常不能用于当日收盘前的决策。"
        },
        {
            "type": "formula",
            "latex": "SignalTime=\\min\\{t\\in TradingCalendar\\mid t\\ge AvailableAt\\}",
            "explanation": "这是将信息可用时间映射到策略可交易时点的简化规则。若策略在收盘前决策，盘后公告应映射到下一个交易日；若策略在收盘后计算、下一交易日开盘交易，则需明确订单生成和成交时间。"
        },
        {
            "type": "heading",
            "text": "六、数据分层、血缘和质量控制"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "Raw层：原始公告文件、原始行情、供应商响应、抓取时间、文件哈希；原则上只追加，不覆盖。",
                "Standard层：统一证券ID、字段名、币种、单位、期间、时区、会计科目映射和版本关系。",
                "Research层：单季还原、TTM、因子、ETF权重等衍生数据；必须记录公式版本、输入记录ID和计算时间。",
                "每个字段都要有数据字典：定义、来源、单位、频率、时点语义、缺失值含义、质量规则和责任人。",
                "质量异常应生成可追踪事件：异常值、缺失、重复、迟到、修订、勾稽失败和映射变更，不得静默填补。"
            ]
        },
        {
            "type": "heading",
            "text": "七、公司行为与历史行情重建"
        },
        {
            "type": "paragraph",
            "text": "分红、送转、配股、增发、拆并股、吸收合并和退市会改变证券数量、价格或证券身份。原始未复权价格应作为事实数据保存；前复权、后复权和总回报序列应作为可重建的衍生层，记录公司行为事件、现金分红、送转比例、除权日、权益登记日、复权算法版本及计算截止日。不能把今天计算的前复权历史序列不加说明地当作历史时点已经存在的价格序列。"
        },
        {
            "type": "heading",
            "text": "八、Python参考实现：版本化记录与PIT查询"
        },
        {
            "type": "paragraph",
            "text": "下面用纯Python示例演示同一报告期多版本的可得时间过滤。生产系统应使用带时区的时间类型、数据库约束和唯一键，并对每次导入保留源文件哈希、抓取批次及映射版本。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "PIT版本选择与证券有效区间查询",
            "content": "from datetime import datetime\n\n\ndef available_asof(rows, decision_time):\n    cutoff = datetime.fromisoformat(decision_time)\n    visible = [row for row in rows\n               if datetime.fromisoformat(row[\"available_at\"]) <= cutoff]\n    # 同一实体、报告期和指标，选择决策时点已可见的最新版本。\n    latest = {}\n    for row in visible:\n        key = (row[\"security_id\"], row[\"report_period_end\"], row[\"metric\"])\n        if key not in latest or row[\"available_at\"] > latest[key][\"available_at\"]:\n            latest[key] = row\n    return list(latest.values())\n\n\ndef security_valid_asof(rows, decision_date):\n    result = []\n    for row in rows:\n        start = row[\"valid_from\"]\n        end = row.get(\"valid_to\")\n        if start <= decision_date and (end is None or decision_date < end):\n            result.append(row)\n    return result\n\n\nfinancial_versions = [\n    {\"security_id\": \"S001\", \"report_period_end\": \"2024-12-31\",\n     \"metric\": \"net_profit\", \"value\": 100, \"revision_id\": \"v1\",\n     \"available_at\": \"2025-04-20T18:00:00+08:00\"},\n    {\"security_id\": \"S001\", \"report_period_end\": \"2024-12-31\",\n     \"metric\": \"net_profit\", \"value\": 92, \"revision_id\": \"v2\",\n     \"available_at\": \"2025-04-25T18:00:00+08:00\"},\n]\nassert available_asof(financial_versions, \"2025-04-24T15:00:00+08:00\")[0][\"revision_id\"] == \"v1\"\nassert available_asof(financial_versions, \"2025-04-26T09:00:00+08:00\")[0][\"revision_id\"] == \"v2\"\n\nsecurities = [\n    {\"security_id\": \"S001\", \"valid_from\": \"2020-01-01\", \"valid_to\": \"2025-01-01\"},\n    {\"security_id\": \"S001\", \"valid_from\": \"2025-01-01\", \"valid_to\": None},\n]\nassert len(security_valid_asof(securities, \"2024-12-31\")) == 1\n"
        },
        {
            "type": "heading",
            "text": "九、自动化测试与验收规范"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "时间边界测试：公告时点恰好等于决策时点时，按策略约定的严格/非严格规则处理；盘后公告不得进入当日收盘前信号。",
                "版本测试：更正公告前只能返回旧版本，更正公告后返回新版本；旧版本仍可被历史查询。",
                "迟到数据测试：公告已公开但系统尚未采集/校验时，模拟真实系统应保持不可用。",
                "证券生命周期测试：上市前、退市后和代码变更边界不得错误纳入股票池。",
                "重复导入测试：同一源文件重复采集应幂等，不产生重复财务记录。",
                "公司行为测试：复权序列可从原始价格和公司行为事件重建，算法版本变化可追溯。",
                "快照测试：同一历史查询在相同数据快照与规则版本下应得到一致结果。"
            ]
        },
        {
            "type": "heading",
            "text": "十、行情字段单位、异常校验与数据质量处置"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本章前半部分定义PIT时间、版本和公司行为重建；本节集中处理行情数值字段的单位、精度、OHLC逻辑、成交额数量级和异常处理。数据接入的API重试、分页与幂等策略由第23.4节负责，不在此重复。"
        },
        {
            "type": "paragraph",
            "text": "行情数据质量检查应同时覆盖字段定义、单位精度、交易日历、时间戳、复权口径和价格成交逻辑。价格通常以元计，成交量可能以股或手计，成交额可能以元、万元或亿元展示；数据字典必须记录原始单位和标准单位，换算过程应可追溯。"
        },
        {
            "type": "paragraph",
            "text": "时间戳必须绑定交易所、时区和交易日历。节假日、临时休市、半日交易、集合竞价和盘后数据可能造成自然日与交易日错位。跨市场数据不能只按自然日直接拼接；分钟数据还要明确时间戳代表区间起点还是终点。"
        },
        {
            "type": "paragraph",
            "text": "复权价格用于历史收益和图表分析，不应直接用于模拟真实成交。未复权价格对应历史实际交易价格；前复权和后复权适用目的不同。分红、送转、配股、拆并股等公司行为必须与复权因子和股本变化记录对应，才能重建一致的历史序列。"
        },
        {
            "type": "list",
            "items": [
                "OHLC逻辑：最高价不得低于开盘价和收盘价，最低价不得高于开盘价和收盘价；但应先确认字段统计区间一致。",
                "成交逻辑：成交量和成交额不得因单位转换产生负值；零成交、停牌和无报价应使用明确状态，不要用零价格冒充缺失。",
                "价格边界：核对涨跌幅限制、最小报价单位、复权口径和公司行为；规则差异应按证券类别和生效日期处理。",
                "数量级检查：用价格、成交股数和成交额做数量级交叉核对，发现异常时先检查股/手、元/万元等单位。",
                "时间完整性：按交易日历检查重复时间戳、缺失分钟、非交易时段记录和供应商延迟。",
                "来源交叉检查：保留原始记录、供应商、采集时间、修复规则和异常原因，不能静默删除极端行情。"
            ]
        },
        {
            "type": "paragraph",
            "text": "异常数据处置应区分真实极端行情、停牌或无成交、供应商修订、重复记录、时间错位和单位错误。修复时保留原始值、标准化值、异常标记、规则版本和处理时间；无法确认的记录应标记为待核验，而不是把缺失值默认为零。"
        },
        {
            "type": "practice",
            "title": "本节实践：建立行情数据质量检查表",
            "content": "对一份包含日线和分钟线的行情数据执行单位精度、OHLC逻辑、交易日历、时间戳、成交额数量级、复权因子和公司行为检查。输出异常记录清单，逐项注明原始值、异常类型、核验来源、处理决定和规则版本。"
        }
    ]
};
export default sq_23_03;
