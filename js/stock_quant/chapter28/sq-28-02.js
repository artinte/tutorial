/* STOCK QUANT · CHAPTER 28 · SECTION 2 */
export const sq_28_02 = {
    "id": "planned-28-2",
    "title": "因子组合与模型",
    "status": "published",
    "topics": [
        {
            "number": "28.2.1",
            "title": "多因子评分、排序与权重合成"
        },
        {
            "number": "28.2.2",
            "title": "线性模型、正则化与因子收益估计"
        },
        {
            "number": "28.2.3",
            "title": "主成分分析与因子降维的适用场景"
        },
        {
            "number": "28.2.4",
            "title": "因子权重约束、滚动估计与动态调整"
        }
    ],
    "outcomes": [
        "能够构造等权、标准分数和模型估计等多因子合成方法。",
        "能够处理因子相关性、缺失、方向和权重约束。",
        "能够避免使用测试期收益估计模型参数。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、多因子合成的三种基本路径"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节研究多个因子如何合成为一个可排序的综合分数，以及如何估计和约束因子权重；第27章负责单因子的定义、标准化和有效性检验，第28.1节负责将分数转成选股集合，第28.4节负责将选中证券转成组合目标权重。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "等权合成：各因子统一方向并标准化后等权平均，透明、稳健但不区分预测能力。",
                "研究评分：依据经济逻辑设定权重，权重需预先登记并做敏感性分析。",
                "统计/机器学习模型：用历史训练样本估计因子收益或预测未来收益，必须严格做时间切分和正则化。"
            ]
        },
        {
            "type": "formula",
            "latex": "Score_{i,t}=\\sum_{k=1}^{K}w_k z_{i,t}^{(k)}",
            "explanation": "z为方向统一后的标准化因子，w为权重。必须记录因子版本、训练窗口、权重来源和缺失值覆盖率。"
        },
        {
            "type": "paragraph",
            "text": "数值案例：假设价值、动量和质量三个因子的标准化分数分别为0.8、0.4和1.2，权重分别为0.5、0.3和0.2，则综合分数=0.5×0.8+0.3×0.4+0.2×1.2=0.76。分数只用于横截面排序，仍需检验行业暴露、缺失覆盖、因子相关性和交易成本。"
        },
        {
            "type": "heading",
            "text": "二、相关性和冗余"
        },
        {
            "type": "paragraph",
            "text": "两个高度相关的因子可能重复表达同一风险暴露，例如PE和E/P本质上互为倒数（在盈利为正且定义一致时）。简单等权会让同一经济维度被重复计权。应先分析截面相关、时间稳定性和行业/规模暴露，再决定保留、合成或降权。相关性不是唯一依据：经济含义不同的因子也可能短期相关。"
        },
        {
            "type": "heading",
            "text": "三、回归估计与正则化"
        },
        {
            "type": "formula",
            "latex": "r_{i,t+1}=\\alpha_t+\\sum_k\\beta_{k,t}z_{i,t}^{(k)}+\\epsilon_{i,t+1}",
            "explanation": "横截面回归可估计因子收益或预测关系。系数只能由训练窗口内、当时可用的历史样本估计；标准误需考虑横截面和时间相关。"
        },
        {
            "type": "formula",
            "latex": "\\hat\\beta=\\arg\\min_\\beta\\{\\|y-X\\beta\\|_2^2+\\lambda\\|\\beta\\|_2^2\\}",
            "explanation": "Ridge正则化通过惩罚系数平方降低共线性和过拟合；lambda只能在训练/验证区间选择。Lasso可产生稀疏系数，但在高度相关因子中选择可能不稳定。"
        },
        {
            "type": "paragraph",
            "text": "普通最小二乘通过最小化样本预测误差估计因子系数；当因子高度相关或样本量有限时，系数可能不稳定。岭回归在损失函数中加入L2惩罚，λ越大，系数收缩越明显。λ应在时间安全的训练/验证流程中选择，不能用最终测试集反复调参。"
        },
        {
            "type": "heading",
            "text": "四、PCA不是自动提高收益的工具"
        },
        {
            "type": "paragraph",
            "text": "主成分分析把相关因子变换为不相关的线性组合，适合压缩冗余维度或识别共同变化，但主成分最大化的是解释方差，不是未来收益预测能力。PCA载荷必须仅用训练期估计并冻结到验证/测试期；若滚动更新，应在每个训练窗口重新估计并记录版本。"
        },
        {
            "type": "heading",
            "text": "五、权重约束与滚动估计"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节研究因子分数如何组合、权重如何训练和滚动更新；第27.4节负责单因子的截面标准化与中性化，第28.1节负责策略筛选，第28.4节负责最终组合权重和交易约束。模型分数不是最终下单数量。"
        },
        {
            "type": "table",
            "headers": [
                "约束",
                "作用",
                "注意事项"
            ],
            "rows": [
                [
                    "权重和为1",
                    "可解释为归一化组合",
                    "允许负权重时含义不同"
                ],
                [
                    "单因子权重上下限",
                    "避免单一因子主导",
                    "边界应事前确定"
                ],
                [
                    "非负权重",
                    "禁止因子方向反向押注",
                    "可能限制风险对冲"
                ],
                [
                    "行业/风格暴露约束",
                    "控制组合结构",
                    "约束过强会移除有效信号"
                ],
                [
                    "换手惩罚",
                    "减少频繁权重变化",
                    "需与实际交易成本一致"
                ]
            ]
        },
        {
            "type": "code",
            "language": "python",
            "title": "有覆盖率门槛的多因子合成",
            "content": "import numpy as np\nimport pandas as pd\n\n\ndef combine_factors(frame, weights, min_coverage=0.8):\n    if any(w < 0 for w in weights.values()) or sum(weights.values()) <= 0:\n        raise ValueError(\"weights must be non-negative and sum to > 0\")\n    cols = list(weights)\n    missing = set(cols) - set(frame.columns)\n    if missing:\n        raise ValueError(f\"missing factors: {sorted(missing)}\")\n    w = pd.Series(weights, dtype=float)\n    valid = frame[cols].notna()\n    coverage = valid.mul(w, axis=1).sum(axis=1) / w.sum()\n    weighted = frame[cols].fillna(0).mul(w, axis=1).sum(axis=1)\n    denominator = valid.mul(w, axis=1).sum(axis=1).replace(0, np.nan)\n    score = weighted.div(denominator).where(coverage >= min_coverage)\n    return score\n\nx = pd.DataFrame({\"value\": [1.0, None], \"quality\": [0.5, 0.4]})\ns = combine_factors(x, {\"value\": 1.0, \"quality\": 1.0}, min_coverage=0.5)\nassert round(s.iloc[0], 6) == 0.75 and round(s.iloc[1], 6) == 0.4"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "对价值、质量、成长和动量四个因子分别构造等权和研究权重合成分数。检查因子相关矩阵、权重敏感性、缺失覆盖率，并使用滚动训练窗口估计一组正则化权重。"
        }
    ]
};
export default sq_28_02;
