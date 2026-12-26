/* STOCK QUANT · CHAPTER 24 · SECTION 24.02 */
export const sq_24_02 = {
    "id": "planned-24-2",
    "title": "数据处理基础",
    "status": "published",
    "topics": [
        {
            "number": "24.2.1",
            "title": "NumPy 数组与向量化计算"
        },
        {
            "number": "24.2.2",
            "title": "pandas Series 与 DataFrame"
        },
        {
            "number": "24.2.3",
            "title": "时间序列索引与重采样"
        },
        {
            "number": "24.2.4",
            "title": "缺失值、异常值与数据合并"
        }
    ],
    "outcomes": [
        "能够准确解释数据处理基础涉及的核心概念，并说明其适用边界。",
        "能够围绕NumPy 数组与向量化计算、pandas Series 与 DataFrame、时间序列索引与重采样开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、NumPy数组与向量化计算"
        },
        {
            "type": "paragraph",
            "text": "NumPy提供多维数组和向量化运算，适合处理价格、收益、权重和矩阵。数组通常要求元素具有统一数据类型，计算效率高于逐项Python循环。需要理解形状（shape）、维度（ndim）、数据类型和广播规则，避免因维度错位产生静默错误。"
        },
        {
            "type": "formula",
            "latex": "r_t=\\frac{P_t}{P_{t-1}}-1",
            "explanation": "简单收益率可对价格数组按时间轴计算。应先处理停牌、复权和缺失价格，再计算收益。"
        },
        {
            "type": "heading",
            "text": "二、pandas Series与DataFrame"
        },
        {
            "type": "paragraph",
            "text": "Series是一维带索引数据结构，DataFrame是二维带行列标签的表格。金融数据通常以日期和证券代码作为索引或字段。pandas运算可能按标签对齐而不是按位置对齐，合并前必须确认索引唯一性、证券标识和时间频率。"
        },
        {
            "type": "heading",
            "text": "三、时间序列索引与重采样"
        },
        {
            "type": "paragraph",
            "text": "时间序列索引应使用明确时区和交易日历。重采样可把分钟数据聚合成日频或把日频聚合为周频，但OHLC、成交量和成交额需要不同聚合规则：开盘取首值、最高取最大值、最低取最小值、收盘取末值，成交量和成交额通常求和。"
        },
        {
            "type": "heading",
            "text": "四、缺失值、异常值与数据合并"
        },
        {
            "type": "paragraph",
            "text": "缺失值可能代表停牌、未披露、不适用或数据供应缺口，不能统一填零。异常值需要区分真实极端行情和数据错误。合并数据时应检查主键、重复行、时间对齐和一对多关系；错误的merge可能使行数膨胀并重复计算收益或财务指标。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "先检查每张表的主键是否唯一。",
                "明确证券代码、交易所和历史代码映射。",
                "按时间字段对齐，不用最近日期盲目替代。",
                "合并后检查行数、重复键和缺失率变化。",
                "保留原始字段和清洗标记，避免覆盖来源数据。"
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "构建一份包含证券代码、日期、OHLC、成交量和行业字段的DataFrame，检查重复键、缺失值和时间索引，并说明不同字段的重采样规则。"
        },
        {
            "type": "heading",
            "text": "五、金融数据中的分组计算与时间对齐"
        },
        {
            "type": "paragraph",
            "text": "多证券数据通常是长表结构，每行对应一个证券在一个交易日的记录。计算收益率、滚动波动率或移动平均时，应先按security_id分组并按trade_date排序，避免把上一只股票的收盘价误当成下一只股票的前一期价格。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "按证券分组计算收益率和滚动波动率",
            "content": "import pandas as pd\n\n\ndef add_returns(frame: pd.DataFrame) -> pd.DataFrame:\n    data = frame.sort_values([\"security_id\", \"trade_date\"]).copy()\n    grouped = data.groupby(\"security_id\", sort=False)[\"adj_close\"]\n    data[\"return_1d\"] = grouped.pct_change()\n    data[\"volatility_20d\"] = (\n        data.groupby(\"security_id\")[\"return_1d\"]\n        .transform(lambda s: s.rolling(20, min_periods=20).std() * (252 ** 0.5))\n    )\n    return data"
        },
        {
            "type": "heading",
            "text": "六、分钟数据聚合为日线"
        },
        {
            "type": "code",
            "language": "python",
            "title": "OHLCV重采样规则",
            "content": "daily = (\n    intraday.sort_values([\"security_id\", \"timestamp\"])\n    .set_index(\"timestamp\")\n    .groupby(\"security_id\")\n    .resample(\"1D\")\n    .agg({\n        \"open\": \"first\",\n        \"high\": \"max\",\n        \"low\": \"min\",\n        \"close\": \"last\",\n        \"volume\": \"sum\",\n        \"amount\": \"sum\",\n    })\n    .dropna(subset=[\"open\", \"close\"])\n)"
        },
        {
            "type": "paragraph",
            "text": "重采样还必须使用交易日历过滤非交易日，并明确集合竞价、午间休市、盘后交易和停牌的处理方式。日线OHLC不是对所有字段简单取平均；若数据包含复权价格和真实成交价格，也不能混在同一个聚合结果中。"
        },
        {
            "type": "heading",
            "text": "七、合并数据时验证主键和行数"
        },
        {
            "type": "code",
            "language": "python",
            "title": "使用merge验证一对一关系",
            "content": "keys = [\"security_id\", \"trade_date\"]\nmerged = bars.merge(\n    financial_snapshot,\n    on=keys,\n    how=\"left\",\n    validate=\"one_to_one\",\n    indicator=True,\n)\n\nif len(merged) != len(bars):\n    raise ValueError(\"merge changed the row count\")\n\nunmatched = merged.loc[merged[\"_merge\"] != \"both\", keys]"
        },
        {
            "type": "paragraph",
            "text": "财务数据往往按报告期、公告日和可得时间组织，不一定能直接按交易日等值连接。正式研究应使用按可得时间向后匹配的as-of逻辑，并保证同一证券在一个决策时点只使用一条有效记录。"
        },
        {
            "type": "practice",
            "title": "本节实践：完成一个多证券行情处理任务",
            "content": "准备至少两只证券的日线数据，按证券分组计算收益率和20日波动率；再把分钟数据聚合为日线，并用merge验证方式关联行业信息。检查排序、重复键、缺失值和交易日历。"
        }
    ]
};
export default sq_24_02;
