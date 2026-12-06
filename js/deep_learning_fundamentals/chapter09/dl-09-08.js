/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-09-08
   自编码器入门
   Source: docs/intro_auto_encoder.html
   ========================================================= */

export const dl_09_08 = {
    id: "dl-09-08",
    page: "intro_auto_encoder",
    title: "自编码器入门",
    englishTitle: "Intro to Autoencoders",
    description: "An autoencoder is a special type of neural network that is trained to copy its input to its output. For example, given an image of a handwritten digit, an autoencoder first encodes the image into a lower dimensional latent representation, then decodes the late",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/intro_auto_encoder.html",
    sourcePath: "docs/intro_auto_encoder.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "An autoencoder is a special type of neural network that is trained to copy its input to its output. For example, given an image of a handwritten digit, an autoencoder first encodes the image into a lower dimensional latent representation, then decodes the latent representation back to an image. An autoencoder learns to compress the data while minimizing the reconstruction error."
    },
    {
        "type": "paragraph",
        "text": "The following three examples are from TensorFlow's autoencoder tutorial, which will be implemented using PyTorch."
    },
    {
        "type": "paragraph",
        "text": "demo_mnist_basic.py"
    },
    {
        "type": "paragraph",
        "text": "demo_image_denoising.py"
    },
    {
        "type": "paragraph",
        "text": "demo_anomaly_detection.py"
    }
]
};

export default dl_09_08;
