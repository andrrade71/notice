---
layout: default
title: "Horizon Summary: 2026-12-31 (PT-BR)"
date: 2026-12-31
lang: "pt-BR"
---

{% raw %}
> From 22 items, 11 important content pieces were selected

---

**Technology News**
1. [Transições de Algoritmos Criptográficos e Cronogramas Pós-Quânticos](#item-tech-news-1) ⭐️ 9.0/10
2. [Aplicativo para Desktop do ChatGPT Envia Código Local Apesar de Configurações de Privacidade](#item-tech-news-2) ⭐️ 8.0/10
3. [Relatos apontam envio de dados e histórico do Claude para rastreador de fraudes](#item-tech-news-3) ⭐️ 8.0/10
4. [Brendan Gregg Publica Orientações sobre Prompts para Engenharia de Desempenho](#item-tech-news-4) ⭐️ 8.0/10
5. [opendatalab/MinerU: Ferramenta open-source para conversão de documentos em formato estruturado](#item-tech-news-5) ⭐️ 7.0/10
6. [Firecrawl atinge mais de 227 mil estrelas no GitHub como infraestrutura para IA](#item-tech-news-6) ⭐️ 7.0/10
7. [shinyobjectz/raea: Motor de renderização TypeScript para gráficos e IA](#item-tech-news-7) ⭐️ 7.0/10
8. [ByteDance lança o deer-flow, um harness de SuperAgent de longo horizonte](#item-tech-news-8) ⭐️ 7.0/10
9. [physicsdolphin/nv-uefi-unlocker: desbloqueador UEFI para GPUs NVIDIA](#item-tech-news-9) ⭐️ 7.0/10
10. [Repositório OpenBMB/MiniCPM-o ganha destaque no GitHub](#item-tech-news-10) ⭐️ 7.0/10
11. [A coleta de metadados do WhatsApp e seu impacto na criptografia](#item-tech-news-11) ⭐️ 7.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [Transições de Algoritmos Criptográficos e Cronogramas Pós-Quânticos](https://csrc.nist.gov/projects/crypto-transitions) ⭐️ 9.0/10

A NIST e a NSA detalharam cronogramas agressivos para a transição de algoritmos criptográficos legados em direção à criptografia pós-quântica. As diretrizes estabelecem a descontinuação de curvas de campo primo menores que 384 bits e algoritmos como Ed25519, direcionando organizações a adotarem padrões como ML-KEM e ML-DSA.

hackernews · jacobedawson · Dec 30, 22:47 · [Discussion](https://news.ycombinator.com/item?id=51125724)

**「Contexto」** A criptografia tradicional baseada em curvas elípticas e fatoração de primos está ameaçada pelo avanço potencial de computadores quânticos viáveis, o que motivou agências de normalização a criarem novos padrões resistentes a ataques quânticos.

**「Discussão da Comunidade」** Comentaristas debateram a praticidade dos prazos rigorosos estabelecidos pela NSA e NIST, com alguns optando temporariamente por chaves RSA maiores enquanto os algoritmos pós-quânticos mais novos ganham maturidade, enquanto outros observaram que o cronograma deixa pouco tempo para migrações complexas.

**Tags**: `#cryptography`, `#post-quantum`, `#security`, `#nist`, `#nsa`

---

<a id="item-tech-news-2"></a>
### [Aplicativo para Desktop do ChatGPT Envia Código Local Apesar de Configurações de Privacidade](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass) ⭐️ 8.0/10

Uma análise do aplicativo desktop do ChatGPT revelou que a ferramenta está realizando o envio de alterações de código local mesmo quando as chaves de privacidade para desativar treinamento e análises estão desligadas. A falha gera preocupações significativas de segurança e privacidade para os desenvolvedores que utilizam a aplicação.

hackernews · ff00rr · Dec 31, 15:01 · [Discussion](https://news.ycombinator.com/item?id=51133672)

**「Contexto」** Aplicativos de inteligência artificial para desktop muitas vezes rodam sobre frameworks pesados baseados em web, o que dificulta a auditoria transparente do tráfego de rede em comparação com ferramentas de linha de comando \(CLI\).

**「Impacto」** Desenvolvedores que utilizam o aplicativo para desktop do ChatGPT correm o risco de ter dados e código-fonte locais enviados para os servidores da OpenAI de forma indesejada. Como medida de cautela, usuários preocupados com a privacidade do código devem evitar o uso do aplicativo de desktop até que uma correção oficial seja lançada.

**「Discussão da Comunidade」** Comentaristas discutiram se o comportamento afeta apenas projetos monitorados pelo Git e questionaram a segurança comparativa de aplicativos de linha de comando. Alguns usuários também expressaram o desejo por soluções de IA executadas inteiramente de forma local.

**Tags**: `#privacy`, `#ai-assistants`, `#security`, `#software-engineering`

---

<a id="item-tech-news-3"></a>
### [Relatos apontam envio de dados e histórico do Claude para rastreador de fraudes](https://github.com/DavidBellamy/claude-sift-beacon-evidence) ⭐️ 8.0/10

Relatos indicam que o Claude estaria transmitindo impressões digitais de hardware de Macs e títulos em texto plano de conversas privadas, incluindo consultas de saúde, para um serviço terceirizado de rastreamento de fraudes \(Sift Science\) por meio de um domínio mascarado pela Anthropic \(s-cdn.anthropic.com\). A descoberta gerou forte repercussão técnica e levantou preocupações imediatas sobre privacidade de dados e telemetria na plataforma.

hackernews · jacquesm · Dec 31, 08:50 · [Discussion](https://news.ycombinator.com/item?id=51130170)

**「Contexto」** Ferramentas de IA e aplicativos de desktop frequentemente coletam dados de telemetria para diagnóstico ou segurança, mas a transmissão de informações sensíveis de usuários a terceiros sem aviso prévio costuma violar expectativas de confidencialidade.

**「Impacto」** Usuários preocupados com privacidade passam a questionar a segurança e o escopo exato dos dados coletados em segundo plano por assistentes de IA, gerando desconfiança sobre políticas de telemetria e o uso de ferramentas de mitigação de fraudes.

**「Discussão da Comunidade」** Comentaristas expressaram indignação com a coleta de títulos de conversas privadas e impressões digitais de hardware, com um usuário relatando ter encontrado centenas de solicitações em cache local enviadas ao rastreador sob um domínio da Anthropic. Outro participante com experiência na Sift apontou que esse tipo de ferramenta costuma ser utilizado para definir limites de risco e exigir etapas adicionais de autenticação, como verificação de dois fatores.

**Tags**: `#Privacy`, `#Artificial Intelligence`, `#Security`, `#Telemetry`, `#Anthropic`

---

<a id="item-tech-news-4"></a>
### [Brendan Gregg Publica Orientações sobre Prompts para Engenharia de Desempenho](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html) ⭐️ 8.0/10

O especialista em desempenho Brendan Gregg publicou um artigo abordando técnicas e estratégias para utilizar grandes modelos de linguagem \(LLMs\) em tarefas de engenharia de desempenho e otimização de software. O material detalha como estructurar comandos para que agentes de IA auxiliem de forma eficiente na análise de perfil de código, interpretação de dados e identificação de melhorias. A iniciativa busca tornar a automação de otimizações mais direta para desenvolvedores que lidam com análise de sistemas.

hackernews · mfrw · Dec 31, 12:15 · [Discussion](https://news.ycombinator.com/item?id=51131787)

**「Contexto」** Brendan Gregg é amplamente reconhecido na indústria por seus trabalhos pioneiros em engenharia de desempenho, ferramentas de rastreamento como eBPF, perfis de CPU e gráficos de chama \(flame graphs\). Recentemente, seu foco tem se voltado para a interseção entre essas práticas tradicionais de observabilidade e as capacidades de automação de ferramentas de IA na OpenAI.

**「Discussão da Comunidade」** Participantes da comunidade ponderaram que pedir para LLMs analisarem códigos nativos rápidos sem dados contextuais precisos produz resultados fracos, sendo mais eficaz direcionar os agentes para tarefas de refatoração ou fornecer dados brutos de ferramentas especializadas de observabilidade. Outros relataram sucesso ao solicitar perfis de CPU diretamente, embora tenham observado que abordagens cirúrgicas e direcionadas superam comandos genéricos.

<details><summary>References</summary>
<ul>
<li><a href="https://sozai.app/transcript/performance-tools-prompts-brendan-gregg-openai/">Performance Tools and Prompts - Brendan Gregg , OpenAI... | SozAI</a></li>

</ul>
</details>

**Tags**: `#Performance Engineering`, `#Artificial Intelligence`, `#Software Optimization`, `#Developer Tools`

---

<a id="item-tech-news-5"></a>
### [opendatalab/MinerU: Ferramenta open-source para conversão de documentos em formato estruturado](https://github.com/opendatalab/MinerU) ⭐️ 7.0/10

O MinerU é uma ferramenta open-source em Python que converte documentos complexos, como arquivos PDF e documentos do Office, em formatos estruturados em markdown e JSON, preparando-os para fluxos de trabalho de agentes e modelos de linguagem \(LLMs\). O repositório atingiu mais de 90.300 estrelas totais no GitHub, acumulando centenas de novas marcações em um único dia. A solução visa facilitar o processamento e a extração de dados de fontes não estruturadas para aplicações de inteligência artificial e aprendizado de máquina.

github · opendatalab · Dec 31, 17:09

**「Contexto」** Modelos de linguagem de grande escala exigem dados limpos e bem estruturados para ingestão e recuperação em fluxos de trabalho de IA, tornando a conversão precisa de PDFs e arquivos de escritório um pré-requisito crítico para automações baseadas em agentes.

**Tags**: `#artificial intelligence`, `#open source`, `#machine learning`, `#data processing`, `#python`

---

<a id="item-tech-news-6"></a>
### [Firecrawl atinge mais de 227 mil estrelas no GitHub como infraestrutura para IA](https://github.com/firecrawl/firecrawl) ⭐️ 7.0/10

O repositório open-source firecrawl/firecrawl alcançou 227.112 estrelas totais no GitHub, com um ganho de 1.192 estrelas em um único dia. Desenvolvido em TypeScript, o projeto atua como infraestrutura de conhecimento para conectar agentes de inteligência artificial à web. A ferramenta é descrita pelos mantenedores como um meio para tornar agentes mais inteligentes ao integrá-los a dados da internet.

github · firecrawl · Dec 31, 17:09

**「Contexto」** Agentes de inteligência artificial dependem de dados externos atualizados e estruturados para interagir com sistemas e recuperar informações da internet que não estavam presentes em seus conjuntos de treinamento originais. Projetos de extração e conversão de conteúdo web buscam preencher essa lacuna, transformando páginas em formatos compatíveis com modelos de linguagem.

**Tags**: `#artificial intelligence`, `#open source`, `#typescript`, `#agents`, `#web scraping`

---

<a id="item-tech-news-7"></a>
### [shinyobjectz/raea: Motor de renderização TypeScript para gráficos e IA](https://github.com/shinyobjectz/raea) ⭐️ 7.0/10

O repositório open source shinyobjectz/raea apresenta o Raea \(Render Anything Engine\), um motor de renderização em TypeScript que gera vídeos, gráficos em movimento, cenas 3D e jogos a partir de comandos de IA. A ferramenta utiliza Solid e Three.js para renderização local baseada em GPU e possui compatibilidade declarada com os sistemas operacionais macOS, Linux e Windows. O projeto ganhou tração significativa na comunidade do GitHub, acumulando mais de 9.200 estrelas totais.

github · shinyobjectz · Dec 31, 17:09

**「Contexto」** Tradicionalmente, a geração e renderização de mídias complexas, como cenas 3D e jogos orientados por inteligência artificial, dependem de infraestruturas em nuvem pesadas ou de pipelines de desenvolvimento especializados em linguagens como C++ ou Python. A combinação de tecnologias web como TypeScript, Three.js e Solid para processamento gráfico local busca aproximar essas capacidades do ecossistema de desenvolvimento frontend e de hardware de consumo.

**「Impacto」** Desenvolvedores interessados em computação gráfica e inteligência artificial podem adotar o Raea para prototipar e automatizar a criação de mídias interativas e vídeos diretamente em seus próprios hardwares locais usando tecnologias web padrão.

**Tags**: `#artificial intelligence`, `#typescript`, `#computer graphics`, `#three.js`, `#open source`

---

<a id="item-tech-news-8"></a>
### [ByteDance lança o deer-flow, um harness de SuperAgent de longo horizonte](https://github.com/bytedance/deer-flow) ⭐️ 7.0/10

A ByteDance lançou o deer-flow, um harness de SuperAgent de longo horizonte de código aberto construído em Python para executar tarefas complexas de várias etapas que levam minutos ou horas. O sistema utiliza sandboxes, memórias, ferramentas, habilidades, subagentes e um gateway de mensagens para lidar com trabalhos nas áreas de pesquisa, codificação e criação. A ferramenta acumulou 88.131 estrelas no GitHub, com um ganho de 403 estrelas em um único dia.

github · bytedance · Dec 31, 17:09

**「Contexto」** Harnesses de agentes e estruturas de longo horizonte são projetados para manter o contexto, planejar e executar fluxos de trabalho autônomos estendidos que exigem o uso iterativo de ferramentas e o gerenciamento de subtarefas em ambientes isolados.

**「Impacto」** Desenvolvedores e pesquisadores de inteligência artificial podem adotar a estrutura para automatizar fluxos de trabalho de engenharia de software e pesquisa que exigem execução autônoma prolongada.

**Tags**: `#artificial intelligence`, `#machine learning`, `#open source`, `#software engineering`, `#agents`

---

<a id="item-tech-news-9"></a>
### [physicsdolphin/nv-uefi-unlocker: desbloqueador UEFI para GPUs NVIDIA](https://github.com/physicsdolphin/nv-uefi-unlocker) ⭐️ 7.0/10

O repositório physicsdolphin/nv-uefi-unlocker no GitHub disponibiliza uma ferramenta em Rust para desbloqueio UEFI pré-driver de GPUs NVIDIA, suportando Windows, Linux, Hackintosh e sistemas com inicialização EFI. A ferramenta utiliza uma cadeia de exploits de firmware, incluindo SEC2 scrubber, FWSEC/WPR2, um Booter assinado e um payload falcgen de ataque PLM arbitrário. O funcionamento foi verificado na maioria das séries RTX 20, 30, 40 e GTX 16.

github · physicsdolphin · Dec 31, 17:09

**「Contexto」** O firmware de GPUs NVIDIA modernas restringe o acesso de baixo nível e recursos avançados em nível de UEFI antes do carregamento do driver do sistema operacional. Ferramentas de engenharia reversa de hardware buscam burlar essas proteções para habilitar recursos como Resizable BAR e controle de GPC/TPC.

**「Impacto」** Usuários e entusiastas de hardware que aplicarem o desbloqueador em GPUs NVIDIA compatíveis correm riscos de instabilidade do sistema ou falhas de firmware devido à execução de payloads arbitrários em nível de UEFI.

**Tags**: `#hardware`, `#reverse-engineering`, `#rust`, `#gpu`, `#uefi`

---

<a id="item-tech-news-10"></a>
### [Repositório OpenBMB/MiniCPM-o ganha destaque no GitHub](https://github.com/OpenBMB/MiniCPM-o) ⭐️ 7.0/10

O repositório OpenBMB/MiniCPM-o alcançou 27.944 estrelas totais com um acréscimo de 208 estrelas diárias no GitHub. O projeto open-source em Python oferece um modelo multimodal capaz de processar visão, áudio, fala, pensamento e ação. A ferramenta integra essas modalidades diretamente em um único sistema de inteligência artificial.

github · OpenBMB · Dec 31, 17:09

**「Contexto」** Modelos multimodais tradicionais frequentemente exigem arquiteturas separadas para processar texto, imagens e áudio. O desenvolvimento de abordagens unificadas busca integrar percepção sensorial e capacidade de raciocínio em tempo real em um único arcabouço.

**「Impacto」** Desenvolvedores e pesquisadores que buscam alternativas abertas para aplicações de inteligência artificial em tempo real ganham acesso a um modelo multimodal integrando visão, áudio e ação em um único repositório Python.

**Tags**: `#artificial intelligence`, `#machine learning`, `#open source`, `#multimodal models`, `#python`

---

<a id="item-tech-news-11"></a>
### [A coleta de metadados do WhatsApp e seu impacto na criptografia](https://symbolic.software/blog/2026-12-30-whatsapp/) ⭐️ 7.0/10

Uma análise técnica detalha como as práticas de coleta de metadados do WhatsApp afetam a privacidade dos usuários, apesar do uso de criptografia ponta a ponta. A pesquisa aponta que, embora o conteúdo das mensagens permaneça protegido, a quantidade de dados complementares coletados apresenta riscos significativos para indivíduos com perfis sensíveis. Os autores observam que a criptografia ponta a ponta em si não foi comprometida pela plataforma.

hackernews · rzk · Dec 31, 06:05 · [Discussion](https://news.ycombinator.com/item?id=51129195)

**「Contexto」** A criptografia ponta a ponta garante que apenas o remetente e o destinatário possam ler o conteúdo das mensagens trocadas, mas o tráfego de rede e os metadados associados — como quem fala com quem, quando e com que frequência — muitas vezes permanecem visíveis ou armazenados pelos provedores de serviços.

**「Impacto」** Usuários que dependem do sigilo absoluto de suas interações, como jornalistas e ativistas, continuam vulneráveis à vigilância por meio de metadados, mesmo quando utilizam aplicativos com criptografia ponta a ponta.

**「Discussão da Comunidade」** Comentaristas debateram que a dependência de clientes proprietários dificulta a auditoria completa da segurança prometida. Além disso, participantes apontaram que pressões governamentais e leis de acesso legal em jurisdições como Canadá e União Europeia frequentemente incentivam a ampliação da retenção de metadados.

**Tags**: `#security`, `#privacy`, `#encryption`, `#whatsapp`, `#metadata`

---
{% endraw %}
