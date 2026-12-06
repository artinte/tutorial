/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-06-04
   从零实现扩散模型
   Source: docs/diffusion_scratch.html
   ========================================================= */

export const dl_06_04 = {
    id: "dl-06-04",
    page: "diffusion_scratch",
    title: "从零实现扩散模型",
    englishTitle: "Diffusion from Scratch",
    description: "Learning this section requires basic knowledge of probability theory, as well as an understanding of U-Net networks, attention mechanisms, latent spaces, and text preprocessing. We will use five examples to illustrate diffusion models incrementally, where each",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/diffusion_scratch.html",
    sourcePath: "docs/diffusion_scratch.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "Learning this section requires basic knowledge of probability theory, as well as an understanding of U-Net networks, attention mechanisms, latent spaces, and text preprocessing. We will use five examples to illustrate diffusion models incrementally, where each example builds on the previous one."
    },
    {
        "type": "paragraph",
        "text": "demo_diffusion_mnist_one_step.py - Start with the most basic single-step diffusion process, using a simple dataset like MNIST to get started and understand the core principles of diffusion models."
    },
    {
        "type": "paragraph",
        "text": "demo_diffusion_multi_steps.py - Expand from single-step to multi-step diffusion, understanding the complete forward diffusion and reverse sampling processes."
    },
    {
        "type": "paragraph",
        "text": "demo_diffusion_with_attention.py - Introduce the attention mechanism, a key component of modern diffusion models (such as Stable Diffusion), and learn how to improve model performance."
    },
    {
        "type": "paragraph",
        "text": "demo_diffusion_latent.py - Learn about latent space diffusion, an important technique for improving the efficiency of diffusion models, and understand why diffusion is performed in latent space rather than pixel space."
    },
    {
        "type": "paragraph",
        "text": "demo_diffusion_text_prompt.py - Finally, learn about text-guided diffusion models to generate images based on text prompts, which is one of the most impressive applications of diffusion models."
    }
]
};

export default dl_06_04;
