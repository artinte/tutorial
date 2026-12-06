/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-01-03
   数据表示
   Source: docs/data_represent.html
   ========================================================= */

export const dl_01_03 = {
    id: "dl-01-03",
    page: "data_represent",
    title: "数据表示",
    englishTitle: "Data Representation",
    description: "In machine learning and pattern recognition, a feature is an individual measurable property or characteristic of a data set. demo_features.py generates and visualizes a simple linear regression dataset. It creates a set of noisy data points that follow a linea",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/data_represent.html",
    sourcePath: "docs/data_represent.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "In machine learning and pattern recognition, a feature is an individual measurable property or characteristic of a data set. demo_features.py generates and visualizes a simple linear regression dataset. It creates a set of noisy data points that follow a linear trend and then plots both the data and the underlying true linear function."
    },
    {
        "type": "paragraph",
        "text": "demo_text_data.py downloads, extracts, and explores a dataset of movie reviews for sentiment analysis. In machine learning, text must be converted into numerical data for computation. We'll learn how to use tokenization for this process later."
    },
    {
        "type": "paragraph",
        "text": "demo_audio_data.py analyzes and visualizes audio data, specifically focusing on spoken digits."
    },
    {
        "type": "paragraph",
        "text": "In deep learning, audio is typically converted into a spectrogram. For more detailed information, please refer to Section 8.1 ."
    },
    {
        "type": "paragraph",
        "text": "demo_image_data.py uses matplotlib to visualize images from the MNIST dataset, a common dataset of handwritten digits. This is a dataset of 60,000 28x28 grayscale images of the 10 digits, along with a test set of 10,000 images."
    },
    {
        "type": "code",
        "language": "python",
        "content": "def mnist_read(images_path, labels_path):\n    labels = []\n    with open(labels_path, 'rb') as file:\n        magic, size = struct.unpack('>II', file.read(8))\n        if magic != 2049:\n            raise ValueError('Magic number mismatch, got {}'.format(magic))\n        labels = array.array('B', file.read())\n\n    with open(images_path, 'rb') as file:\n        magic, size, rows, cols = struct.unpack('>IIII', file.read(16))\n        if magic != 2051:\n            raise ValueError('Magic number mismatch, got {}'.format(magic))\n        image_data = array.array('B', file.read())\n\n    images = []\n    for k in range(size):\n        images.append([0] * rows * cols)\n    for j in range(size):\n        img = numpy.array(image_data[j * rows * cols:(j + 1) * rows * cols])\n        img = img.reshape(28, 28)\n        images[j][:] = img\n\n    return numpy.array(images), numpy.array(labels)",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_01_03;
