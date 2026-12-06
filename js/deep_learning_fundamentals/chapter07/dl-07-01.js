/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-07-01
   使用 Transformer 预测 MIDI
   Source: docs/trans_transformer.html
   ========================================================= */

export const dl_07_01 = {
    id: "dl-07-01",
    page: "trans_transformer",
    title: "使用 Transformer 预测 MIDI",
    englishTitle: "MIDI Prediction",
    description: "project_midi_prediction.py uses a Transformer Decoder to predict MIDI music. It preprocesses MIDI into event sequences, trains the model on these sequences, and generates complete MIDI files autoregressively via greedy search.",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/trans_transformer.html",
    sourcePath: "docs/trans_transformer.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "project_midi_prediction.py uses a Transformer Decoder to predict MIDI music. It preprocesses MIDI into event sequences, trains the model on these sequences, and generates complete MIDI files autoregressively via greedy search."
    }
]
};

export default dl_07_01;
