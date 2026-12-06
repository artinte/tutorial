/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-03-01
   从零实现卷积神经网络
   Source: docs/cnn_classify_stratch.html
   ========================================================= */

export const dl_03_01 = {
    id: "dl-03-01",
    page: "cnn_classify_stratch",
    title: "从零实现卷积神经网络",
    englishTitle: "CNN from Scratch",
    description: "demo_cnn_scratch.py build on a basic background knowledge of neural networks and explore what CNNs are, understand how they work, and build a real one from scratch (using only NumPy) in Python.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/cnn_classify_stratch.html",
    sourcePath: "docs/cnn_classify_stratch.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "demo_cnn_scratch.py build on a basic background knowledge of neural networks and explore what CNNs are, understand how they work, and build a real one from scratch (using only NumPy) in Python."
    },
    {
        "type": "paragraph",
        "text": "Its core consists of two operations: convolution and pooling."
    },
    {
        "type": "paragraph",
        "text": "demo_cnn_torch.py is the same as demo_cnn_scratch.py , but using torch.nn.Conv2d and torch.nn.MaxPool2d ."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class torch.nn.Conv2d(in_channels, out_channels, kernel_size, stride=1,\n    padding=0, dilation=1, groups=1, bias=True,\n    padding_mode='zeros', device=None, dtype=None)",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Applies a 2D convolution over an input signal composed of several input planes."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class torch.nn.MaxPool2d(kernel_size, stride=None,\n    padding=0, dilation=1, return_indices=False, ceil_mode=False)",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Applies a 2D max pooling over an input signal composed of several input planes."
    }
]
};

export default dl_03_01;
