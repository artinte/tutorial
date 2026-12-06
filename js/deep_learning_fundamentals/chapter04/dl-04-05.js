/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-04-05
   神经机器翻译
   Source: docs/nmt_align.html
   ========================================================= */

export const dl_04_05 = {
    id: "dl-04-05",
    page: "nmt_align",
    title: "神经机器翻译",
    englishTitle: "Neural Machine Translation",
    description: "In this paper, we conjecture that the use of a fixed-length vector is a bottleneck in improving the performance of this basic encoder-decoder architecture, and propose to extend this by allowing a model to automatically (soft-)search for parts of a source sent",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/nmt_align.html",
    sourcePath: "docs/nmt_align.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "In this paper, we conjecture that the use of a fixed-length vector is a bottleneck in improving the performance of this basic encoder-decoder architecture, and propose to extend this by allowing a model to automatically (soft-)search for parts of a source sentence that are relevant to predicting a target word, without having to form these parts as a hard segment explicitly."
    }
]
};

export default dl_04_05;
