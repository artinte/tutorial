/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-02-06
   优化器
   Source: docs/optimizer.html
   ========================================================= */

export const dl_02_06 = {
    id: "dl-02-06",
    page: "optimizer",
    title: "优化器",
    englishTitle: "Optimizer",
    description: "An optimizer in machine learning, particularly in deep learning, is a function or algorithm that adjusts the model's parameters (like weights and biases) to minimize the loss function, thereby improving the model's performance.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/optimizer.html",
    sourcePath: "docs/optimizer.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "An optimizer in machine learning, particularly in deep learning, is a function or algorithm that adjusts the model's parameters (like weights and biases) to minimize the loss function, thereby improving the model's performance."
    },
    {
        "type": "paragraph",
        "text": "torch.optim is a package implementing various optimization algorithms. To use torch.optim you have to construct an optimizer object that will hold the current state and will update the parameters based on the computed gradients."
    },
    {
        "type": "code",
        "language": "python",
        "content": "optimizer = torch.optim.SGD(model.parameters(), lr=0.01, momentum=0.9)\n\nfor input, target in dataset:\n    optimizer.zero_grad()\n    output = model(input)\n    loss = loss_fn(output, target)\n    loss.backward()\n    optimizer.step()",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "demo_simple_sgd.py contains a simple implementation of the Stochastic Gradient Descent (SGD) optimization algorithm."
    },
    {
        "type": "paragraph",
        "text": "demo_sgd_momentum.py demonstrate how SGD (Stochastic Gradient Descent) with momentum can \"jump over\" a local minimum, where SGD without momentum might get stuck."
    },
    {
        "type": "paragraph",
        "text": "demo_simple_adam.py demonstrates an algorithm for first-order gradient-based optimization of stochastic objective functions, based on adaptive estimates of lower-order moments. The specific calculation process can refer to the paper Adam: A Method for Stochastic Optimization ."
    },
    {
        "type": "paragraph",
        "text": "A learning rate scheduler (lr scheduler) is a component in machine learning, particularly in training neural networks, that dynamically adjusts the learning rate during the training process."
    },
    {
        "type": "paragraph",
        "text": "demo_lr_scheduler.py"
    },
    {
        "type": "paragraph",
        "text": "The different between an optimizer's adjustments (e.g., Adam) and a scheduler's adjustments:"
    },
    {
        "type": "list",
        "items": [
            "Optimizer (e.g., Adam): Primarily responsible for updating model parameters using gradient information to minimize loss. Its adjustments focus on how much each individual parameter should change in each training step."
        ]
    },
    {
        "type": "list",
        "items": [
            "LR Scheduler: Focuses on modifying the global learning rate over time. Its adjustments control the overall \"intensity\" of updates across all parameters, independent of the optimizer's per-parameter logic."
        ]
    }
]
};

export default dl_02_06;
