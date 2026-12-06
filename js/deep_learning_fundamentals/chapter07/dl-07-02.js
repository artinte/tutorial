/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-07-02
   EasyOCR 文本识别
   Source: docs/easy_ocr.html
   ========================================================= */

export const dl_07_02 = {
    id: "dl-07-02",
    page: "easy_ocr",
    title: "EasyOCR 文本识别",
    englishTitle: "Easy OCR",
    description: "project_auto_deal.py take screenshots of the phone screen using Android ADB, and perform text recognition with the EasyOCR library.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/easy_ocr.html",
    sourcePath: "docs/easy_ocr.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "project_auto_deal.py take screenshots of the phone screen using Android ADB, and perform text recognition with the EasyOCR library."
    },
    {
        "type": "paragraph",
        "text": "Its principle is very simple: it uses adb to captures the screen of the mobile phone, performs recognition with EasyOCR, then a text processing model is built to select the next operation, and finally simulates human behavior of using the mobile phone."
    }
]
};

export default dl_07_02;
