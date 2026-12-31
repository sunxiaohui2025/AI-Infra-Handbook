<h1 align="center">AI Infra Handbook</h1>

<p align="center">
  <strong>从零到落地的 AI 基础设施（LLM 推理）交互式课程</strong>
</p>

<p align="center">
  从向量与矩阵乘出发，一路拆解现代大模型架构、GPU 性能分析、<br>
  分布式推理与引擎源码，最终落到可运行的迷你推理引擎与新芯片适配。<br>
  每讲只解决一个问题，按依赖顺序编排，交互与实测贯穿全程。
</p>

<p align="center">
  <a href="#课程目录"><img src="https://img.shields.io/badge/%E8%AF%BE%E7%A8%8B-6%20%E7%AB%A0%20%C2%B7%2021%20%E7%AF%87%20%C2%B7%20160%20%E8%AE%B2-2563eb?style=flat" alt="课程 6 章 · 21 篇 · 160 讲"></a>
  <a href="#本地运行"><img src="https://img.shields.io/badge/%E7%AB%99%E7%82%B9-Astro%20%2B%20MDX-087f78?style=flat" alt="站点 Astro + MDX"></a>
  <a href="#许可"><img src="https://img.shields.io/badge/%E5%86%85%E5%AE%B9%E8%AE%B8%E5%8F%AF-CC%20BY--NC--SA%204.0-6854b3?style=flat" alt="内容许可 CC BY-NC-SA 4.0"></a>
</p>

<p align="center">
  <a href="https://ai-infra-handbook.sunxiaohui2022.workers.dev/"><strong>在线学习</strong></a> &nbsp;·&nbsp;
  <a href="https://raw.githubusercontent.com/sunxiaohui2025/AI-Infra-Handbook/main/release/AI-Infra-HandBook.pdf"><strong>下载全书 PDF</strong></a> &nbsp;·&nbsp;
  <a href="https://ai-infra-handbook.sunxiaohui2022.workers.dev/changelog/"><strong>更新日志</strong></a> &nbsp;·&nbsp;
  <a href="https://ai-infra-handbook.sunxiaohui2022.workers.dev/feedback/"><strong>留言板</strong></a>
</p>

---

## 从一个问题开始

| 你想弄明白什么？ | 建议阅读顺序 |
| --- | --- |
| 一句话如何变成下一个 token？ | [分词](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/21/) → [自注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/26/) → [前向传播](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/34/) |
| 显存够放权重，为什么一加并发就不够了？ | [KV Cache](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/69/) → [显存账本](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/71/) → [推理压测](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/82/) |
| 如何估算一套服务需要多少算力？ | [时延与吞吐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/70/) → [容量规划](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/116/) → [硬件选型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/122/) |
| 想从代码理解模型和推理引擎？ | [从零写 GPT](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/52/) → [手写推理引擎](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/123/) → [读 nano-vllm](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/132/) |
| 模型换一块卡，需要重新验证什么？ | [适配范围](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/141/) → [精度对齐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/146/) → [DCU 上线清单](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/160/) |

## 课程目录

点击章节名跳到本页对应目录，点击讲名进入在线课程。「源码」链接指向该讲的 MDX 文件。

| 章节 | 讲次 | 内容 |
| --- | --- | --- |
| [一 · 数学基础](#第一章-数学基础) | 01–11 | 向量、矩阵、概率、浮点数与计算量 |
| [二 · 大模型基础](#第二章-大模型基础) | 12–59 | 神经网络、Transformer、现代架构、训练与手写 GPT |
| [三 · 单机推理](#第三章-单机推理) | 60–98 | GPU 性能、推理调度、Kernel、量化与加速 |
| [四 · 分布式推理](#第四章-分布式推理) | 99–122 | 通信、模型并行、集群调度与运维 |
| [五 · 推理引擎实践](#第五章-推理引擎实践) | 123–140 | miniinfer、nano-vllm、vLLM 与 SGLang |
| [六 · 芯片适配与调优](#第六章-芯片适配与调优) | 141–160 | 硬件迁移、性能分析与海光 DCU 案例 |

### 第一章 数学基础

| 第 1 篇 · 数学基础 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [01 · 向量](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/1/) | 为什么模型要把一切变成一串数字 | [源码](./src/content/lectures/01-vector.mdx) |
| [02 · 点积与余弦相似度](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/2/) | 怎么衡量两个向量“像不像” | [源码](./src/content/lectures/02-dot-product.mdx) |
| [03 · 矩阵与矩阵乘法](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/3/) | 怎么一次对一批向量做同一种变换 | [源码](./src/content/lectures/03-matrix-multiplication.mdx) |
| [04 · 线性变换的几何意义](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/4/) | 矩阵乘法对空间做了什么 | [源码](./src/content/lectures/04-linear-transformation.mdx) |
| [05 · 张量与形状](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/5/) | [b, s, d] 这样的形状到底代表什么 | [源码](./src/content/lectures/05-tensors-and-shapes.mdx) |
| [06 · 指数、对数与 softmax](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/6/) | 怎么把任意分数变成概率 | [源码](./src/content/lectures/06-exp-log-softmax.mdx) |
| [07 · 概率分布与采样](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/7/) | 模型输出概率，怎么从中选一个词 | [源码](./src/content/lectures/07-probability-sampling.mdx) |
| [08 · 导数、偏导与链式法则](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/8/) | 函数变化有多快，多个变量、多层嵌套时怎么算 | [源码](./src/content/lectures/08-derivatives-chain-rule.mdx) |
| [09 · 三角函数与旋转](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/9/) | 为位置编码和 RoPE 做准备 | [源码](./src/content/lectures/09-trig-rotation.mdx) |
| [10 · 浮点数与数值精度](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/10/) | 为什么 FP16、BF16、FP8、FP4 会影响速度和精度 | [源码](./src/content/lectures/10-floating-point.mdx) |
| [11 · 计算量与 FLOPs](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/11/) | 怎么估算一次运算要算多少 | [源码](./src/content/lectures/11-flops.mdx) |

[↑ 返回课程目录](#课程目录)

### 第二章 大模型基础

| 第 2 篇 · 神经网络基础 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [12 · 感知机](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/12/) | 最早的神经网络长什么样，能做什么、不能做什么 | [源码](./src/content/lectures/12-perceptron.mdx) |
| [13 · 神经元与线性层](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/13/) | 最小的可学习单元是什么 | [源码](./src/content/lectures/13-neuron-linear-layer.mdx) |
| [14 · 激活函数](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/14/) | 为什么只靠线性层不够 | [源码](./src/content/lectures/14-activation-functions.mdx) |
| [15 · 多层感知机](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/15/) | 层叠起来为什么能拟合复杂函数 | [源码](./src/content/lectures/15-mlp.mdx) |
| [16 · 损失函数](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/16/) | 怎么衡量预测错了多少（MSE、交叉熵、困惑度） | [源码](./src/content/lectures/16-loss-functions.mdx) |
| [17 · 梯度与梯度下降](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/17/) | 参数该往哪个方向改、改多少 | [源码](./src/content/lectures/17-gradient-descent.mdx) |
| [18 · 反向传播](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/18/) | 梯度怎么从 loss 传回每个参数 | [源码](./src/content/lectures/18-backpropagation.mdx) |
| [19 · 优化器](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/19/) | SGD、Momentum、Adam 有什么区别 | [源码](./src/content/lectures/19-optimizers.mdx) |
| [20 · 完整的训练循环](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/20/) | batch、epoch、学习率是什么 | [源码](./src/content/lectures/20-training-loop.mdx) |

| 第 3 篇 · 从文本到向量 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [21 · 分词与 BPE](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/21/) | 文字怎么变成模型能处理的编号 | [源码](./src/content/lectures/21-tokenization-bpe.mdx) |
| [22 · 词嵌入 Embedding](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/22/) | 编号怎么变成有含义的向量 | [源码](./src/content/lectures/22-embedding.mdx) |
| [23 · 预测下一个 token](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/23/) | 大模型到底在学什么 | [源码](./src/content/lectures/23-next-token-prediction.mdx) |
| [24 · 自回归生成](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/24/) | 一个词一个词怎么生成一整段 | [源码](./src/content/lectures/24-autoregressive-generation.mdx) |

| 第 4 篇 · Transformer 核心 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [25 · 位置编码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/25/) | 注意力本身不懂词序 | [源码](./src/content/lectures/25-positional-encoding.mdx) |
| [26 · 自注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/26/) | 每个词怎么看到上下文 | [源码](./src/content/lectures/26-self-attention.mdx) |
| [27 · 因果掩码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/27/) | 生成时为什么不能偷看后面 | [源码](./src/content/lectures/27-causal-mask.mdx) |
| [28 · 多头注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/28/) | 为什么要从多个角度看 | [源码](./src/content/lectures/28-multi-head-attention.mdx) |
| [29 · 残差连接](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/29/) | 网络深了为什么还能训练 | [源码](./src/content/lectures/29-residual-connection.mdx) |
| [30 · LayerNorm](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/30/) | 为什么要把每层输出拉回统一尺度 | [源码](./src/content/lectures/30-layernorm.mdx) |
| [31 · FFN 前馈网络](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/31/) | 注意力之后每个词各自做什么 | [源码](./src/content/lectures/31-ffn.mdx) |
| [32 · Transformer Block](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/32/) | 这些部件怎么组合成一层 | [源码](./src/content/lectures/32-transformer-block.mdx) |
| [33 · 输出层](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/33/) | 最后一层怎么变成词表上的概率 | [源码](./src/content/lectures/33-output-layer.mdx) |
| [34 · 完整前向传播](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/34/) | 一句话进去、下一个词出来，中间发生了什么 | [源码](./src/content/lectures/34-full-forward-pass.mdx) |
| [35 · 参数量与计算量](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/35/) | 一个模型有多少参数、算一次要多少 FLOPs | [源码](./src/content/lectures/35-params-and-flops.mdx) |

| 第 5 篇 · 现代 LLM 架构 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [36 · Pre-Norm 与 RMSNorm](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/36/) | 现代模型为什么换了归一化的位置和方式 | [源码](./src/content/lectures/36-prenorm-rmsnorm.mdx) |
| [37 · RoPE 旋转位置编码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/37/) | 怎么让注意力直接感知相对位置 | [源码](./src/content/lectures/37-rope.mdx) |
| [38 · SwiGLU 与门控 FFN](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/38/) | 为什么门控结构效果更好 | [源码](./src/content/lectures/38-swiglu.mdx) |
| [39 · MQA 与 GQA](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/39/) | 怎么减少 KV 头数来省显存 | [源码](./src/content/lectures/39-mqa-gqa.mdx) |
| [40 · MLA 多头潜在注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/40/) | 怎么进一步压缩 KV | [源码](./src/content/lectures/40-mla.mdx) |
| [41 · MoE 混合专家](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/41/) | 怎么让参数很多但每次只算一部分 | [源码](./src/content/lectures/41-moe.mdx) |
| [42 · 长上下文技术](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/42/) | 怎么把上下文从几千扩到百万级 | [源码](./src/content/lectures/42-long-context.mdx) |
| [43 · 架构演进对照](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/43/) | GPT-2、Llama、DeepSeek 到底改了什么 | [源码](./src/content/lectures/43-architecture-evolution.mdx) |
| [44 · 混合架构与线性注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/44/) | 有没有比注意力更省的结构 | [源码](./src/content/lectures/44-linear-attention-hybrid.mdx) |

| 第 6 篇 · 训练全流程 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [45 · 预训练与数据](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/45/) | 模型的知识从哪里来 | [源码](./src/content/lectures/45-pretraining-data.mdx) |
| [46 · Scaling Laws](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/46/) | 模型多大、数据多少才划算 | [源码](./src/content/lectures/46-scaling-laws.mdx) |
| [47 · 监督微调 SFT](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/47/) | 怎么让模型学会对话和遵循指令 | [源码](./src/content/lectures/47-sft.mdx) |
| [48 · RLHF 与 DPO](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/48/) | 怎么让回答符合人的偏好 | [源码](./src/content/lectures/48-rlhf-dpo.mdx) |
| [49 · 推理模型与强化学习](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/49/) | 模型怎么学会“先想再答” | [源码](./src/content/lectures/49-reasoning-rl.mdx) |
| [50 · LoRA 参数高效微调](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/50/) | 怎么只训练很少的参数 | [源码](./src/content/lectures/50-lora.mdx) |
| [51 · 模型评测](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/51/) | 怎么判断一个模型好不好 | [源码](./src/content/lectures/51-evaluation.mdx) |

| 第 7 篇 · 从零实现一个 GPT 模型 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [52 · g0 · 语料与分词器](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/52/) | 把一门课的讲义变成模型能读的编号 | [源码](./src/content/lectures/52-g0-corpus-tokenizer.mdx) |
| [53 · g1 · 数据加载器与嵌入](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/53/) | 一长串 token 怎么切成训练样本，编号怎么变成向量 | [源码](./src/content/lectures/53-g1-dataloader-embedding.mdx) |
| [54 · g2 · 因果多头注意力](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/54/) | 从打分、掩码到多头，一次矩阵乘算完所有头 | [源码](./src/content/lectures/54-g2-causal-attention.mdx) |
| [55 · g3 · 组装 GPT](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/55/) | LayerNorm、GELU、FFN、残差拼成一个能生成文字的模型 | [源码](./src/content/lectures/55-g3-assemble-gpt.mdx) |
| [56 · g4 · 预训练](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/56/) | 在讲义上训练，让模型学会预测下一个 token | [源码](./src/content/lectures/56-g4-pretraining.mdx) |
| [57 · g5 · 解码与存档](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/57/) | 温度、Top-k、Top-p 怎么改变生成；训练怎么存档、续训 | [源码](./src/content/lectures/57-g5-decoding-checkpoint.mdx) |
| [58 · g6 · 装进 GPT-2 的权重](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/58/) | 同一份代码换上公开的权重，怎么确认装对了 | [源码](./src/content/lectures/58-g6-load-gpt2.mdx) |
| [59 · g7 · 指令微调](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/59/) | 只在回答上算 loss，让模型学会按格式回答问题 | [源码](./src/content/lectures/59-g7-instruction-tuning.mdx) |

[↑ 返回课程目录](#课程目录)

### 第三章 单机推理

| 第 8 篇 · 硬件与性能基础 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [60 · GPU 架构：SM 与 Tensor Core](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/60/) | GPU 为什么比 CPU 适合矩阵运算 | [源码](./src/content/lectures/60-gpu-architecture.mdx) |
| [61 · 存储层级：HBM 与 SRAM](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/61/) | 数据在哪里、搬一次要多久 | [源码](./src/content/lectures/61-memory-hierarchy.mdx) |
| [62 · Roofline 模型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/62/) | 一个运算卡在算力还是带宽 | [源码](./src/content/lectures/62-roofline.mdx) |
| [63 · 低精度计算](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/63/) | 为什么精度越低越快 | [源码](./src/content/lectures/63-low-precision-compute.mdx) |
| [64 · 互联：PCIe、NVLink、InfiniBand、RoCE](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/64/) | 卡与卡、机与机之间怎么通信 | [源码](./src/content/lectures/64-interconnect.mdx) |
| [65 · scale-up、scale-out 与超节点](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/65/) | 为什么要把更多卡放进一个高带宽域 | [源码](./src/content/lectures/65-scale-up-scale-out.mdx) |
| [66 · 性能分析与 Profiling](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/66/) | 怎么找到真正的瓶颈 | [源码](./src/content/lectures/66-profiling.mdx) |
| [67 · 理论值对上实测值](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/67/) | 手算的速度和实际跑出来差多少 | [源码](./src/content/lectures/67-theory-vs-measurement.mdx) |

| 第 9 篇 · 推理基础 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [68 · Prefill 与 Decode](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/68/) | 为什么第一个词和后面的词瓶颈不同 | [源码](./src/content/lectures/68-prefill-decode.mdx) |
| [69 · KV Cache](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/69/) | 怎么避免重复计算历史 token | [源码](./src/content/lectures/69-kv-cache.mdx) |
| [70 · TTFT、TPOT 与吞吐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/70/) | 怎么衡量“快” | [源码](./src/content/lectures/70-ttft-tpot-throughput.mdx) |
| [71 · 显存账本](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/71/) | 权重、KV cache、激活各占多少 | [源码](./src/content/lectures/71-memory-ledger.mdx) |
| [72 · 推理成本模型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/72/) | 怎么手算理论速度和每 token 成本 | [源码](./src/content/lectures/72-cost-model.mdx) |
| [73 · 解码策略](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/73/) | 贪心、Top-k、Top-p、温度怎么选词 | [源码](./src/content/lectures/73-decoding-strategies.mdx) |

| 第 10 篇 · 推理引擎与调度 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [74 · Continuous Batching](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/74/) | 怎么让 GPU 不空等 | [源码](./src/content/lectures/74-continuous-batching.mdx) |
| [75 · PagedAttention](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/75/) | 怎么解决 KV 显存碎片 | [源码](./src/content/lectures/75-paged-attention.mdx) |
| [76 · Prefix Cache](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/76/) | 怎么跨请求复用相同前缀 | [源码](./src/content/lectures/76-prefix-cache.mdx) |
| [77 · Chunked Prefill](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/77/) | 长 prompt 怎么不卡住其他请求 | [源码](./src/content/lectures/77-chunked-prefill.mdx) |
| [78 · 调度与抢占](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/78/) | 显存不够时先服务谁 | [源码](./src/content/lectures/78-scheduling-preemption.mdx) |
| [79 · 多 LoRA 服务](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/79/) | 一台机器怎么同时服务几百个微调版本 | [源码](./src/content/lectures/79-multi-lora-serving.mdx) |
| [80 · 结构化输出与约束解码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/80/) | 怎么保证输出是合法的 JSON | [源码](./src/content/lectures/80-constrained-decoding.mdx) |
| [81 · 一个请求的完整生命周期](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/81/) | vLLM、SGLang 内部各模块怎么协作 | [源码](./src/content/lectures/81-request-lifecycle.mdx) |
| [82 · 推理压测实践](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/82/) | 怎么做一次可信的 benchmark | [源码](./src/content/lectures/82-inference-benchmark.mdx) |

| 第 11 篇 · 算子与 Kernel | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [83 · 算子融合](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/83/) | 为什么少搬一次数据就快 | [源码](./src/content/lectures/83-kernel-fusion.mdx) |
| [84 · FlashAttention](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/84/) | 注意力的访存瓶颈怎么解决 | [源码](./src/content/lectures/84-flashattention.mdx) |
| [85 · Decode 阶段的注意力 Kernel](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/85/) | 怎么读分散在各个块里的 KV | [源码](./src/content/lectures/85-decode-attention-kernel.mdx) |
| [86 · CUDA 编程模型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/86/) | 线程、块、网格是什么 | [源码](./src/content/lectures/86-cuda-programming-model.mdx) |
| [87 · 矩阵乘法 Kernel 与 Tensor Core](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/87/) | 模型里最多的运算，GPU 上怎么算到接近峰值 | [源码](./src/content/lectures/87-gemm-tensor-core.mdx) |
| [88 · Triton 入门](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/88/) | 怎么用 Python 写 GPU kernel | [源码](./src/content/lectures/88-triton-intro.mdx) |
| [89 · CUDA Graph 与调度开销](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/89/) | 小算子多时 CPU 为什么成了瓶颈 | [源码](./src/content/lectures/89-cuda-graph.mdx) |

| 第 12 篇 · 模型压缩与加速 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [90 · 量化基础](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/90/) | 怎么用更少的比特表示一个数 | [源码](./src/content/lectures/90-quantization-basics.mdx) |
| [91 · 权重量化：GPTQ 与 AWQ](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/91/) | 怎么量化权重又不掉太多精度 | [源码](./src/content/lectures/91-gptq-awq.mdx) |
| [92 · 激活量化与 SmoothQuant](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/92/) | 激活值的离群点怎么处理 | [源码](./src/content/lectures/92-smoothquant.mdx) |
| [93 · FP8 与 FP4](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/93/) | 新硬件上的低精度格式怎么用 | [源码](./src/content/lectures/93-fp8-fp4.mdx) |
| [94 · KV Cache 量化](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/94/) | 怎么压缩缓存来提升并发 | [源码](./src/content/lectures/94-kv-cache-quantization.mdx) |
| [95 · KV Cache 压缩与驱逐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/95/) | 上下文很长时，哪些 KV 可以丢掉 | [源码](./src/content/lectures/95-kv-cache-eviction.mdx) |
| [96 · 投机解码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/96/) | 怎么一次验证多个 token | [源码](./src/content/lectures/96-speculative-decoding.mdx) |
| [97 · EAGLE 与 Medusa](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/97/) | 怎么不用单独的小模型来猜 | [源码](./src/content/lectures/97-eagle-medusa.mdx) |
| [98 · 蒸馏与剪枝](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/98/) | 怎么得到更小的模型 | [源码](./src/content/lectures/98-distillation-pruning.mdx) |

[↑ 返回课程目录](#课程目录)

### 第四章 分布式推理

| 第 13 篇 · 分布式与集合通信 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [99 · 为什么需要多卡](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/99/) | 一张卡放不下、算不完时怎么办 | [源码](./src/content/lectures/99-why-multi-gpu.mdx) |
| [100 · 集合通信原语](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/100/) | All-Reduce、All-Gather、Reduce-Scatter、All-to-All 是什么 | [源码](./src/content/lectures/100-collective-communication.mdx) |
| [101 · Ring 与 Tree All-Reduce](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/101/) | 通信怎么组织才最高效 | [源码](./src/content/lectures/101-ring-tree-allreduce.mdx) |
| [102 · 通信代价模型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/102/) | 怎么估算一次通信要多久 | [源码](./src/content/lectures/102-communication-cost-model.mdx) |
| [103 · 数据并行与 ZeRO/FSDP](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/103/) | 怎么把训练状态切到多卡 | [源码](./src/content/lectures/103-data-parallel-zero.mdx) |
| [104 · 混合精度训练与激活重计算](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/104/) | 训练时激活值占了多少显存，怎么省 | [源码](./src/content/lectures/104-mixed-precision-recompute.mdx) |
| [105 · 张量并行](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/105/) | 怎么把一个矩阵乘法拆到多卡 | [源码](./src/content/lectures/105-tensor-parallel.mdx) |
| [106 · 流水并行](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/106/) | 怎么把不同层放到不同卡 | [源码](./src/content/lectures/106-pipeline-parallel.mdx) |
| [107 · 序列并行与上下文并行](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/107/) | 超长序列怎么拆 | [源码](./src/content/lectures/107-sequence-context-parallel.mdx) |
| [108 · 专家并行与 All-to-All](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/108/) | MoE 的专家怎么分布、token 怎么分发 | [源码](./src/content/lectures/108-expert-parallel.mdx) |
| [109 · 并行策略与拓扑映射](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/109/) | 哪种并行该放在哪一层互联上 | [源码](./src/content/lectures/109-parallelism-topology.mdx) |

| 第 14 篇 · 分布式推理与集群 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [110 · 推理中的张量并行](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/110/) | 多卡推理时延迟和吞吐怎么变 | [源码](./src/content/lectures/110-tp-in-inference.mdx) |
| [111 · MoE 推理与大规模专家并行](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/111/) | 为什么 MoE 推理的瓶颈常在网络 | [源码](./src/content/lectures/111-moe-inference-ep.mdx) |
| [112 · PD 分离](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/112/) | 为什么把 prefill 和 decode 拆到不同机器 | [源码](./src/content/lectures/112-pd-disaggregation.mdx) |
| [113 · KV Cache 传输与分层存储](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/113/) | 缓存怎么在机器之间、显存和内存之间流动 | [源码](./src/content/lectures/113-kv-transfer-tiered-storage.mdx) |
| [114 · 缓存感知路由与负载均衡](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/114/) | 请求该发给哪台机器 | [源码](./src/content/lectures/114-cache-aware-routing.mdx) |
| [115 · 超节点上的推理](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/115/) | 高带宽域对哪类负载收益最大 | [源码](./src/content/lectures/115-supernode-inference.mdx) |
| [116 · SLO 与容量规划](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/116/) | 给定流量和延迟要求，需要多少卡 | [源码](./src/content/lectures/116-slo-capacity-planning.mdx) |

| 第 15 篇 · 生产化部署与运维 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [117 · 服务化与流式输出](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/117/) | 推理引擎怎么变成高可用的线上 API 服务 | [源码](./src/content/lectures/117-serving-streaming.mdx) |
| [118 · 模型加载与冷启动](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/118/) | 几十 GB 权重怎么在几十秒内加载并就绪 | [源码](./src/content/lectures/118-model-loading-cold-start.mdx) |
| [119 · 监控指标与可观测性](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/119/) | 线上服务出问题时看哪些指标、怎么定位 | [源码](./src/content/lectures/119-observability-metrics.mdx) |
| [120 · 弹性伸缩](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/120/) | 流量波峰波谷时怎么自动扩缩容而不打穿 SLO | [源码](./src/content/lectures/120-autoscaling.mdx) |
| [121 · 故障恢复与灰度发布](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/121/) | 线上节点挂了、发新版本时怎么做到无感切换 | [源码](./src/content/lectures/121-failover-canary.mdx) |
| [122 · 成本账与硬件选型](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/122/) | 自建还是调 API，选 H100、H20 还是消费级卡 | [源码](./src/content/lectures/122-cost-hardware-selection.mdx) |

[↑ 返回课程目录](#课程目录)

### 第五章 推理引擎实践

| 第 16 篇 · 手写迷你推理引擎 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [123 · 一个推理引擎的组成](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/123/) | 从输入文字到输出文字，经过哪些模块 | [源码](./src/content/lectures/123-engine-overview.mdx) |
| [124 · 从权重文件到第一个 token](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/124/) | 不借助任何框架，自己写出 Qwen3 的前向 | [源码](./src/content/lectures/124-v0-forward.mdx) |
| [125 · KV Cache](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/125/) | 生成第 N 个 token 时，不再重算前面的 N − 1 个 | [源码](./src/content/lectures/125-v1-kv-cache.mdx) |
| [126 · Continuous Batching](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/126/) | 让多个请求共享一次前向，随到随走 | [源码](./src/content/lectures/126-v2-continuous-batching.mdx) |
| [127 · 分页 KV 管理](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/127/) | KV 按块按需分配，同样的显存放下更多请求 | [源码](./src/content/lectures/127-v3-paged-kv.mdx) |
| [128 · 前缀缓存](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/128/) | 相同的前缀只算一次 | [源码](./src/content/lectures/128-v3-prefix-cache.mdx) |
| [129 · 权重量化](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/129/) | 用四分之一的内存放下权重 | [源码](./src/content/lectures/129-v4-quantization.mdx) |
| [130 · 投机解码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/130/) | 一次前向验证多个 token | [源码](./src/content/lectures/130-v5-speculative.mdx) |
| [131 · 时间花在哪里](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/131/) | 和工业级引擎差在哪里 | [源码](./src/content/lectures/131-review.mdx) |

| 第 17 篇 · 解读 nano-vllm | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [132 · nano-vllm 的整体结构](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/132/) | 一个一千多行的引擎是怎么组织的 | [源码](./src/content/lectures/132-nano-vllm-overview.mdx) |
| [133 · nano-vllm 多做了什么](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/133/) | FlashAttention、CUDA Graph、张量并行怎么接进来 | [源码](./src/content/lectures/133-nano-vllm-gpu.mdx) |
| [134 · 动手改 nano-vllm](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/134/) | 把我们的投机解码移植过去 | [源码](./src/content/lectures/134-nano-vllm-spec.mdx) |

| 第 18 篇 · 主流推理引擎 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [135 · vLLM 的架构](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/135/) | 一个请求在 vLLM V1 里怎么走一圈 | [源码](./src/content/lectures/135-vllm-architecture.mdx) |
| [136 · vLLM 的分布式服务](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/136/) | 一条请求在多节点、多副本的 vLLM 里怎么走一圈 | [源码](./src/content/lectures/136-vllm-distributed-serving.mdx) |
| [137 · SGLang 的架构](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/137/) | RadixAttention、零开销调度、约束解码 | [源码](./src/content/lectures/137-sglang-architecture.mdx) |
| [138 · 其他引擎与规模化部署](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/138/) | TensorRT-LLM、LMDeploy、llama.cpp；大规模 EP 怎么落地 | [源码](./src/content/lectures/138-other-engines-at-scale.mdx) |
| [139 · 怎么读大型引擎的源码](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/139/) | 入口、定位、压测、贡献 | [源码](./src/content/lectures/139-reading-engine-source.mdx) |
| [140 · 主流引擎选型对比](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/140/) | vLLM、SGLang、TensorRT-LLM 怎么选，各自的核心优势与代价是什么 | [源码](./src/content/lectures/140-engine-selection-comparison.mdx) |

[↑ 返回课程目录](#课程目录)

### 第六章 芯片适配与调优

| 第 19 篇 · 适配原理：把模型跑通 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [141 · 换一块卡要重做什么](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/141/) | 从模型到芯片中间有哪几层，哪些能复用、哪些要重写 | [源码](./src/content/lectures/141-porting-overview.mdx) |
| [142 · 国产与 NVIDIA 硬件差异](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/142/) | GPGPU 和 NPU 两条路线的计算单元、线程组、片上存储有什么不同 | [源码](./src/content/lectures/142-accelerator-differences.mdx) |
| [143 · 编程模型与 CUDA 迁移](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/143/) | CUDA 代码哪些能自动迁、哪些必须手改 | [源码](./src/content/lectures/143-cuda-migration.mdx) |
| [144 · 框架怎么接入新硬件](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/144/) | PyTorch 怎么认识一块新卡，算子怎么分发、缺了怎么回退 | [源码](./src/content/lectures/144-framework-backend.mdx) |
| [145 · 图模式与编译](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/145/) | 为什么有的硬件更依赖整图下发，torch.compile 怎么接新后端 | [源码](./src/content/lectures/145-graph-mode-compile.mdx) |
| [146 · 精度对齐](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/146/) | 换卡后输出不一致怎么查 | [源码](./src/content/lectures/146-precision-alignment.mdx) |
| [147 · 算子缺口：盘点与自写](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/147/) | 一个模型要用哪些算子，缺了怎么办 | [源码](./src/content/lectures/147-operator-gap.mdx) |
| [148 · 实操 · 把 miniinfer 移植到非 CUDA](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/148/) | 在 Apple MPS 上真实走一遍移植 | [源码](./src/content/lectures/148-port-miniinfer.mdx) |

| 第 20 篇 · 调优原理：把模型跑快 | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [149 · 在新硬件上做性能分析](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/149/) | 厂商 profiler 的时间线怎么读，按什么顺序找瓶颈 | [源码](./src/content/lectures/149-profiling-new-hardware.mdx) |
| [150 · 矩阵乘法与注意力的适配](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/150/) | 矩阵单元的形状、对齐和数据排布怎么影响 kernel | [源码](./src/content/lectures/150-gemm-attention-adaptation.mdx) |
| [151 · 用 Triton 与厂商语言写 kernel](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/151/) | 同一个 kernel 在不同后端上怎么写 | [源码](./src/content/lectures/151-writing-kernels.mdx) |
| [152 · 低精度与量化的取舍](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/152/) | 硬件不原生支持某种精度时怎么办 | [源码](./src/content/lectures/152-low-precision-tradeoffs.mdx) |
| [153 · 集合通信库与多卡互联](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/153/) | NCCL 之外的通信库和拓扑怎么影响多卡 | [源码](./src/content/lectures/153-collective-libraries.mdx) |
| [154 · 推理引擎的硬件插件](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/154/) | 不改上游代码，怎么把一块新卡接进推理引擎 | [源码](./src/content/lectures/154-engine-hardware-plugin.mdx) |

| 第 21 篇 · 案例：海光 DCU | 本讲要解决的问题 | 讲义 |
| --- | --- | :---: |
| [155 · 海光 DCU 的软硬件栈](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/155/) | 用前两篇的框架拆开一块真实的国产卡 | [源码](./src/content/lectures/155-hygon-dcu-stack.mdx) |
| [156 · 从 CUDA 到 DCU：迁移与版本矩阵](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/156/) | HIP、PyTorch DCU 版和版本对应 | [源码](./src/content/lectures/156-cuda-to-dcu.mdx) |
| [157 · 读 vllm-plugin-das：平台与运行时补丁](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/157/) | 海光的 vLLM 插件是怎么组织的 | [源码](./src/content/lectures/157-reading-vllm-plugin-das.mdx) |
| [158 · DCU 上的矩阵乘：hipBLASLt 与小 M kernel](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/158/) | 为什么库选的分块不适合 decode，专用 kernel 怎么写 | [源码](./src/content/lectures/158-dcu-gemm-kernel.mdx) |
| [159 · DCU 上的注意力、量化与通信](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/159/) | 插件怎么选注意力后端、量化方法和通信方式 | [源码](./src/content/lectures/159-dcu-attention-quant-comm.mdx) |
| [160 · 模型上线 DCU 的完整清单](https://ai-infra-handbook.sunxiaohui2022.workers.dev/l/160/) | 从拿到卡到上线，每一步的验收标准 | [源码](./src/content/lectures/160-dcu-launch-checklist.mdx) |


[↑ 返回课程目录](#课程目录)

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
