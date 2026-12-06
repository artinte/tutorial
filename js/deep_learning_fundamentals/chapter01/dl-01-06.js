/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-06
   梯度下降
   Source: docs/gradient_descent.html
   ========================================================= */

export const dl_01_06 = {
    id: "dl-01-06",
    page: "gradient_descent",
    title: "梯度下降",
    englishTitle: "Gradient Descent",
    description: "Before we start this section, we need to clarify two things: what is a gradient, and what is its purpose? From the Principles of Deep Learning section, we already know that the goal of training a neural network is to minimize the loss function. In simple terms",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/gradient_descent.html",
    sourcePath: "docs/gradient_descent.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "Before we start this section, we need to clarify two things: what is a gradient, and what is its purpose? From the Principles of Deep Learning section, we already know that the goal of training a neural network is to minimize the loss function. In simple terms, a gradient is just a derivative, and one of the most important uses of a derivative is to find the minimum value."
    },
    {
        "type": "paragraph",
        "text": "demo_compound.py demonstrates the use of the chain rule to calculate a circuit diagram for just three parameters: x, y, and z."
    },
    {
        "type": "code",
        "language": "python",
        "content": "# set some inputs\nx = -2\ny = 5\nz = -4\n\n# perform the forward pass\nq = x + y  # q becomes 3\nf = q * z  # f becomes -12\n\n# perform the backward pass (backpropagation) in reverse order:\n# first backprop through f = q * z\ndf_dz = q  # df/dz = q, so gradient on z becomes 3\ndf_dq = z  # df/dq = z, so gradient on q becomes -4\ndq_dx = 1.0\ndq_dy = 1.0\n\n# now backprop through q = x + y\ndf_dx = df_dq * dq_dx  # the multiplication here is the chain rule\ndf_dy = df_dq * dq_dy\n\nassert df_dx == -4\nassert df_dy == -4\nassert df_dz == 3",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "The code above manually calculates the gradients, while the code below uses the torch.Tensor.backward function."
    },
    {
        "type": "code",
        "language": "python",
        "content": "x = torch.tensor(-2.0, requires_grad=True)\ny = torch.tensor(5.0, requires_grad=True)\nz = torch.tensor(-4.0, requires_grad=True)\n\nq = x + y\nf = q * z\n\nf.backward()\n\nassert x.grad.item() == -4\nassert y.grad.item() == -4\nassert z.grad.item() == 3",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_01_06;
