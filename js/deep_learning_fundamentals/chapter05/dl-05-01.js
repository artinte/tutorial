/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-05-01
   注意力机制
   Source: docs/attention_mechanism.html
   ========================================================= */

export const dl_05_01 = {
    id: "dl-05-01",
    page: "attention_mechanism",
    title: "注意力机制",
    englishTitle: "Attention Mechanism",
    description: "An attention mechanism is a machine learning technique that directs deep learning models to prioritize (or attend to) the most relevant parts of input data.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/attention_mechanism.html",
    sourcePath: "docs/attention_mechanism.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "An attention mechanism is a machine learning technique that directs deep learning models to prioritize (or attend to) the most relevant parts of input data."
    },
    {
        "type": "paragraph",
        "text": "demo_query_key_value.py"
    },
    {
        "type": "paragraph",
        "text": "demo_nadaraya_regression.py"
    },
    {
        "type": "paragraph",
        "text": "demo_scale_dot_product_attention.py computes scaled dot product attention on query, key and value tensors, using an optional attention mask if passed, and applying dropout if a probability greater than 0.0 is specified."
    },
    {
        "type": "code",
        "language": "python",
        "content": "# Efficient implementation equivalent to the following:\ndef scaled_dot_product_attention(query, key, value, attn_mask=None, dropout_p=0.0,\n        is_causal=False, scale=None, enable_gqa=False) -> torch.Tensor:\n    L, S = query.size(-2), key.size(-2)\n    scale_factor = 1 / math.sqrt(query.size(-1)) if scale is None else scale\n    attn_bias = torch.zeros(L, S, dtype=query.dtype, device=query.device)\n    if is_causal:\n        assert attn_mask is None\n        temp_mask = torch.ones(L, S, dtype=torch.bool).tril(diagonal=0)\n        attn_bias.masked_fill_(temp_mask.logical_not(), float(\"-inf\"))\n        attn_bias.to(query.dtype)\n\n    if attn_mask is not None:\n        if attn_mask.dtype == torch.bool:\n            attn_bias.masked_fill_(attn_mask.logical_not(), float(\"-inf\"))\n        else:\n            attn_bias = attn_mask + attn_bias\n\n    if enable_gqa:\n        key = key.repeat_interleave(query.size(-3)//key.size(-3), -3)\n        value = value.repeat_interleave(query.size(-3)//value.size(-3), -3)\n\n    attn_weight = query @ key.transpose(-2, -1) * scale_factor\n    attn_weight += attn_bias\n    attn_weight = torch.softmax(attn_weight, dim=-1)\n    attn_weight = torch.dropout(attn_weight, dropout_p, train=True)\n    return attn_weight @ value",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_05_01;
