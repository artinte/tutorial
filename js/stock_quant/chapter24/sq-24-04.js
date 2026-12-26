/* STOCK QUANT · CHAPTER 24 · SECTION 24.04 */
export const sq_24_04 = {
    "id": "planned-24-4",
    "title": "数据库与工程实践",
    "status": "published",
    "topics": [
        {
            "number": "24.4.1",
            "title": "SQL 与关系型数据库"
        },
        {
            "number": "24.4.2",
            "title": "Parquet、分区与列式存储"
        },
        {
            "number": "24.4.3",
            "title": "本地缓存与数据版本"
        },
        {
            "number": "24.4.4",
            "title": "测试、异常处理与性能优化"
        },
        {
            "number": "24.4.5",
            "title": "模块边界、接口契约与依赖管理"
        },
        {
            "number": "24.4.6",
            "title": "单元测试、集成测试与回归测试"
        },
        {
            "number": "24.4.7",
            "title": "性能分析、并行计算与任务资源管理"
        }
    ],
    "outcomes": [
        "能够准确解释数据库与工程实践涉及的核心概念，并说明其适用边界。",
        "能够围绕SQL 与关系型数据库、Parquet、分区与列式存储、本地缓存与数据版本开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、SQL与关系型数据库"
        },
        {
            "type": "paragraph",
            "text": "关系型数据库以表、行、列和约束组织数据。证券主数据、行情、财务指标和公司行为可以按主键关联。SQL查询应明确筛选条件、连接键、聚合粒度和排序规则。多表连接前要确认一对一、一对多或多对多关系，防止连接后重复行导致成交额、利润或权重被重复累计。"
        },
        {
            "type": "heading",
            "text": "二、Parquet与列式存储"
        },
        {
            "type": "paragraph",
            "text": "Parquet等列式格式适合分析型数据，读取时可以只加载需要的列，并结合日期、市场或证券范围进行分区。分区字段应匹配常见查询方式，避免产生大量极小文件。数据存储设计还要考虑压缩、类型、时区、版本和模式演进。"
        },
        {
            "type": "heading",
            "text": "三、缓存、版本与数据分层"
        },
        {
            "type": "paragraph",
            "text": "缓存用于减少重复读取和计算，但缓存必须有失效规则。原始层保留供应商原貌和来源信息；标准层统一证券标识、单位、时间和字段口径；研究层保存特征、标签和模型输入。任何修订都应保留来源版本，不能覆盖历史数据后失去追溯能力。"
        },
        {
            "type": "heading",
            "text": "四、测试、异常处理与性能"
        },
        {
            "type": "paragraph",
            "text": "单元测试验证单个函数和边界条件；集成测试验证数据源、数据库和模块之间协作；回归测试确认修改没有破坏既有结果。性能优化应先测量瓶颈，再考虑向量化、分区读取、批量处理、并行和缓存。过早并行化可能增加状态复杂度和结果不确定性。"
        },
        {
            "type": "heading",
            "text": "五、接口契约与模块边界"
        },
        {
            "type": "paragraph",
            "text": "模块接口应明确输入字段、数据类型、单位、时间语义、输出结构、异常状态和版本兼容规则。行情、财务、因子和回测模块应通过清晰的数据契约协作，避免彼此直接依赖内部实现。接口变更应有版本管理和迁移说明。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "为一张日行情表设计主键、字段类型、日期分区和质量检查；写出一个按证券与日期范围查询的SQL，并说明如何避免连接财务表时产生重复记录。"
        },
        {
            "type": "heading",
            "text": "六、数据表约束、幂等写入与事务"
        },
        {
            "type": "paragraph",
            "text": "数据库层应通过主键、唯一约束、非空约束和检查约束保护基础数据。日行情通常至少需要security_id与trade_date组成唯一键；如果同一证券同一天存在不同频率或不同复权口径，应把频率和价格类型纳入数据集标识。重复导入应使用幂等写入，不能每次同步都追加重复行。"
        },
        {
            "type": "code",
            "language": "sql",
            "title": "日行情表的基本约束示例",
            "content": "CREATE TABLE daily_bars (\n    security_id TEXT NOT NULL,\n    trade_date DATE NOT NULL,\n    open NUMERIC,\n    high NUMERIC,\n    low NUMERIC,\n    close NUMERIC,\n    volume BIGINT,\n    amount NUMERIC,\n    source TEXT NOT NULL,\n    source_version TEXT,\n    PRIMARY KEY (security_id, trade_date),\n    CHECK (high IS NULL OR low IS NULL OR high >= low),\n    CHECK (volume IS NULL OR volume >= 0),\n    CHECK (amount IS NULL OR amount >= 0)\n);"
        },
        {
            "type": "paragraph",
            "text": "数据更新应在事务中完成：先写入临时批次，校验主键、数量级和日期范围，再原子替换或合并到正式表。若中途失败，应能够回滚，避免留下只更新了一部分证券或日期的半成品数据。"
        },
        {
            "type": "heading",
            "text": "七、自动化测试与性能优化"
        },
        {
            "type": "list",
            "items": [
                "单元测试：验证收益率、复权、单位换算、滚动窗口和异常值规则。",
                "集成测试：验证数据源、标准化层、数据库和研究模块之间的接口契约。",
                "回归测试：固定一组历史样本，检查代码修改后关键指标是否意外变化。",
                "数据质量测试：检查主键唯一、交易日历、OHLC逻辑、字段范围和版本一致性。",
                "性能测试：先定位慢查询、重复计算和内存瓶颈，再决定索引、分区、批量处理或并行计算。"
            ]
        },
        {
            "type": "paragraph",
            "text": "性能优化不能改变计算口径。并行任务应避免重复写入同一主键；缓存应有失效策略；多进程任务应记录输入版本和输出范围。优化前后应使用同一数据快照和测试集比较结果。"
        },
        {
            "type": "practice",
            "title": "本节实践：建立数据层测试清单",
            "content": "为日行情表建立主键和检查约束，编写重复记录、负成交量、最高价低于最低价和日期缺失等测试。模拟一次增量更新失败，验证事务回滚和幂等重跑结果。"
        }
    ]
};
export default sq_24_04;
