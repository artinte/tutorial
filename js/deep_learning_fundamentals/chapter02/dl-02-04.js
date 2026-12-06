/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-02-04
   激活函数
   Source: docs/activation_function.html
   ========================================================= */

export const dl_02_04 = {
    id: "dl-02-04",
    page: "activation_function",
    title: "激活函数",
    englishTitle: "Activation Function",
    description: "The activation function of a node in an artificial neural network is a function that calculates the output of the node based on its individual inputs and their weights. Without activation functions, a neural network would only be able to model linear relations",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/activation_function.html",
    sourcePath: "docs/activation_function.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "The activation function of a node in an artificial neural network is a function that calculates the output of the node based on its individual inputs and their weights. Without activation functions, a neural network would only be able to model linear relationships, which are often too simple for real-world data."
    },
    {
        "type": "paragraph",
        "text": "PyTorch provides a wide variety of non-linear activation functions , such as ReLU (Rectified Linear Unit), Sigmoid, Tanh (Hyperbolic Tangent), and Leaky ReLU."
    },
    {
        "type": "paragraph",
        "text": "demo_sigmoid.py compares the derivative of the sigmoid function at a specific point (x=2) calculated manually and using PyTorch's automatic differentiation feature."
    }
]
};

export default dl_02_04;
