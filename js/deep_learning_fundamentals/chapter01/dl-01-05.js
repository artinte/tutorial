/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-05
   微积分基础
   Source: docs/calculus.html
   ========================================================= */

export const dl_01_05 = {
    id: "dl-01-05",
    page: "calculus",
    title: "微积分基础",
    englishTitle: "Calculus",
    description: "Calculus is an essential math prerequisite for deep learning; it's the core of how deep learning models are able to learn. Calculus is also a relatively vast and complex subject. In deep learning, we won't be covering calculus in a dedicated way, but I do have",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/calculus.html",
    sourcePath: "docs/calculus.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "Calculus is an essential math prerequisite for deep learning; it's the core of how deep learning models are able to learn. Calculus is also a relatively vast and complex subject. In deep learning, we won't be covering calculus in a dedicated way, but I do have a recommended textbook that is both open-source and free."
    },
    {
        "type": "paragraph",
        "text": "Calculus is designed for the typical two- or three-semester general calculus course, incorporating innovative features to enhance student learning. The book guides students through the core concepts of calculus and helps them understand how those concepts apply to their lives and the world around them. Due to the comprehensive nature of the material, we are offering the book in three volumes for flexibility and efficiency."
    },
    {
        "type": "paragraph",
        "text": "Our goal is to master the concepts of calculus, as all subsequent calculations are performed using the torch.Tensor.backward function. If you'd like to see how backward is implemented, you can check out the small example micrograd . For teaching purposes, we will be hand-writing the gradient calculations later on, but this is not recommended for production tasks."
    }
]
};

export default dl_01_05;
