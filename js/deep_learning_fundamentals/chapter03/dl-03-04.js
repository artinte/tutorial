/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-03-04
   U-Net 图像分割网络
   Source: docs/u_net.html
   ========================================================= */

export const dl_03_04 = {
    id: "dl-03-04",
    page: "u_net",
    title: "U-Net 图像分割网络",
    englishTitle: "U-Net",
    description: "In this paper, we present a network and training strategy that relies on the strong use of data augmentation to use the available annotated samples more efficiently. The architecture consists of a contracting path to capture context and a symmetric expanding p",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/u_net.html",
    sourcePath: "docs/u_net.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "In this paper, we present a network and training strategy that relies on the strong use of data augmentation to use the available annotated samples more efficiently. The architecture consists of a contracting path to capture context and a symmetric expanding path that enables precise localization."
    },
    {
        "type": "paragraph",
        "text": "project_unet_segmentation.py"
    },
    {
        "type": "code",
        "language": "python",
        "content": "class torch.nn.ConvTranspose2d(in_channels, out_channels, kernel_size, stride=1,\n    padding=0, output_padding=0, groups=1, bias=True,\n    dilation=1, padding_mode='zeros', device=None, dtype=None)",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "paragraph",
        "text": "Applies a 2D transposed convolution operator over an input image composed of several input planes."
    }
]
};

export default dl_03_04;
