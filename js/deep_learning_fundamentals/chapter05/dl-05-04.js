/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-05-04
   多头注意力
   Source: docs/multihead_attention.html
   ========================================================= */

export const dl_05_04 = {
    id: "dl-05-04",
    page: "multihead_attention",
    title: "多头注意力",
    englishTitle: "Multi-Head Attention",
    description: "This MultiheadAttention layer implements the original architecture described in the Attention Is All You Need paper.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/multihead_attention.html",
    sourcePath: "docs/multihead_attention.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "This MultiheadAttention layer implements the original architecture described in the Attention Is All You Need paper."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class torch.nn.MultiheadAttention(embed_dim, num_heads, dropout=0.0, bias=True,\n    add_bias_kv=False, add_zero_attn=False, kdim=None, vdim=None,\n    batch_first=False, device=None, dtype=None)[source]",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Allows the model to jointly attend to information from different representation subspaces."
    },
    {
        "type": "paragraph",
        "text": "demo_multi_head_attention.py"
    },
    {
        "type": "list",
        "items": [
            "embed_dim – Total dimension of the model."
        ]
    },
    {
        "type": "list",
        "items": [
            "num_heads – Number of parallel attention heads. Note that `embed_dim` will be split across `num_heads` (i.e. each head will have dimension `embed_dim // num_heads`)."
        ]
    },
    {
        "type": "list",
        "items": [
            "dropout – Dropout probability on `attn_output_weights`. Default: `0.0` (no dropout)."
        ]
    },
    {
        "type": "list",
        "items": [
            "bias – If specified, adds bias to input / output projection layers. Default: `True`."
        ]
    },
    {
        "type": "list",
        "items": [
            "add_bias_kv – If specified, adds bias to the key and value sequences at dim=0. Default: False."
        ]
    },
    {
        "type": "list",
        "items": [
            "add_zero_attn – If specified, adds a new batch of zeros to the key and value sequences at dim=1. Default: `False`."
        ]
    },
    {
        "type": "list",
        "items": [
            "kdim – Total number of features for keys. Default: `None` (uses `kdim=embed_dim`)."
        ]
    },
    {
        "type": "list",
        "items": [
            "vdim – Total number of features for values. Default: `None` (uses vdim=`embed_dim`)."
        ]
    },
    {
        "type": "list",
        "items": [
            "batch_first – If `True`, then the input and output tensors are provided as (batch, seq, feature). Default: `False` (seq, batch, feature)."
        ]
    },
    {
        "type": "paragraph",
        "text": "FlashAttention is an algorithm that reorders the attention computation and leverages tiling and recomputation to significantly speed it up and reduce memory usage from quadratic to linear in sequence length."
    },
    {
        "type": "paragraph",
        "text": "A KV Cache implementation for a transformer-based Large Language Model stores the key (K) and value (V) tensors from the attention layers for previous tokens during autoregressive text generation."
    }
]
};

export default dl_05_04;
