/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-07
   从零实现神经网络
   Source: docs/network_scratch.html
   ========================================================= */

export const dl_01_07 = {
    id: "dl-01-07",
    page: "network_scratch",
    title: "从零实现神经网络",
    englishTitle: "Neural Network from Scratch",
    description: "demo_simple_network_numpy.py trains a small neural network from scratch using NumPy to classify a simple dataset of people's heights and weights as either male or female.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/network_scratch.html",
    sourcePath: "docs/network_scratch.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "demo_simple_network_numpy.py trains a small neural network from scratch using NumPy to classify a simple dataset of people's heights and weights as either male or female."
    },
    {
        "type": "paragraph",
        "text": "The code below implements the neural network shown in the image above, which has one input layer, one hidden layer, and one output layer, for a total of nine parameters. Input data is passed through a forward propagation to get a result, then a loss function is used to calculate the loss, and finally, backpropagation updates the parameters. This process is repeated until the system stabilizes and the desired results are obtained."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class OurNeuralNetwork:\n    \"\"\"\n    A neural network with:\n        - 2 inputs\n        - a hidden layer with 2 neurons (h1, h2)\n        - an output layer with 1 neuron (o1)\n    \"\"\"\n\n    def __init__(self):\n        rng = numpy.random.default_rng(0)\n        # weights\n        self.w1 = rng.random()\n        self.w2 = rng.random()\n        self.w3 = rng.random()\n        self.w4 = rng.random()\n        self.w5 = rng.random()\n        self.w6 = rng.random()\n        # biases\n        self.b1 = rng.random()\n        self.b2 = rng.random()\n        self.b3 = rng.random()\n\n    def feedforward(self, x):\n        # x is a numpy array with 2 elements.\n        h1 = sigmoid(self.w1 * x[0] + self.w2 * x[1] + self.b1)\n        h2 = sigmoid(self.w3 * x[0] + self.w4 * x[1] + self.b2)\n        o1 = sigmoid(self.w5 * h1 + self.w6 * h2 + self.b3)\n        return o1",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "demo_simple_network_torch.py is the same as demo_simple_network_numpy.py , trains a simple neural network using PyTorch to classify a person's gender (1 for male, 0 for female) based on their weight and height."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class OurNeuralNetwork(torch.nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.hidden = torch.nn.Sequential(torch.nn.Linear(2, 2), torch.nn.Sigmoid())\n        self.output = torch.nn.Sequential(torch.nn.Linear(2, 1), torch.nn.Sigmoid())\n\n    def forward(self, x):\n        x = self.hidden(x)\n        x = self.output(x)\n        return x",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_01_07;
