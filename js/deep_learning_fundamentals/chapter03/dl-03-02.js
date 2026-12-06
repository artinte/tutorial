/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-03-02
   AlexNet 网络
   Source: docs/alex_net.html
   ========================================================= */

export const dl_03_02 = {
    id: "dl-03-02",
    page: "alex_net",
    title: "AlexNet 网络",
    englishTitle: "AlexNet",
    description: "We trained a large, deep convolutional neural network to classify the 1.3 million high-resolution images in the LSVRC-2010 ImageNet training set into the 1000 different classes. On the test data, we achieved top-1 and top-5 error rates of 37.5% and 17.0% which",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/alex_net.html",
    sourcePath: "docs/alex_net.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "We trained a large, deep convolutional neural network to classify the 1.3 million high-resolution images in the LSVRC-2010 ImageNet training set into the 1000 different classes. On the test data, we achieved top-1 and top-5 error rates of 37.5% and 17.0% which is considerably better than the previous state-of-the-art."
    },
    {
        "type": "paragraph",
        "text": "The neural network, which has 60 million parameters and 650,000 neurons, consists of five convolutional layers, some of which are followed by max-pooling layers, and three fully-connected layers with a final 1000-way softmax."
    }
]
};

export default dl_03_02;
