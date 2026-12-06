/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-02-03
   PyTorch 基础
   Source: docs/pytorch_basics.html
   ========================================================= */

export const dl_02_03 = {
    id: "dl-02-03",
    page: "pytorch_basics",
    title: "PyTorch 基础",
    englishTitle: "PyTorch Basics",
    description: "Most machine learning workflows involve working with data, creating models, optimizing model parameters, and saving the trained models. This tutorial introduces you to a complete ML workflow implemented in PyTorch, with links to learn more about each of these ",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/pytorch_basics.html",
    sourcePath: "docs/pytorch_basics.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "Most machine learning workflows involve working with data, creating models, optimizing model parameters, and saving the trained models. This tutorial introduces you to a complete ML workflow implemented in PyTorch, with links to learn more about each of these concepts."
    },
    {
        "type": "paragraph",
        "text": "demo_quick_start.py is a complete demonstration of training a simple neural network on the MNIST dataset using PyTorch. The entire process, from data preparation to model training and evaluation, is covered."
    },
    {
        "type": "code",
        "language": "python",
        "content": "model = NeuralNetwork().to(device)\ncriterion = torch.nn.CrossEntropyLoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=1e-3)\n\ndef train(dataloader, model, loss_fn, optimizer):\n    model.train()\n    for batch, (X, y) in enumerate(dataloader):\n        X, y = X.to(device), y.to(device)\n        optimizer.zero_grad()\n\n        # compute prediction error\n        pred = model(X)\n        loss = loss_fn(pred, y)\n\n        # backpropagation\n        loss.backward()\n        optimizer.step()",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Practice makes perfect, so here is the official PyTorch Basic tutorial. Being proficient with PyTorch is important, as all subsequent tutorials will be written based on it, and these fundamental concepts will not be revisited."
    },
    {
        "type": "list",
        "items": [
            "Tensors"
        ]
    },
    {
        "type": "list",
        "items": [
            "Datasets and DataLoaders"
        ]
    },
    {
        "type": "list",
        "items": [
            "Transforms"
        ]
    },
    {
        "type": "list",
        "items": [
            "Build Model"
        ]
    },
    {
        "type": "list",
        "items": [
            "Automatic Differentiation"
        ]
    },
    {
        "type": "list",
        "items": [
            "Optimization Loop"
        ]
    },
    {
        "type": "list",
        "items": [
            "Save, Load and Use Model"
        ]
    },
    {
        "type": "paragraph",
        "text": "demo_auto_differentation.py demonstrates automatic computation of gradient for any computational graph."
    },
    {
        "type": "code",
        "language": "python",
        "content": "# input tensor\nx = torch.ones(5)\n# expected output\ny = torch.zeros(3)\nw = torch.randn(5, 3, requires_grad=True)\nb = torch.randn(3, requires_grad=True)\nz = torch.matmul(x, w) + b\nloss = torch.nn.functional.binary_cross_entropy_with_logits(z, y)",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_02_03;
