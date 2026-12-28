---
layout: default
title: "Horizon Summary: 2026-12-28 (PT-BR)"
date: 2026-12-28
lang: "pt-BR"
---

{% raw %}
> From 27 items, 2 important content pieces were selected

---

**Technology Blog**
1. [A Arquitetura de Plugins do vLLM Ascend: Transição de Forks para Expansões Nativas](#item-tech-blog-1) ⭐️ 9.0/10
2. [Suporte do vLLM-Omni para o Modelo de Difusão MoE MAGI-2](#item-tech-blog-2) ⭐️ 8.0/10

---

## Technology Blog

<a id="item-tech-blog-1"></a>
### [A Arquitetura de Plugins do vLLM Ascend: Transição de Forks para Expansões Nativas](https://vllm.ai/blog/2026-12-28-vllm-ascend-hardware-plugin) ⭐️ 9.0/10

rss · vLLM Blog · Dec 28, 00:00

**「Contexto」** Manter forks dedicados de engines de inferência para hardware proprietário — como os NPUs Huawei Ascend — gera um débito de manutenção insustentável ao acompanhar as atualizações contínuas do vLLM. Para evitar a inclusão de ramificações condicionais espalhadas pelo núcleo da biblioteca, a equipe do vLLM Ascend precisava de uma arquitetura de plugin nativa e fora do repositório principal \(out-of-tree\) que preservasse o desempenho do hardware.

**「Solução」** O vLLM Ascend evoluiu para uma estrutura de extensores integrados que cobrem todo o ciclo de vida da execução. O gerenciador de runtime utiliza os pontos de entrada do Python para realizar a descoberta diferida da plataforma NPU sem criar contextos de dispositivo prematuros no processo da API. No nível de modelo e operadores, a biblioteca emprega o decorador \`@CustomOp.register\_oot\` para reorganizar pesos em formatos otimizados para o hardware \(\`FRACTAL\_NZ\`\) e utiliza o \`PluggableLayer\` para fundir blocos compostos como a atenção MLA sem modificar os arquivos originais. O gerenciamento de KV cache foi estendido com o \`AscendKVCacheConfigBuilder\` e descritores heterogêneos para suportar arranjos de memória específicos e tipos de dados customizados. Para execução em grafo estático, o \`BreakableACLGraphWrapper\` permite a captura sem compilação prévia, atualizando parâmetros em tempo de execução via \`UpdatableGraph\`. Além disso, a estabilidade com o vLLM upstream é mantida por meio de análise estática de AST no CI e testes automatizados de dupla linha de base.

**「Conclusão」** O projeto demonstra que pontos de extensão bem projetados e contratos comportamentais claros permitem suportar aceleradores de hardware especializados com desempenho nativo, eliminando a necessidade de manter forks defasados do código principal.

**Tags**: `#vLLM`, `#Plugin Architecture`, `#LLM Serving`, `#Ascend NPU`, `#Python Engineering`

---

<a id="item-tech-blog-2"></a>
### [Suporte do vLLM-Omni para o Modelo de Difusão MoE MAGI-2](https://vllm.ai/blog/2026-12-29-magi2-day0) ⭐️ 8.0/10

rss · vLLM Blog · Dec 29, 00:00

**「Contexto」** Executar a inferência do MAGI-2 — um modelo de difusão de 482 bilhões de parâmetros para geração conjunta de vídeo e áudio estéreo — exige processar sequências com mais de 220 mil tokens e gerenciar 463,86 bilhões de parâmetros em especialistas MoE roteados.

**「Solução」** Para viabilizar o modelo, o vLLM-Omni combinou o paralelismo de sequência Ulysses de 8 vias com o particionamento das cabeças de roteamento, restringindo a comunicação all-to-all a vetores de 512 elementos por cabeça. A equipe integrou o FlashInfer com quantização MXFP8 e NVFP4 nos especialistas roteados, reduzindo o pico de memória por GPU de 173,42 GiB para 89,41 GiB em oito GPUs B300 sem comprometer o tempo de geração. Para acelerar a atenção densa, o mecanismo Sol-Attn resumiu interações entre blocos de vídeo enquanto manteve a atenção densa para áudio e texto, alcançando um ganho de velocidade de até 3,55× nos kernels de atenção. Adicionalmente, o descarregamento distribuído por camadas \(DLO\) sobrepôs a transferência de pesos a partir da memória host com a computação na GPU, ocultando até 99% da latência de cópia durante os passos de amostragem.

**「Conclusão」** A combinação de paralelismo de especialistas, quantização de baixa precisão no FlashInfer e sobreposição de pré-busca demonstra como servir eficientemente modelos de difusão MoE de grande escala mantendo o consumo de memória sob controle.

**Tags**: `#Mixture of Experts`, `#Diffusion Models`, `#GPU Optimization`, `#Model Parallelism`, `#Model Quantization`

---
{% endraw %}
