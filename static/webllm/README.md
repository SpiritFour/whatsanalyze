# WebLLM model libraries

The compiled WebGPU libraries the on-device AI (`/tools/ai-chat-analyzer/`)
runs its models with, one per model, copied unchanged from
[mlc-ai/binary-mlc-llm-libs](https://github.com/mlc-ai/binary-mlc-llm-libs/tree/main/web-llm-models)
(`web-llm-models/<version>/`), the folder `@mlc-ai/web-llm` loads them from by
default. We serve them ourselves because raw.githubusercontent.com
rate-limits. `utils/ai/modelLibs.js` points WebLLM here.

They are built by the MLC team from [MLC LLM](https://github.com/mlc-ai/mlc-llm)
and [Apache TVM](https://github.com/apache/tvm), both under the Apache License
2.0, as is [WebLLM](https://github.com/mlc-ai/web-llm) itself; `LICENSE` is
that licence. They hold no model weights: those are downloaded from Hugging
Face under each model's own licence (for Llama 3.2, the Llama 3.2 Community
License, which is why the page says "Built with Llama").

After upgrading `@mlc-ai/web-llm`, run `node scripts/webllm-libs.mjs` and
commit what it writes. `<version>/base/SHA256SUMS` lists each file's hash.
