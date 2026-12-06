/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-02
   张量简介
   Source: docs/tensor_intro.html
   ========================================================= */

export const dl_01_02 = {
    id: "dl-01-02",
    page: "tensor_intro",
    title: "张量简介",
    englishTitle: "Introduction to Tensors",
    description: "demo_create.py demonstrates the fundamental ways to create and manipulate PyTorch tensors, which are the core data structures in the PyTorch framework.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/tensor_intro.html",
    sourcePath: "docs/tensor_intro.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "demo_create.py demonstrates the fundamental ways to create and manipulate PyTorch tensors, which are the core data structures in the PyTorch framework."
    },
    {
        "type": "paragraph",
        "text": "demo_indexing.py demonstrates Tensor indexing and slicing in PyTorch, it's very similar to how you would use NumPy. Indexing is very important because it's seen everywhere in code."
    },
    {
        "type": "list",
        "items": [
            "Basic slicing occurs when obj is a `slice` object (constructed by `start:stop:step` notation inside of brackets), an integer, or a tuple of `slice` objects and integers."
        ]
    },
    {
        "type": "list",
        "items": [
            "`Ellipsis` expands to the number of `:` objects needed for the selection tuple to index all dimensions."
        ]
    },
    {
        "type": "list",
        "items": [
            "Each `newaxis` object in the selection tuple serves to expand the dimensions of the resulting selection by one unit-length dimension."
        ]
    },
    {
        "type": "code",
        "language": "python",
        "content": "tensor2d = torch.tensor([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nassert (tensor2d[0] == torch.tensor([1, 2, 3])).all()\nassert (tensor2d[:, 1] == torch.tensor([2, 5, 8])).all()\nassert (tensor2d[1:, 1:] == torch.tensor([[5, 6], [8, 9]])).all()",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "The torch package contains data structures for multi-dimensional tensors and defines mathematical operations over these tensors. Additionally, it provides many utilities for efficient serialization of Tensors and arbitrary types, and other useful utilities. The demo_operate.py file contains just a few key examples; you can refer to the PyTorch API for more."
    },
    {
        "type": "paragraph",
        "text": "demo_dot_product.py demonstrates dot product operations on tensors by implementing them using basic Python loops, then confirming the results with PyTorch's optimized torch.matmul() function. It's a clear illustration of what matrix multiplication and related operations do under the hood."
    },
    {
        "type": "code",
        "language": "python",
        "content": "def naive_matrix_dot(matrix_a, matrix_b):\n    assert len(matrix_a.shape) == 2\n    assert len(matrix_b.shape) == 2\n    assert matrix_a.shape[1] == matrix_b.shape[0]\n    result = torch.zeros((matrix_a.shape[0], matrix_b.shape[1]))\n    for i in range(matrix_a.shape[0]):\n        for j in range(matrix_b.shape[1]):\n            row_x = matrix_a[i, :]\n            column_y = matrix_b[:, j]\n            result[i, j] = naive_vector_dot(row_x, column_y)\n    return result",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_01_02;
