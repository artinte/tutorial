/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-04-01
   从零实现循环神经网络
   Source: docs/rnn_classify_scratch.html
   ========================================================= */

export const dl_04_01 = {
    id: "dl-04-01",
    page: "rnn_classify_scratch",
    title: "从零实现循环神经网络",
    englishTitle: "RNN from Scratch",
    description: "A simple walkthrough of what RNNs are, how they work, and how to build one from scratch in Python.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/rnn_classify_scratch.html",
    sourcePath: "docs/rnn_classify_scratch.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "A simple walkthrough of what RNNs are, how they work, and how to build one from scratch in Python."
    },
    {
        "type": "paragraph",
        "text": "The core idea of an RNN is to apply the same operation to each element of a sequence, with the output of the current step feeding back as an additional input for the next step. An RNN cell at a single time step t takes two inputs:"
    },
    {
        "type": "list",
        "items": [
            "The current element of the sequence `x_t` ;"
        ]
    },
    {
        "type": "list",
        "items": [
            "The hidden state from the previous time step `h_(t-1)` ."
        ]
    },
    {
        "type": "paragraph",
        "text": "It then produces a new hidden state h_t and an output y_t . This can be expressed mathematically as:"
    },
    {
        "type": "code",
        "language": "python",
        "content": "h_t = f(W_hh * h_(t-1) + W_xh * x_t + b_h)\ny_t = W_hy * h_t + b_y",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Where W_hh , W_xh and W_hy are weight matrices that the network learns during training."
    },
    {
        "type": "paragraph",
        "text": "demo_rnn_classify_scratch.py builds and trains a vanilla Recurrent Neural Network (RNN) from scratch using NumPy to perform a simple text classification task."
    },
    {
        "type": "paragraph",
        "text": "demo_rnn_classify_torch.py achieves the same functionality as demo_rnn_classify_scratch.py , but it uses the torch.nn.RNN module."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class RNNClassifier(torch.nn.Module):\n    def __init__(self, vocab_size, embedding_dim, hidden_dim, output_dim):\n        super(RNNClassifier, self).__init__()\n        self.embedding = torch.nn.Embedding(vocab_size, embedding_dim)\n        self.rnn = torch.nn.RNN(embedding_dim, hidden_dim, batch_first=True)\n        self.dense = torch.nn.Linear(hidden_dim, output_dim)\n    \n    def forward(self, x):\n        embedded = self.embedding(x)\n        _, hidden = self.rnn(embedded)\n        hidden = hidden[-1]\n        out = self.dense(hidden)\n        return out",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_04_01;
