/* =========================================================
   DEEP LEARNING FUNDAMENTALS · dl-05-03
   PyTorch nn.Transformer
   Source: docs/nn_transformer.html
   ========================================================= */

export const dl_05_03 = {
    id: "dl-05-03",
    page: "nn_transformer",
    title: "PyTorch nn.Transformer",
    englishTitle: "nn.Transformer",
    description: "This Transformer layer implements the original Transformer architecture described in the Attention Is All You Need paper. The intent of this layer is as a reference implementation for foundational understanding and thus it contains only limited features relati",
    sourceLanguage: "en",
    sourceUrl: "https://artinte.github.io/deep-learning/nn_transformer.html",
    sourcePath: "docs/nn_transformer.html",
    contentStatus: readme-summary-migrated,
    objectives: [],
    content: [
    {
        "type": "paragraph",
        "text": "This Transformer layer implements the original Transformer architecture described in the Attention Is All You Need paper. The intent of this layer is as a reference implementation for foundational understanding and thus it contains only limited features relative to newer Transformer architectures."
    },
    {
        "type": "code",
        "language": "python",
        "content": "class torch.nn.Transformer(d_model=512, nhead=8, num_encoder_layers=6,\n    num_decoder_layers=6, dim_feedforward=2048, dropout=0.1,\n    activation=<function relu>, custom_encoder=None, custom_decoder=None,\n    layer_norm_eps=1e-05, batch_first=False, norm_first=False,\n    bias=True, device=None, dtype=None)",
        "runnable": false,
        "title": "原项目代码片段"
    },
    {
        "type": "list",
        "items": [
            "d_model (int) – the number of expected features in the encoder/decoder inputs (default=512)."
        ]
    },
    {
        "type": "list",
        "items": [
            "nhead (int) – the number of heads in the multiheadattention models (default=8)."
        ]
    },
    {
        "type": "list",
        "items": [
            "num_encoder_layers (int) – the number of sub-encoder-layers in the encoder (default=6)."
        ]
    },
    {
        "type": "list",
        "items": [
            "num_decoder_layers (int) – the number of sub-decoder-layers in the decoder (default=6)."
        ]
    },
    {
        "type": "list",
        "items": [
            "dim_feedforward (int) – the dimension of the feedforward network model (default=2048)."
        ]
    },
    {
        "type": "list",
        "items": [
            "dropout (float) – the dropout value (default=0.1)."
        ]
    },
    {
        "type": "list",
        "items": [
            "activation (Union[str, Callable[[Tensor], Tensor]]) – the activation function of encoder/decoder intermediate layer, can be a string (\"relu\" or \"gelu\") or a unary callable. Default: relu."
        ]
    },
    {
        "type": "list",
        "items": [
            "custom_encoder (Optional[Any]) – custom encoder (default=`None`)."
        ]
    },
    {
        "type": "list",
        "items": [
            "custom_decoder (Optional[Any]) – custom decoder (default=`None`)."
        ]
    },
    {
        "type": "list",
        "items": [
            "layer_norm_eps (float) – the eps value in layer normalization components (default=1e-5)."
        ]
    },
    {
        "type": "list",
        "items": [
            "batch_first (bool) – If `True`, then the input and output tensors are provided as (batch, seq, feature). Default: `False` (seq, batch, feature)."
        ]
    },
    {
        "type": "list",
        "items": [
            "norm_first (bool) – if `True`, encoder and decoder layers will perform LayerNorms before other attention and feedforward operations, otherwise after. Default: `False` (after)."
        ]
    },
    {
        "type": "list",
        "items": [
            "bias (bool) – If set to `False`, `Linear` and `LayerNorm` layers will not learn an additive bias. Default: True."
        ]
    },
    {
        "type": "paragraph",
        "text": "project_en_de_translate.py handles English-German translation."
    },
    {
        "type": "paragraph",
        "text": "project_world_language_model.py"
    },
    {
        "type": "code",
        "language": "python",
        "content": "class GPTModel(torch.nn.Transformer):\n    def __init__(self, ntoken, ninp, nhead, nhid, nlayers, dropout=0.1):\n        super(GPTModel, self).__init__(\n            d_model=ninp, nhead=nhead, dim_feedforward=nhid, num_encoder_layers=nlayers\n        )\n        self.src_mask = None\n        self.pos_encoder = PositionalEncoding(ninp, dropout)\n\n        self.input_emb = torch.nn.Embedding(ntoken, ninp)\n        self.ninp = ninp\n        self.decoder = torch.nn.Linear(ninp, ntoken)\n\n        self.init_weights()\n\n    def init_weights(self):\n        initrange = 0.1\n        torch.nn.init.uniform_(self.input_emb.weight, -initrange, initrange)\n        torch.nn.init.zeros_(self.decoder.bias)\n        torch.nn.init.uniform_(self.decoder.weight, -initrange, initrange)\n\n    def forward(self, src, has_mask=True):\n        if has_mask:\n            device = src.device\n            if self.src_mask is None or self.src_mask.size(0) != len(src):\n                mask = torch.log(torch.tril(torch.ones(len(src), len(src)))).to(device)\n                self.src_mask = mask\n        else:\n            self.src_mask = None\n\n        src = self.input_emb(src) * math.sqrt(self.ninp)\n        src = self.pos_encoder(src)\n        output = self.encoder(src, mask=self.src_mask)\n        output = self.decoder(output)\n        return torch.nn.functional.log_softmax(output, dim=-1)",
        "runnable": false,
        "title": "原项目代码片段"
    }
]
};

export default dl_05_03;
