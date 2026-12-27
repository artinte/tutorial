/* STOCK QUANT · CHAPTER 23 · SECTION 04 */
export const sq_23_04 = {
    "id": "planned-23-4",
    "title": "数据接口与自动化",
    "status": "published",
    "topics": [
        {
            "number": "23.4.1",
            "title": "HTTP、REST API 与请求参数"
        },
        {
            "number": "23.4.2",
            "title": "JSON、CSV、数据库与文件格式"
        },
        {
            "number": "23.4.3",
            "title": "频率限制、缓存与增量更新"
        },
        {
            "number": "23.4.4",
            "title": "数据采集任务与异常监控"
        },
        {
            "number": "23.4.5",
            "title": "重试、限流、幂等与断点续采机制"
        },
        {
            "number": "23.4.6",
            "title": "定时调度、任务依赖与历史数据回补"
        },
        {
            "number": "23.4.7",
            "title": "数据落库对账、质量告警与失败任务恢复"
        }
    ],
    "outcomes": [
        "能够设计可靠、可恢复、可监控的金融数据采集任务。",
        "能够处理分页、限流、重试、幂等、增量更新和历史回补。",
        "能够通过数据对账和质量告警发现采集链路异常。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、接口请求必须明确方法、参数和响应契约"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节聚焦API请求、限流、增量同步、幂等、调度和失败恢复；数据字段含义及PIT规则由第23.1—23.3节定义。本节解决“如何可靠取数”，不重新定义“什么数据可用”。"
        },
        {
            "type": "paragraph",
            "text": "HTTP API通常通过GET查询资源、POST提交复杂请求；REST接口常用路径表达资源、查询参数表达过滤条件。采集程序应明确认证方式、超时、分页字段、排序规则、响应状态码、数据单位、时间区间边界和接口版本。不要假定所有接口都使用相同分页方式或返回完整历史数据。"
        },
        {
            "type": "table",
            "headers": [
                "项目",
                "建议约定",
                "风险"
            ],
            "rows": [
                [
                    "请求参数",
                    "symbol、start_date、end_date、page、page_size",
                    "日期闭区间/开区间理解错误"
                ],
                [
                    "排序",
                    "按业务时间和稳定主键升序/降序",
                    "分页期间数据变化造成漏行"
                ],
                [
                    "超时",
                    "连接超时与读取超时分开配置",
                    "任务永久挂起"
                ],
                [
                    "响应校验",
                    "HTTP状态、业务状态码、字段schema",
                    "HTTP 200不代表业务成功"
                ],
                [
                    "版本",
                    "固定API版本与解析器版本",
                    "供应商字段升级导致静默错列"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、分页、限流和重试策略"
        },
        {
            "type": "paragraph",
            "text": "分页要保存游标或最后成功页，不能只依赖页码；若接口支持cursor或更新时间戳游标，通常比offset分页更适合增量同步。遇到429应遵守Retry-After或供应商限流规则；遇到5xx可退避重试；遇到400/401/403等客户端或权限错误，应先修正参数和授权，不能无限重试。"
        },
        {
            "type": "formula",
            "latex": "Delay_k=min(Delay_{max},Delay_0\\times 2^k)+Jitter",
            "explanation": "指数退避用于暂时性失败。Jitter用于打散多个任务的重试时间；生产实现还应设置最大尝试次数、总耗时上限和可重试错误白名单。"
        },
        {
            "type": "heading",
            "text": "三、增量同步、重叠窗口和幂等写入"
        },
        {
            "type": "paragraph",
            "text": "对按更新时间变化的数据，可使用watermark记录上次成功同步到的时间。为覆盖供应商迟到数据和修订，下一批应回看一个重叠窗口，再按业务主键与版本字段upsert或追加版本。幂等要求同一批数据重复执行不会产生重复事实，也不会把较旧版本覆盖到较新版本。"
        },
        {
            "type": "formula",
            "latex": "NextStart=LastSuccessfulWatermark-OverlapWindow",
            "explanation": "例如日频数据回看3个交易日，财务公告回看数天或更长；窗口长度由数据迟到分布决定。最终以稳定主键、版本号和来源更新时间判定写入，而不是仅靠采集时间。"
        },
        {
            "type": "heading",
            "text": "四、Python参考实现：重试与幂等批次"
        },
        {
            "type": "code",
            "language": "python",
            "title": "有界重试、watermark和幂等键",
            "content": "import time\nimport random\nfrom hashlib import sha256\n\nRETRYABLE = {429, 500, 502, 503, 504}\n\n\ndef retry_call(call, max_attempts=5, base_delay=0.5, max_delay=8.0):\n    for attempt in range(max_attempts):\n        status, payload = call()\n        if 200 <= status < 300:\n            return payload\n        if status not in RETRYABLE or attempt == max_attempts - 1:\n            raise RuntimeError(f\"request failed: HTTP {status}\")\n        delay = min(max_delay, base_delay * (2 ** attempt))\n        time.sleep(delay + random.uniform(0, delay * 0.2))\n    raise AssertionError(\"unreachable\")\n\n\ndef idempotency_key(source, dataset, business_key, version):\n    raw = \"|\".join([source, dataset, business_key, version]).encode(\"utf-8\")\n    return sha256(raw).hexdigest()\n\n\ndef next_window(last_success, overlap_days):\n    from datetime import date, timedelta\n    return date.fromisoformat(last_success) - timedelta(days=overlap_days)\n\nassert next_window(\"2026-05-10\", 3).isoformat() == \"2026-05-07\"\nassert idempotency_key(\"vendor\", \"daily\", \"S001|2026-05-10\", \"v1\") == idempotency_key(\"vendor\", \"daily\", \"S001|2026-05-10\", \"v1\")"
        },
        {
            "type": "heading",
            "text": "五、调度、依赖和失败恢复"
        },
        {
            "type": "paragraph",
            "text": "任务编排应显式声明依赖，例如证券主数据更新成功后才能更新日行情映射，交易日历确认后才能生成当日缺口检查，原始数据落库后才能运行标准化和研究层计算。每次任务运行需记录run_id、输入区间、代码版本、开始结束时间、读取/新增/更新/拒绝行数和错误摘要。失败恢复应从最后一个已提交检查点继续，而不是从头覆盖。"
        },
        {
            "type": "table",
            "headers": [
                "任务状态",
                "含义",
                "恢复策略"
            ],
            "rows": [
                [
                    "pending",
                    "等待依赖或调度",
                    "依赖满足后执行"
                ],
                [
                    "running",
                    "正在处理",
                    "超时后检查租约和心跳"
                ],
                [
                    "succeeded",
                    "结果已提交并对账",
                    "推进watermark"
                ],
                [
                    "retryable_failed",
                    "暂时性网络/服务故障",
                    "退避后重试"
                ],
                [
                    "permanent_failed",
                    "权限、参数或schema错误",
                    "人工修复后重跑"
                ],
                [
                    "partial",
                    "部分分区成功",
                    "仅重跑失败分区并做总量对账"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "六、数据质量与对账门禁"
        },
        {
            "type": "paragraph",
            "text": "知识边界：第23.3节讲数据的正确性、历史版本和PIT验收；本节讲接口运行层的可用性、完整性、增量同步、幂等与任务恢复。业务字段校验可调用前一模块的数据质量规则，但不重复定义PIT模型。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "行数：与上游返回条数、历史基线或交易日预期范围对比。",
                "唯一性：业务主键重复数必须为零，或进入明确的去重流程。",
                "完整性：关键字段空值率、日期覆盖率和证券覆盖率。",
                "合理性：价格非负、成交量非负、权重在合理范围、财务报表勾稽关系。",
                "连续性：交易日缺口与停牌、节假日、上市日期相互解释。",
                "版本：新版本应可追溯到原版本，禁止无记录覆盖。",
                "告警：按严重级别区分阻断、警告和信息，不把所有异常都自动修正。"
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "设计一个日行情增量采集任务：说明接口分页方式、请求频率、超时、重试白名单、watermark、重叠窗口、幂等键、断点位置、对账规则和告警条件。模拟一次429、一次字段缺失和一次重复执行，验证任务能安全恢复。"
        }
    ]
};
export default sq_23_04;
