/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-13-01
   LoRA 低秩适配
   Source: docs/lora.html
   ========================================================= */

export const dl_13_01 = {
    id: "dl-13-01",
    page: "lora",
    title: "LoRA 低秩适配",
    englishTitle: "LoRA",
    description: "We propose Low-Rank Adaptation, or LoRA, which freezes the pretrained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture, greatly reducing the number of trainable parameters for downstream tasks.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/lora.html",
    sourcePath: "docs/lora.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "We propose Low-Rank Adaptation, or LoRA, which freezes the pretrained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture, greatly reducing the number of trainable parameters for downstream tasks."
    }
]
};

export default dl_13_01;
