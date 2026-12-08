export const introduction = {
    "id": "introduction",
    "number": "",
    "title": "课程前言",
    "englishTitle": "Preface",
    "description": "从投资问题出发，逐步建立可验证、可复现的量化研究流程。",
    "content": [
        {
            "type": "paragraph",
            "text": "股票量化不是寻找一个神奇指标，也不是把历史收益曲线调到最好看。本课程从研究问题出发，系统学习如何定义股票池、获取和清洗数据、构造因子、检验因子、形成策略、构建组合、进行回测，并逐步走向模拟盘与实盘工程。"
        },
        {
            "type": "heading",
            "text": "课程的学习方式"
        },
        {
            "type": "list",
            "items": [
                "先理解投资研究中的问题，再学习对应的数学与代码工具",
                "每个知识点结合 A 股数据口径、时间边界和交易约束",
                "通过 Python 示例理解计算过程，而不是只记忆指标名称",
                "始终把收益、风险、交易成本和数据偏差放在一起评价"
            ]
        },
        {
            "type": "heading",
            "text": "学习前需要准备什么"
        },
        {
            "type": "paragraph",
            "text": "建议具备基本 Python 语法和 pandas 数据处理能力。若暂时不熟悉 Python，可以先学习教程中心的《Python 快速入门》。课程中的代码以研究逻辑示例为主，真实运行需要准备可信的行情和财务数据。"
        },
        {
            "type": "callout",
            "title": "重要风险提示",
            "content": "本课程用于编程、数据分析和投资研究教育，不提供个股买卖建议，也不保证任何策略收益。历史回测结果不代表未来表现。真实交易前必须独立验证数据、交易规则、费用和风险控制。"
        }
    ]
};
export default introduction;
