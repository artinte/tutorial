/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-05-05
   从零实现 Transformer
   Source: docs/transformer_stratch.html
   ========================================================= */

export const dl_05_05 = {
    id: "dl-05-05",
    page: "transformer_stratch",
    title: "从零实现 Transformer",
    englishTitle: "Transformer from Stratch",
    description: "demo_transformer.py demonstrates building a machine translation system using PyTorch’s torch.nn.Transformer , a flexible implementation of the Transformer architecture. The API provides encoder–decoder layers with multi-head self-attention and feedforward netw",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/transformer_stratch.html",
    sourcePath: "docs/transformer_stratch.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "demo_transformer.py demonstrates building a machine translation system using PyTorch’s torch.nn.Transformer , a flexible implementation of the Transformer architecture. The API provides encoder–decoder layers with multi-head self-attention and feedforward networks, making it well-suited for sequence-to-sequence tasks such as translation."
    },
    {
        "type": "paragraph",
        "text": "demo_sdpa.py implements the same functionality as demo_transformer.py , but it rewrites the torch.nn.Transformer features—including the core modules like the encoder, decoder, and multi-head attention—using PyTorch's native APIs, such as torch.nn.functional.scaled_dot_product_attention ."
    },
    {
        "type": "paragraph",
        "text": "demo_scratch.py further decompose the Transformer structure by implementing key components like residual networks and layer normalization to achieve a thorough mastery of the architecture."
    }
]
};

export default dl_05_05;
