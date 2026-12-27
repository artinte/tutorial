/* STOCK QUANT · CHAPTER 30 · SECTION 4 */
export const sq_30_04 = {
    "id": "planned-30-4",
    "title": "研究复现与治理",
    "status": "published",
    "topics": [
        {
            "number": "30.4.1",
            "title": "实验记录与版本管理"
        },
        {
            "number": "30.4.2",
            "title": "数据、代码与参数归档"
        },
        {
            "number": "30.4.3",
            "title": "结果复核与独立验证"
        },
        {
            "number": "30.4.4",
            "title": "研究结论的适用范围与披露"
        },
        {
            "number": "30.4.5",
            "title": "实验登记、唯一实验编号与研究结果索引"
        },
        {
            "number": "30.4.6",
            "title": "数据快照、代码提交、参数与运行环境的绑定"
        },
        {
            "number": "30.4.7",
            "title": "同行复核、独立重跑与研究审计追踪"
        }
    ],
    "outcomes": [
        "能够为每次研究实验建立唯一标识并绑定数据、代码、参数和环境。",
        "能够独立重跑研究并核对关键结果。",
        "能够披露研究适用范围、限制、失败结果和策略变更历史。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、实验必须可追溯"
        },
        {
            "type": "paragraph",
            "text": "每次回测或因子实验都应分配唯一experiment_id，并保存研究假设、股票池版本、数据快照ID、数据可得时间规则、代码commit、参数文件哈希、依赖环境、随机种子、运行时间和输出文件哈希。只保存一张收益曲线截图无法复现结果。"
        },
        {
            "type": "table",
            "headers": [
                "记录项",
                "建议字段",
                "作用"
            ],
            "rows": [
                [
                    "实验身份",
                    "experiment_id、created_at、owner",
                    "唯一定位实验"
                ],
                [
                    "数据",
                    "snapshot_id、source_version、PIT规则",
                    "重建输入"
                ],
                [
                    "代码",
                    "git_commit、dirty_flag、parser_version",
                    "重建逻辑"
                ],
                [
                    "参数",
                    "config_hash、universe_id、rebalance_rule",
                    "重建策略"
                ],
                [
                    "环境",
                    "python_version、package_lock、OS",
                    "重建运行环境"
                ],
                [
                    "结果",
                    "metrics.json、trades.parquet、hashes",
                    "校验输出一致性"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、数据快照和代码版本绑定"
        },
        {
            "type": "paragraph",
            "text": "数据快照应记录每张输入表的版本、抽取时间、行数、主键范围和内容哈希。若供应商回溯修订数据，必须能定位当次实验使用的是哪一版。代码仓库应记录精确commit，工作区有未提交改动时应标记dirty并禁止将实验标为正式可复现版本。"
        },
        {
            "type": "formula",
            "latex": "ExperimentID=Hash(DataSnapshot\\\\Vert CodeCommit\\\\Vert ConfigHash\\\\Vert EnvironmentLock)",
            "explanation": "实验ID可由关键输入摘要生成，也可由实验登记服务分配UUID；无论采用何种方案，都要保证唯一性并保存完整元数据。"
        },
        {
            "type": "heading",
            "text": "三、独立复核和结果一致性"
        },
        {
            "type": "paragraph",
            "text": "独立复核应从原始数据快照开始重新运行，而不是复制原结果。核对因子截面、选股名单、目标权重、订单、成交、费用、净值和绩效指标；对随机算法固定种子并记录版本。若浮点计算或并行执行导致轻微差异，应预先定义容差，不能事后扩大容差掩盖实质差异。"
        },
        {
            "type": "heading",
            "text": "四、研究结论披露"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "策略假设、投资范围、基准和持有期限。",
                "数据来源、历史覆盖、PIT版本和授权限制。",
                "回测区间、训练/验证/测试划分和调参次数。",
                "交易成本、滑点、容量和未成交处理假设。",
                "主要风险、失效条件、市场环境依赖和未解决问题。",
                "是否经过独立重跑，哪些部分仍是近似模拟。"
            ]
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：实验登记指纹"
        },
        {
            "type": "code",
            "language": "python",
            "title": "生成可复核的实验配置指纹",
            "content": "import json\nfrom hashlib import sha256\n\n\ndef experiment_fingerprint(metadata):\n    required = {\"data_snapshot\", \"git_commit\", \"config\", \"environment_lock\"}\n    if required - set(metadata):\n        raise ValueError(\"incomplete experiment metadata\")\n    payload = json.dumps(metadata, sort_keys=True, separators=(\",\", \":\"), ensure_ascii=False)\n    return sha256(payload.encode(\"utf-8\")).hexdigest()\n\nmeta = {\"data_snapshot\": \"snapshot-2026-01\", \"git_commit\": \"abc123\",\n        \"config\": {\"universe\": \"all_a_share\", \"rebalance\": \"monthly\"},\n        \"environment_lock\": \"requirements-hash\"}\nassert experiment_fingerprint(meta) == experiment_fingerprint(meta)\nchanged = dict(meta, git_commit=\"def456\")\nassert experiment_fingerprint(meta) != experiment_fingerprint(changed)"
        },
        {
            "type": "heading",
            "text": "六、研究治理的完成标准"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节规定数据快照、代码、配置、环境和研究结论的可追溯性；第35章负责项目交付和验收文档。治理模块定义实验过程的可信标准，交付模块将标准落实为用户可接收的产品与维护材料。"
        },
        {
            "type": "paragraph",
            "text": "一项研究只有在数据、代码、参数和环境可定位，关键结果能独立重跑，数据与未来函数审计通过，交易成本和容量假设透明，结论边界明确时，才算形成可交付研究成果。策略上线后还需持续监控实盘偏差、因子衰减、风险暴露和交易异常；回测通过不等于永久有效。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "为一个完整策略实验生成登记记录，绑定数据快照、Git commit、参数、环境锁文件和输出哈希。由另一人从登记信息独立重跑，逐项核对选股、权重、成交和绩效。"
        }
    ]
};
export default sq_30_04;
