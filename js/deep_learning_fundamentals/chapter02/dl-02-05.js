/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-02-05
   损失函数
   Source: docs/loss_function.html
   ========================================================= */

export const dl_02_05 = {
    id: "dl-02-05",
    page: "loss_function",
    title: "损失函数",
    englishTitle: "Loss Function",
    description: "A loss function is a crucial component in machine learning that quantifies the difference between a model's predicted output and the actual target values.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/loss_function.html",
    sourcePath: "docs/loss_function.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "A loss function is a crucial component in machine learning that quantifies the difference between a model's predicted output and the actual target values."
    },
    {
        "type": "list",
        "items": [
            "`nn.L1Loss` - Creates a criterion that measures the mean absolute error (MAE) between each element in the input `x` and target `y` ."
        ]
    },
    {
        "type": "list",
        "items": [
            "`nn.MSELoss` - Creates a criterion that measures the mean squared error (squared L2 norm) between each element in the input and target `y` ."
        ]
    },
    {
        "type": "list",
        "items": [
            "`nn.CrossEntropyLoss` - This criterion computes the cross entropy loss between input logits and target."
        ]
    },
    {
        "type": "list",
        "items": [
            "`nn.BCELoss` - Creates a criterion that measures the Binary Cross Entropy between the target and the input probabilities."
        ]
    },
    {
        "type": "list",
        "items": [
            "`nn.KLDivLoss` - The Kullback-Leibler divergence loss."
        ]
    },
    {
        "type": "paragraph",
        "text": "demo_mse_loss.py demonstrates the calculation of Mean Squared Error (MSE) and its gradient, first manually using NumPy and then automatically using PyTorch's torch.nn.MSELoss ."
    },
    {
        "type": "paragraph",
        "text": "demo_cross_entropy_loss.py calculates the Cross-Entropy Loss for a small batch of predictions. This loss function is a standard way to measure the performance of a classification model whose output consists of logits."
    },
    {
        "type": "paragraph",
        "text": "Logits are the raw, unnormalized scores that a neural network or machine learning model produces as its final output, just before an activation function like softmax or sigmoid is applied."
    },
    {
        "type": "code",
        "language": "python",
        "content": "# Suppose we have 3 classes\nnum_classes = 3\n\n# Predicted scores (logits), not probabilities\n# Shape: (batch_size, num_classes)\ny_pred = torch.tensor([[2.0, 1.0, 0.1], [0.5, 2.5, 0.3]])\n\n# Ground truth labels (as class indices)\n# Shape: (batch_size,)\ny_true = torch.tensor([0, 1])\n\ncriterion = torch.nn.CrossEntropyLoss()\n\nloss = criterion(y_pred, y_true)\nprint(f\"CrossEntropyLoss: {loss.item():.4f}\")",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "demo_bce_loss.py demonstrates the usage of Binary Cross-Entropy (BCE) Loss in PyTorch. It calculates the loss for a binary classification task, where each sample belongs to one of two classes (e.g., 0 or 1)."
    }
]
};

export default dl_02_05;
