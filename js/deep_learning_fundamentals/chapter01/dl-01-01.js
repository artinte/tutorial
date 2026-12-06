/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-01
   安装 PyTorch
   Source: docs/pytorch_install.html
   ========================================================= */

export const dl_01_01 = {
    id: "dl-01-01",
    page: "pytorch_install",
    title: "安装 PyTorch",
    englishTitle: "Install PyTorch",
    description: "demo_verify.py checks if PyTorch is installed and working correctly by verifying its version, it also determines which hardware device (GPU or CPU) is being used for computations.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/pytorch_install.html",
    sourcePath: "docs/pytorch_install.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "demo_verify.py checks if PyTorch is installed and working correctly by verifying its version, it also determines which hardware device (GPU or CPU) is being used for computations."
    },
    {
        "type": "code",
        "language": "python",
        "content": "pip3 install torch torchvision torchaudio",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "In this section, we will set up all the development environments, such as the Visual Studio Code , CUDA installation, Python installation, and Windows Terminal."
    }
]
};

export default dl_01_01;
