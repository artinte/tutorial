/* STOCK QUANT · CHAPTER 23 · SECTION 02 */
export const sq_23_02 = {
    "id": "planned-23-2",
    "title": "信息检索与核验",
    "status": "published",
    "topics": [
        {
            "number": "23.2.1",
            "title": "定期报告与临时公告检索"
        },
        {
            "number": "23.2.2",
            "title": "交易所、监管机构与公司官网"
        },
        {
            "number": "23.2.3",
            "title": "研究报告与第三方数据核验"
        },
        {
            "number": "23.2.4",
            "title": "来源可信度、时间戳与证据留存"
        }
    ],
    "outcomes": [
        "能够从法定披露渠道定位定期报告、临时公告和监管文件。",
        "能够交叉核验公司披露、交易所数据和第三方数据之间的口径差异。",
        "能够为研究结论保存来源、时间戳、原始证据和核验记录。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、先区分信息源，再判断可信度"
        },
        {
            "type": "paragraph",
            "text": "股票研究的信息源可分为法定披露源、监管与交易所信息、公司自愿披露、数据供应商、媒体报道和研究机构观点。不同来源的证明力不同：年报原文可证明公司正式披露了什么，交易所问询函可证明监管提出了哪些问题，媒体报道可作为线索，但不能自动替代原始文件。"
        },
        {
            "type": "table",
            "headers": [
                "来源层级",
                "典型材料",
                "适合确认什么",
                "使用注意"
            ],
            "rows": [
                [
                    "法定披露",
                    "年报、半年报、季报、临时公告",
                    "财务数字、重大事项、正式声明",
                    "区分首次披露与更正版本"
                ],
                [
                    "监管/交易所",
                    "问询函、纪律处分、审核文件",
                    "监管关注点、规则执行和事件进展",
                    "区分问询事实与公司回复"
                ],
                [
                    "公司官网",
                    "产品、产能、客户案例、投资者关系材料",
                    "公司公开介绍和经营信息",
                    "宣传口径需与财报交叉核对"
                ],
                [
                    "数据供应商",
                    "行情、财务标准化字段、行业分类",
                    "批量结构化研究",
                    "核查映射口径、修订和授权"
                ],
                [
                    "媒体/研报",
                    "新闻、行业分析、盈利预测",
                    "发现线索、形成假设",
                    "观点和预测不是已实现事实"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、检索时建立可复现的定位信息"
        },
        {
            "type": "paragraph",
            "text": "检索记录不能只保存一个网页链接。建议至少保存发行人/证券、文件类型、报告期或事件日期、首次公开时间、来源机构、文档标题、URL、下载时间、文件哈希和解析版本。网页可能更新或失效，重要研究应保存合法取得的原始文件副本及其哈希。"
        },
        {
            "type": "formula",
            "latex": "EvidenceID=Hash(SourceID\\\\Vert DocumentID\\\\Vert PublishedAt\\\\Vert FileHash)",
            "explanation": "证据ID可用来关联来源、文件、发布时间和内容哈希。实际系统可采用SHA-256，并额外保存原始文件的字节长度和MIME类型。"
        },
        {
            "type": "heading",
            "text": "三、财务数字核验：从摘要回到报表原文"
        },
        {
            "type": "list",
            "ordered": true,
            "items": [
                "确认报告主体：合并报表还是母公司报表，是否为追溯调整后的比较数据。",
                "确认报告期间：本期、上年同期、年初至报告期末还是单季度。",
                "确认单位：元、万元、亿元；股数是股还是万股。",
                "确认会计项目：营业收入、营业总收入、归母净利润、扣非归母净利润不能互换。",
                "检查勾稽关系：资产=负债+权益；现金流量表期末现金与资产负债表货币资金需考虑受限资金等差异。",
                "对第三方标准化字段，抽样回到原始报表核对映射和版本。"
            ]
        },
        {
            "type": "heading",
            "text": "四、冲突数据的处理顺序"
        },
        {
            "type": "paragraph",
            "text": "当公司公告、交易所页面和供应商数据库出现差异时，不应简单取最新抓取值。先确认是否同一报告主体、同一口径、同一单位、同一版本和同一时点，再判断是披露更正、供应商映射差异、四舍五入还是采集错误。无法消除的差异应保留并标注，不要静默覆盖。"
        },
        {
            "type": "table",
            "headers": [
                "冲突类型",
                "识别方法",
                "处理动作"
            ],
            "rows": [
                [
                    "单位差异",
                    "数值相差10^3或10^4等倍数",
                    "核对原文单位并统一转换"
                ],
                [
                    "口径差异",
                    "归母/扣非/合并/母公司不一致",
                    "保留不同metric_id，不强行合并"
                ],
                [
                    "版本差异",
                    "公告更正时间晚于首次披露",
                    "追加新版本，保留旧版本"
                ],
                [
                    "期间差异",
                    "累计值与单季值混用",
                    "标注period_type并按规则还原"
                ],
                [
                    "映射差异",
                    "供应商字段与原始科目不一致",
                    "记录映射规则版本并复核"
                ],
                [
                    "采集错误",
                    "文件不完整、解析异常或重复",
                    "隔离批次，修复后重跑"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、Python证据登记与核验状态"
        },
        {
            "type": "code",
            "language": "python",
            "title": "证据登记、哈希和冲突标记",
            "content": "from dataclasses import dataclass\nfrom hashlib import sha256\n\n@dataclass(frozen=True)\nclass Evidence:\n    evidence_id: str\n    source: str\n    document_title: str\n    published_at: str\n    retrieved_at: str\n    file_sha256: str\n    status: str\n\n\ndef build_evidence(source, title, published_at, retrieved_at, raw_bytes):\n    digest = sha256(raw_bytes).hexdigest()\n    key = \"|\".join([source, title, published_at, digest]).encode(\"utf-8\")\n    evidence_id = sha256(key).hexdigest()\n    return Evidence(evidence_id, source, title, published_at,\n                    retrieved_at, digest, \"unverified\")\n\n\ndef compare_values(primary, secondary, tolerance=0.0):\n    if primary is None or secondary is None:\n        return \"incomplete\"\n    if abs(primary - secondary) <= tolerance:\n        return \"matched\"\n    return \"conflict_requires_review\"\n\nitem = build_evidence(\n    \"exchange_disclosure\", \"2025 annual report\", \"2026-03-28T20:00:00+08:00\",\n    \"2026-03-28T20:05:00+08:00\", b\"sample report bytes\"\n)\nassert len(item.file_sha256) == 64\nassert compare_values(100.0, 100.0) == \"matched\"\nassert compare_values(100.0, 99.0) == \"conflict_requires_review\""
        },
        {
            "type": "heading",
            "text": "六、事实、推断与待核实事项分层"
        },
        {
            "type": "paragraph",
            "text": "研究数据库应把事实（fact）、分析推断（inference）和未核实线索（unverified）分开。公告披露的合同金额是事实；合同未来能贡献多少收入是分析推断；未经正式披露的客户传闻是未核实线索。三类信息不能混写成一个确定字段，更不能把研报预测或媒体传闻标成公司已实现业绩。"
        },        {
            "type": "heading",
            "text": "七、PIT时间线案例：财报更正不能覆盖历史可见信息"
        },
        {
            "type": "paragraph",
            "text": "假设某上市公司2025年年报于2026年3月28日20:00首次披露，首次披露营业收入为100亿元；公司于2026年4月10日18:30发布更正公告，将收入更正为98亿元。若研究决策时点为4月5日收盘，研究者只能使用首次披露的100亿元；若决策时点为4月11日，则可以使用更正后的98亿元。不能用数据库今天显示的98亿元回填4月5日的历史因子。"
        },
        {
            "type": "table",
            "headers": ["决策时点", "当时可见版本", "可用收入", "禁止事项"],
            "rows": [
                ["2026-03-28 19:59", "尚未披露", "不可用", "不能提前使用年报数据"],
                ["2026-03-29", "首次披露版本V1", "100亿元", "不能使用4月10日更正值"],
                ["2026-04-05", "首次披露版本V1", "100亿元", "不能用当前数据库的最终值回填"],
                ["2026-04-11", "更正版本V2", "98亿元", "仍需保留V1作为历史版本"]
            ]
        },
        {
            "type": "paragraph",
            "text": "这要求数据同时保存报告期、首次公告时间、修订公告时间、供应商入库时间和版本号。若供应商在公告发布后数小时才完成数据入库，真实策略还要考虑系统何时能够获取并处理该数据；理论上的公开时间和实际可交易可得时间并不总是相同。"
        },
        {
            "type": "callout",
            "title": "回测中的关键判断",
            "content": "PIT不是简单按报告期过滤，而是按决策时点能够获得的具体版本过滤。历史报告期属于过去，不代表数据在当时已经公开；公告已公开，也不代表研究系统当时已经完成采集。"
        },

        {
            "type": "practice",
            "title": "本节实践",
            "content": "选择一家上市公司，分别检索最近一期定期报告、一份临时公告和一份交易所监管文件。建立证据登记表，核对报告主体、单位、期间、披露时间和文件哈希，并记录一项第三方数据与原文的交叉核验结果。"
        }
    ]
};
export default sq_23_02;
