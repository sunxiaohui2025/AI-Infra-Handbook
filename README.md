# AI Infra Handbook

**从零到落地的 AI 基础设施（LLM 推理）交互式课程**

从向量与矩阵乘出发，一路拆解现代大模型架构、GPU 性能分析、分布式推理与引擎源码，
最终落到可运行的迷你推理引擎与新芯片适配。每讲只解决一个问题，按依赖顺序编排，交互与实测贯穿全程。

[在线学习](https://ai-infra-handbook.sunxiaohui2022.workers.dev/) · [下载全书 PDF](https://raw.githubusercontent.com/sunxiaohui2025/AI-Infra-Handbook/main/release/AI-Infra-HandBook.pdf) · [更新日志](https://ai-infra-handbook.sunxiaohui2022.workers.dev/changelog/) · [留言板](https://ai-infra-handbook.sunxiaohui2022.workers.dev/feedback/)

## 从一个问题开始

| 你想弄明白什么？ | 建议阅读顺序 |
| --- | --- |
| 一句话如何变成下一个 token？ | [分词](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/21/) → [自注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/26/) → [前向传播](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/34/) |
| 显存够放权重，为什么一加并发就不够了？ | [KV Cache](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/69/) → [显存账本](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/71/) → [推理压测](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/82/) |
| 如何估算一套服务需要多少算力？ | [时延与吞吐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/70/) → [容量规划](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/116/) → [硬件选型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/122/) |
| 想从代码理解模型和推理引擎？ | [从零写 GPT](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/52/) → [手写推理引擎](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/123/) → [读 nano-vllm](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/132/) |
| 模型换一块卡，需要重新验证什么？ | [适配范围](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/141/) → [精度对齐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/146/) → [DCU 上线清单](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/160/) |

## 课程目录

全站共 **6 章 · 21 篇 · 160 讲**。点击章节可直接进入第一讲。展开下方目录可以检索全部讲义源码。

| 章节 | 讲次 | 内容 |
| --- | --- | --- |
| [一 · 数学基础](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/1/) | 01–11 | 向量、矩阵、概率、浮点数与计算量 |
| [二 · 大模型基础](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/12/) | 12–59 | 神经网络、Transformer、现代架构、训练与手写 GPT |
| [三 · 单机推理](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/60/) | 60–98 | GPU 性能、推理调度、Kernel、量化与加速 |
| [四 · 分布式推理](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/99/) | 99–122 | 通信、模型并行、集群调度与运维 |
| [五 · 推理引擎实践](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/123/) | 123–140 | miniinfer、nano-vllm、vLLM 与 SGLang |
| [六 · 芯片适配与调优](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/141/) | 141–160 | 硬件迁移、性能分析与海光 DCU 案例 |

<details>
<summary>第 1 章 · 数学基础</summary>

**第 1 篇 · 数学基础**

- [01 · 向量](./src/content/lectures/01-vector.mdx)
- [02 · 点积与余弦相似度](./src/content/lectures/02-dot-product.mdx)
- [03 · 矩阵与矩阵乘法](./src/content/lectures/03-matrix-multiplication.mdx)
- [04 · 线性变换的几何意义](./src/content/lectures/04-linear-transformation.mdx)
- [05 · 张量与形状](./src/content/lectures/05-tensors-and-shapes.mdx)
- [06 · 指数、对数与 softmax](./src/content/lectures/06-exp-log-softmax.mdx)
- [07 · 概率分布与采样](./src/content/lectures/07-probability-sampling.mdx)
- [08 · 导数、偏导与链式法则](./src/content/lectures/08-derivatives-chain-rule.mdx)
- [09 · 三角函数与旋转](./src/content/lectures/09-trig-rotation.mdx)
- [10 · 浮点数与数值精度](./src/content/lectures/10-floating-point.mdx)
- [11 · 计算量与 FLOPs](./src/content/lectures/11-flops.mdx)

</details>

<details>
<summary>第 2 章 · 大模型基础</summary>

**第 2 篇 · 神经网络基础**

- [12 · 感知机](./src/content/lectures/12-perceptron.mdx)
- [13 · 神经元与线性层](./src/content/lectures/13-neuron-linear-layer.mdx)
- [14 · 激活函数](./src/content/lectures/14-activation-functions.mdx)
- [15 · 多层感知机](./src/content/lectures/15-mlp.mdx)
- [16 · 损失函数](./src/content/lectures/16-loss-functions.mdx)
- [17 · 梯度与梯度下降](./src/content/lectures/17-gradient-descent.mdx)
- [18 · 反向传播](./src/content/lectures/18-backpropagation.mdx)
- [19 · 优化器](./src/content/lectures/19-optimizers.mdx)
- [20 · 完整的训练循环](./src/content/lectures/20-training-loop.mdx)

**第 3 篇 · 从文本到向量**

- [21 · 分词与 BPE](./src/content/lectures/21-tokenization-bpe.mdx)
- [22 · 词嵌入 Embedding](./src/content/lectures/22-embedding.mdx)
- [23 · 预测下一个 token](./src/content/lectures/23-next-token-prediction.mdx)
- [24 · 自回归生成](./src/content/lectures/24-autoregressive-generation.mdx)

**第 4 篇 · Transformer 核心**

- [25 · 位置编码](./src/content/lectures/25-positional-encoding.mdx)
- [26 · 自注意力](./src/content/lectures/26-self-attention.mdx)
- [27 · 因果掩码](./src/content/lectures/27-causal-mask.mdx)
- [28 · 多头注意力](./src/content/lectures/28-multi-head-attention.mdx)
- [29 · 残差连接](./src/content/lectures/29-residual-connection.mdx)
- [30 · LayerNorm](./src/content/lectures/30-layernorm.mdx)
- [31 · FFN 前馈网络](./src/content/lectures/31-ffn.mdx)
- [32 · Transformer Block](./src/content/lectures/32-transformer-block.mdx)
- [33 · 输出层](./src/content/lectures/33-output-layer.mdx)
- [34 · 完整前向传播](./src/content/lectures/34-full-forward-pass.mdx)
- [35 · 参数量与计算量](./src/content/lectures/35-params-and-flops.mdx)

**第 5 篇 · 现代 LLM 架构**

- [36 · Pre-Norm 与 RMSNorm](./src/content/lectures/36-prenorm-rmsnorm.mdx)
- [37 · RoPE 旋转位置编码](./src/content/lectures/37-rope.mdx)
- [38 · SwiGLU 与门控 FFN](./src/content/lectures/38-swiglu.mdx)
- [39 · MQA 与 GQA](./src/content/lectures/39-mqa-gqa.mdx)
- [40 · MLA 多头潜在注意力](./src/content/lectures/40-mla.mdx)
- [41 · MoE 混合专家](./src/content/lectures/41-moe.mdx)
- [42 · 长上下文技术](./src/content/lectures/42-long-context.mdx)
- [43 · 架构演进对照](./src/content/lectures/43-architecture-evolution.mdx)
- [44 · 混合架构与线性注意力](./src/content/lectures/44-linear-attention-hybrid.mdx)

**第 6 篇 · 训练全流程**

- [45 · 预训练与数据](./src/content/lectures/45-pretraining-data.mdx)
- [46 · Scaling Laws](./src/content/lectures/46-scaling-laws.mdx)
- [47 · 监督微调 SFT](./src/content/lectures/47-sft.mdx)
- [48 · RLHF 与 DPO](./src/content/lectures/48-rlhf-dpo.mdx)
- [49 · 推理模型与强化学习](./src/content/lectures/49-reasoning-rl.mdx)
- [50 · LoRA 参数高效微调](./src/content/lectures/50-lora.mdx)
- [51 · 模型评测](./src/content/lectures/51-evaluation.mdx)

**第 7 篇 · 从零实现一个 GPT 模型**

- [52 · g0 · 语料与分词器](./src/content/lectures/52-g0-corpus-tokenizer.mdx)
- [53 · g1 · 数据加载器与嵌入](./src/content/lectures/53-g1-dataloader-embedding.mdx)
- [54 · g2 · 因果多头注意力](./src/content/lectures/54-g2-causal-attention.mdx)
- [55 · g3 · 组装 GPT](./src/content/lectures/55-g3-assemble-gpt.mdx)
- [56 · g4 · 预训练](./src/content/lectures/56-g4-pretraining.mdx)
- [57 · g5 · 解码与存档](./src/content/lectures/57-g5-decoding-checkpoint.mdx)
- [58 · g6 · 装进 GPT-2 的权重](./src/content/lectures/58-g6-load-gpt2.mdx)
- [59 · g7 · 指令微调](./src/content/lectures/59-g7-instruction-tuning.mdx)

</details>

<details>
<summary>第 3 章 · 单机推理</summary>

**第 8 篇 · 硬件与性能基础**

- [60 · GPU 架构：SM 与 Tensor Core](./src/content/lectures/60-gpu-architecture.mdx)
- [61 · 存储层级：HBM 与 SRAM](./src/content/lectures/61-memory-hierarchy.mdx)
- [62 · Roofline 模型](./src/content/lectures/62-roofline.mdx)
- [63 · 低精度计算](./src/content/lectures/63-low-precision-compute.mdx)
- [64 · 互联：PCIe、NVLink、InfiniBand、RoCE](./src/content/lectures/64-interconnect.mdx)
- [65 · scale-up、scale-out 与超节点](./src/content/lectures/65-scale-up-scale-out.mdx)
- [66 · 性能分析与 Profiling](./src/content/lectures/66-profiling.mdx)
- [67 · 理论值对上实测值](./src/content/lectures/67-theory-vs-measurement.mdx)

**第 9 篇 · 推理基础**

- [68 · Prefill 与 Decode](./src/content/lectures/68-prefill-decode.mdx)
- [69 · KV Cache](./src/content/lectures/69-kv-cache.mdx)
- [70 · TTFT、TPOT 与吞吐](./src/content/lectures/70-ttft-tpot-throughput.mdx)
- [71 · 显存账本](./src/content/lectures/71-memory-ledger.mdx)
- [72 · 推理成本模型](./src/content/lectures/72-cost-model.mdx)
- [73 · 解码策略](./src/content/lectures/73-decoding-strategies.mdx)

**第 10 篇 · 推理引擎与调度**

- [74 · Continuous Batching](./src/content/lectures/74-continuous-batching.mdx)
- [75 · PagedAttention](./src/content/lectures/75-paged-attention.mdx)
- [76 · Prefix Cache](./src/content/lectures/76-prefix-cache.mdx)
- [77 · Chunked Prefill](./src/content/lectures/77-chunked-prefill.mdx)
- [78 · 调度与抢占](./src/content/lectures/78-scheduling-preemption.mdx)
- [79 · 多 LoRA 服务](./src/content/lectures/79-multi-lora-serving.mdx)
- [80 · 结构化输出与约束解码](./src/content/lectures/80-constrained-decoding.mdx)
- [81 · 一个请求的完整生命周期](./src/content/lectures/81-request-lifecycle.mdx)
- [82 · 推理压测实践](./src/content/lectures/82-inference-benchmark.mdx)

**第 11 篇 · 算子与 Kernel**

- [83 · 算子融合](./src/content/lectures/83-kernel-fusion.mdx)
- [84 · FlashAttention](./src/content/lectures/84-flashattention.mdx)
- [85 · Decode 阶段的注意力 Kernel](./src/content/lectures/85-decode-attention-kernel.mdx)
- [86 · CUDA 编程模型](./src/content/lectures/86-cuda-programming-model.mdx)
- [87 · 矩阵乘法 Kernel 与 Tensor Core](./src/content/lectures/87-gemm-tensor-core.mdx)
- [88 · Triton 入门](./src/content/lectures/88-triton-intro.mdx)
- [89 · CUDA Graph 与调度开销](./src/content/lectures/89-cuda-graph.mdx)

**第 12 篇 · 模型压缩与加速**

- [90 · 量化基础](./src/content/lectures/90-quantization-basics.mdx)
- [91 · 权重量化：GPTQ 与 AWQ](./src/content/lectures/91-gptq-awq.mdx)
- [92 · 激活量化与 SmoothQuant](./src/content/lectures/92-smoothquant.mdx)
- [93 · FP8 与 FP4](./src/content/lectures/93-fp8-fp4.mdx)
- [94 · KV Cache 量化](./src/content/lectures/94-kv-cache-quantization.mdx)
- [95 · KV Cache 压缩与驱逐](./src/content/lectures/95-kv-cache-eviction.mdx)
- [96 · 投机解码](./src/content/lectures/96-speculative-decoding.mdx)
- [97 · EAGLE 与 Medusa](./src/content/lectures/97-eagle-medusa.mdx)
- [98 · 蒸馏与剪枝](./src/content/lectures/98-distillation-pruning.mdx)

</details>

<details>
<summary>第 4 章 · 分布式推理</summary>

**第 13 篇 · 分布式与集合通信**

- [99 · 为什么需要多卡](./src/content/lectures/99-why-multi-gpu.mdx)
- [100 · 集合通信原语](./src/content/lectures/100-collective-communication.mdx)
- [101 · Ring 与 Tree All-Reduce](./src/content/lectures/101-ring-tree-allreduce.mdx)
- [102 · 通信代价模型](./src/content/lectures/102-communication-cost-model.mdx)
- [103 · 数据并行与 ZeRO/FSDP](./src/content/lectures/103-data-parallel-zero.mdx)
- [104 · 混合精度训练与激活重计算](./src/content/lectures/104-mixed-precision-recompute.mdx)
- [105 · 张量并行](./src/content/lectures/105-tensor-parallel.mdx)
- [106 · 流水并行](./src/content/lectures/106-pipeline-parallel.mdx)
- [107 · 序列并行与上下文并行](./src/content/lectures/107-sequence-context-parallel.mdx)
- [108 · 专家并行与 All-to-All](./src/content/lectures/108-expert-parallel.mdx)
- [109 · 并行策略与拓扑映射](./src/content/lectures/109-parallelism-topology.mdx)

**第 14 篇 · 分布式推理与集群**

- [110 · 推理中的张量并行](./src/content/lectures/110-tp-in-inference.mdx)
- [111 · MoE 推理与大规模专家并行](./src/content/lectures/111-moe-inference-ep.mdx)
- [112 · PD 分离](./src/content/lectures/112-pd-disaggregation.mdx)
- [113 · KV Cache 传输与分层存储](./src/content/lectures/113-kv-transfer-tiered-storage.mdx)
- [114 · 缓存感知路由与负载均衡](./src/content/lectures/114-cache-aware-routing.mdx)
- [115 · 超节点上的推理](./src/content/lectures/115-supernode-inference.mdx)
- [116 · SLO 与容量规划](./src/content/lectures/116-slo-capacity-planning.mdx)

**第 15 篇 · 生产化部署与运维**

- [117 · 服务化与流式输出](./src/content/lectures/117-serving-streaming.mdx)
- [118 · 模型加载与冷启动](./src/content/lectures/118-model-loading-cold-start.mdx)
- [119 · 监控指标与可观测性](./src/content/lectures/119-observability-metrics.mdx)
- [120 · 弹性伸缩](./src/content/lectures/120-autoscaling.mdx)
- [121 · 故障恢复与灰度发布](./src/content/lectures/121-failover-canary.mdx)
- [122 · 成本账与硬件选型](./src/content/lectures/122-cost-hardware-selection.mdx)

</details>

<details>
<summary>第 5 章 · 推理引擎实践</summary>

**第 16 篇 · 手写迷你推理引擎**

- [123 · 一个推理引擎的组成](./src/content/lectures/123-engine-overview.mdx)
- [124 · 从权重文件到第一个 token](./src/content/lectures/124-v0-forward.mdx)
- [125 · KV Cache](./src/content/lectures/125-v1-kv-cache.mdx)
- [126 · Continuous Batching](./src/content/lectures/126-v2-continuous-batching.mdx)
- [127 · 分页 KV 管理](./src/content/lectures/127-v3-paged-kv.mdx)
- [128 · 前缀缓存](./src/content/lectures/128-v3-prefix-cache.mdx)
- [129 · 权重量化](./src/content/lectures/129-v4-quantization.mdx)
- [130 · 投机解码](./src/content/lectures/130-v5-speculative.mdx)
- [131 · 时间花在哪里](./src/content/lectures/131-review.mdx)

**第 17 篇 · 解读 nano-vllm**

- [132 · nano-vllm 的整体结构](./src/content/lectures/132-nano-vllm-overview.mdx)
- [133 · nano-vllm 多做了什么](./src/content/lectures/133-nano-vllm-gpu.mdx)
- [134 · 动手改 nano-vllm](./src/content/lectures/134-nano-vllm-spec.mdx)

**第 18 篇 · 主流推理引擎**

- [135 · vLLM 的架构](./src/content/lectures/135-vllm-architecture.mdx)
- [136 · vLLM 的分布式服务](./src/content/lectures/136-vllm-distributed-serving.mdx)
- [137 · SGLang 的架构](./src/content/lectures/137-sglang-architecture.mdx)
- [138 · 其他引擎与规模化部署](./src/content/lectures/138-other-engines-at-scale.mdx)
- [139 · 怎么读大型引擎的源码](./src/content/lectures/139-reading-engine-source.mdx)
- [140 · 主流引擎选型对比](./src/content/lectures/140-engine-selection-comparison.mdx)

</details>

<details>
<summary>第 6 章 · 芯片适配与调优</summary>

**第 19 篇 · 适配原理：把模型跑通**

- [141 · 换一块卡要重做什么](./src/content/lectures/141-porting-overview.mdx)
- [142 · 国产与 NVIDIA 硬件差异](./src/content/lectures/142-accelerator-differences.mdx)
- [143 · 编程模型与 CUDA 迁移](./src/content/lectures/143-cuda-migration.mdx)
- [144 · 框架怎么接入新硬件](./src/content/lectures/144-framework-backend.mdx)
- [145 · 图模式与编译](./src/content/lectures/145-graph-mode-compile.mdx)
- [146 · 精度对齐](./src/content/lectures/146-precision-alignment.mdx)
- [147 · 算子缺口：盘点与自写](./src/content/lectures/147-operator-gap.mdx)
- [148 · 实操 · 把 miniinfer 移植到非 CUDA](./src/content/lectures/148-port-miniinfer.mdx)

**第 20 篇 · 调优原理：把模型跑快**

- [149 · 在新硬件上做性能分析](./src/content/lectures/149-profiling-new-hardware.mdx)
- [150 · 矩阵乘法与注意力的适配](./src/content/lectures/150-gemm-attention-adaptation.mdx)
- [151 · 用 Triton 与厂商语言写 kernel](./src/content/lectures/151-writing-kernels.mdx)
- [152 · 低精度与量化的取舍](./src/content/lectures/152-low-precision-tradeoffs.mdx)
- [153 · 集合通信库与多卡互联](./src/content/lectures/153-collective-libraries.mdx)
- [154 · 推理引擎的硬件插件](./src/content/lectures/154-engine-hardware-plugin.mdx)

**第 21 篇 · 案例：海光 DCU**

- [155 · 海光 DCU 的软硬件栈](./src/content/lectures/155-hygon-dcu-stack.mdx)
- [156 · 从 CUDA 到 DCU：迁移与版本矩阵](./src/content/lectures/156-cuda-to-dcu.mdx)
- [157 · 读 vllm-plugin-das：平台与运行时补丁](./src/content/lectures/157-reading-vllm-plugin-das.mdx)
- [158 · DCU 上的矩阵乘：hipBLASLt 与小 M kernel](./src/content/lectures/158-dcu-gemm-kernel.mdx)
- [159 · DCU 上的注意力、量化与通信](./src/content/lectures/159-dcu-attention-quant-comm.mdx)
- [160 · 模型上线 DCU 的完整清单](./src/content/lectures/160-dcu-launch-checklist.mdx)


</details>

## 全文用到的案例模型：数字从哪来

下面是两组常用示例，读者在不同讲里反复见到同一组数字，前后就能对上。

**玩具模型 TinyLM**（用于第一、二章的手算和交互，矩阵小到能在屏幕上完整展示）：

| 参数 | 取值 |
| --- | --- |
| 词表 | 6 个 token：我、爱、学、AI、推理、`<eos>` |
| 隐藏维度 d | 4 |
| 注意力头数 | 2（每头维度 2） |
| FFN 隐藏维度 | 8 |
| 层数 | 2 |
| 序列长度 | 最长 4 |

同一组权重从「03 矩阵乘法」一直用到「34 完整前向传播」。所有数值由 `tinylm/tinylm.py` 算出，文章和组件都读取它的输出。

**真实模型**（用于第 5 篇和第三至五章的参数、显存、速度计算）：

| 模型 | 类型 | 关键配置 |
| --- | --- | --- |
| Llama-3-8B | 稠密、GQA | 32 层、隐藏 4096、32 个 Q 头、8 个 KV 头、head_dim 128、FFN 14336、词表 128256 |
| DeepSeek-V3 | MoE、MLA | 总参数约 671B、每 token 激活约 37B |

**硬件**：一张数据中心 GPU（如 H100）作主参照，DGX Spark 作实测机器；两者带宽相差约十倍，正好用来讲 Roofline。


## 本地运行

建议使用 Node.js 22.13+ 和 npm。在仓库根目录执行以下命令。

```bash
npm ci
npm run dev
```

打开 [localhost:4321](http://localhost:4321/)。只阅读课程无需数据库。需要本地统计和留言板时，另开终端运行 `node admin/server.js`，开发服务器会把相关请求代理到 8787 端口。

- `npm run build` 构建静态站和看板，输出到 `dist/`。
- `npm run preview` 预览构建结果。
- `node admin/worker-test.mjs` 使用内存数据库验证统计和接口。
- [后台说明](./admin/README.md)包含统计口径、本地配置和 Cloudflare 部署说明。请通过 Secret 设置管理口令。

<details>
<summary>导出 PDF 与生成书签</summary>

**导出 PDF**：`npm run pdf:book` 一键生成**全书合订本**（封面 + 总目录 + 每篇扉页 + 各讲 + 页码），输出到 `exports/AI-Infra-HandBook-全书.pdf`（构建临时区，被 `.gitignore` 忽略）。合订本会自动带上**导航目录**：侧边栏书签（篇 → 讲）＋目录页每一行可点击直达对应章节/讲。其它几种形式：

- `npm run pdf`：默认导出前 4 讲（01–04）合成一本
- `npm run pdf:all`：按「篇」分组，每篇一册（封面 + 篇目录 + 各讲）
- `node scripts/export-pdf.mjs 1 2 3 4`（或 `1,2,3,4`）：指定若干讲合成一本
- `node scripts/export-pdf.mjs book --no-build`：跳过 `astro build`，直接用现有 `dist/`

**发布下载版**：`npm run pdf:release` 把《全书》压缩后发布到仓库 `release/AI-Infra-HandBook.pdf`——也就是 README 顶部「PDF 下载」链接指向的那个文件。这个目录**单独管理、随仓库版本走**；而 `exports/` 只是被 `.gitignore` 忽略的构建临时区。

原理：先 `astro build` 生成静态 HTML，再用系统里已装的无头 Chrome（playwright）逐讲渲染，注入 `@media print` 样式去掉站点导航、按 A4 分页，拼上程序生成的封面与目录页，用 pdf-lib 合成并加页码；随后用 `scripts/add-pdf-nav.py`（python3 + PyMuPDF）写入侧边栏书签与目录可点击链接。压缩/发布用的是 Ghostscript（`brew install ghostscript`），会完整保留这些导航。（本机需装有 Google Chrome、python3 + PyMuPDF 与 Ghostscript。）


</details>

## 参与改进

发现讲义错误，欢迎[提交 Issue](https://github.com/sunxiaohui2025/AI-Infra-Handbook/issues)。请附上讲号、原文位置和你认为应修改的地方。交互组件或实验结果不一致时，也请附上输入参数、预期和实际结果，避免上传敏感信息。

- [课程目录数据](./src/data/course.ts)与[讲义](./src/content/lectures/)
- [交互组件](./src/components/)与[页面](./src/pages/)
- [迷你 GPT](./minigpt/)与[迷你推理引擎](./miniinfer/)为讲义引用的源码镜像。

## 参考与致谢

- 实践参考：miniinfer（手写迷你推理引擎 v0–v5）、nano-vllm、vLLM、SGLang，以及海光 DCU 的 vLLM 插件 vllm-plugin-das 等开源项目源码；第六章的可动手部分用本机 Apple MPS 真实运行。也向李博杰《深入理解 AI Infra》这类优秀的开源课程/图书致意。

## 许可

### 课程内容（正文、配图）

本课程原创正文、配图采用 CC BY-NC-SA 4.0 许可协议，主要用于免费学习与交流。

转载或引用请注明作者「孙晓辉」或“扶摇Sun”或原文链接（ai-infra-handbook.sunxiaohui2022.workers.dev），不得用于商业用途（包括售卖、付费社群引流、付费资料包等），改编后的内容须以相同协议发布。

完整法律文本见 [LICENSE](./LICENSE)，即 [署名—非商业性使用—相同方式共享 4.0 协议国际版](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.zh-hans)。

### 网站源代码

本仓库中的网站源代码（Astro + MDX 站点、运营后台 Worker、脚本与示例程序等）采用 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) 许可协议。

### 第三方资源

仓库中的第三方代码、字体、模板与参考资料保留各自的版权和许可声明，不因收录于本仓库而改用本协议；具体来源和使用条件见相应目录。

Copyright © 2026 扶摇Sun（孙晓辉）。
