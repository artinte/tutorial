/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-03-03
   ResNet 残差网络
   Source: docs/res_net.html
   ========================================================= */

export const dl_03_03 = {
    id: "dl-03-03",
    page: "res_net",
    title: "ResNet 残差网络",
    englishTitle: "ResNet",
    description: "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/res_net.html",
    sourcePath: "docs/res_net.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously."
    },
    {
        "type": "paragraph",
        "text": "demo_pretrained_resnet.py"
    },
    {
        "type": "paragraph",
        "text": "In this paper, we present a network and training strategy that relies on the strong use of data augmentation to use the available annotated samples more efficiently. The architecture consists of a contracting path to capture context and a symmetric expanding path that enables precise localization."
    },
    {
        "type": "paragraph",
        "text": "demo_resnet_torch.py"
    }
]
};

export default dl_03_03;
