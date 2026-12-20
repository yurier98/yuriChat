---
slug: arquitectura-multiagente-factibilidad
locale: pt
title: "Arquitetura Multiagente para a Viabilidade de Projetos: Projeto de um Sistema de Agentes Inteligentes com Orquestrador"
description: Proposta acadêmica e de engenharia para um sistema multiagente em que agentes especializados e um orquestrador central garantem rigor e rastreabilidade.
readingTime: 9
publishedAt: 2026/09/12
tags:
  - ia
  - agentes
  - arquitetura
  - gestão-de-projetos
---

# Arquitetura Multiagente para a Viabilidade de Projetos

## Resumo

Avaliar a viabilidade de um projeto exige integrar informações heterogêneas —técnicas, financeiras, de mercado, legais e operacionais— que raramente estão em uma única fonte. Este artigo propõe uma arquitetura de sistema multiagente (MAS) em que um **orquestrador central** coordena um conjunto de **agentes inteligentes especializados**, cada um dotado de *skills* e *tools* próprias, para produzir um parecer de viabilidade estruturado, rastreável e auditável. A proposta combina fundamentos da teoria de agentes e sistemas multiagente com considerações concretas de engenharia de software: contratos de interface, gestão de contexto, avaliação de resultados, controle de custos e extensibilidade por domínio de projeto. Discutem-se o desenho do orquestrador, o catálogo de agentes base, o mecanismo de adaptação conforme o tipo de projeto, métricas de avaliação e limitações conhecidas.

**Palavras-chave:** sistemas multiagente, agentes inteligentes, LLM, viabilidade de projetos, orquestração, engenharia de software.

## 1. Introdução

A viabilidade de um projeto é um problema de decisão multidimensional. Não basta saber se uma ideia é tecnicamente construível; é preciso estimar custos e retornos, validar a demanda, verificar restrições regulatórias, dimensionar recursos operacionais e antecipar riscos. Cada dimensão tem seus próprios métodos, fontes de dados e critérios de aceitação. Na prática, essa análise é executada por uma equipe multidisciplinar que reúne especialistas de diferentes áreas —engenharia, finanças, mercado, jurídico— e depois sintetiza as conclusões em uma recomendação.

Os sistemas multiagente baseados em grandes modelos de linguagem (LLM) oferecem uma analogia natural com esse processo: em vez de um único modelo tentando responder "tudo sobre o projeto", o trabalho é distribuído entre agentes especializados, cada um responsável por uma dimensão, sob a supervisão de um coordenador. Essa separação não é apenas organizacional; é uma decisão de arquitetura que melhora a **modularidade**, a **rastreabilidade** e a **capacidade de adaptação** a diferentes tipos de projeto.

Este artigo apresenta o desenho de uma arquitetura desse tipo. A seção 2 introduz os fundamentos de agentes e sistemas multiagente. A seção 3 modela a viabilidade como um problema distribuível. A seção 4 detalha a arquitetura proposta: orquestrador, catálogo de agentes e contrato comum. A seção 5 explica o mecanismo de adaptação por domínio. A seção 6 aborda as considerações de engenharia. A seção 7 propõe métricas de avaliação e a seção 8 encerra com limitações e trabalhos futuros.

## 2. Fundamentos: de um agente a um sistema multiagente

### 2.1 O agente como unidade de capacidade

Um **agente inteligente** é um sistema autônomo que percebe seu ambiente, raciocina sobre um objetivo e executa ações para alcançá-lo. No contexto dos LLM, um agente combina:

- um **modelo de raciocínio** (o LLM) que decide o que fazer,
- um conjunto de **tools** —capacidades externas invocáveis como APIs, buscadores, calculadoras, execução de código ou acesso a bancos de dados—,
- um **laço de controle** que alterna pensamento, ação e observação (o padrão *Thought–Action–Observation*, popularizado pelo ReAct), e
- **memória** para reter contexto dentro de uma tarefa ou entre tarefas.

A distinção entre *skill* e *tool* é relevante para este desenho. Uma **tool** é uma primitiva de execução: "consultar API", "executar script", "buscar na web". Um **skill** é uma capacidade composta e reutilizável: um procedimento que pode combinar várias tools e incluir heurísticas, formatos de saída e critérios de qualidade. Se a tool é o músculo, o skill é o procedimento treinado que sabe quando e como usar cada músculo.

### 2.2 O sistema multiagente

Um **sistema multiagente** organiza vários agentes que colaboram para resolver um problema que excede a capacidade de um só. Os MAS são estudados há décadas na inteligência artificial distribuída, com conceitos como **papéis**, **protocolos de comunicação**, **organização** e **resolução de conflitos** (Wooldridge, 2009). Os MAS modernos baseados em LLM levam esses conceitos para o software: cada agente encapsula um especialista, e a coordenação é resolvida por mensagens estruturadas ou por um agente supervisor.

O valor do MAS frente ao agente único é triplo:

1. **Especialização**: cada agente é treinado e configurado para um domínio, com vocabulário, tools e critérios próprios.
2. **Paralelismo**: dimensões independentes são analisadas simultaneamente.
3. **Auditoria**: cada contribuição vem de um componente identificável, o que facilita revisar, corrigir e responsabilizar.

## 3. A viabilidade como problema distribuível

Uma análise de viabilidade pode ser decomposta em dimensões semi-independentes. Essa decomposição é a chave que permite a abordagem multiagente.

| Dimensão | Pergunta central | Métodos e fontes típicas |
|---|---|---|
| Técnica | É possível construir/implementar com a tecnologia disponível? | Engenharia, protótipos, benchmarking, especialistas |
| Econômico-financeira | É rentável? Qual é o CAPEX/OPEX, o retorno e o investimento? | Modelos financeiros, fluxos de caixa, VPL, TIR, orçamentos |
| Mercado | Existe demanda suficiente e sustentável? | Pesquisa de mercado, análise da concorrência, enquetes |
| Legal/regulatória | Cumpre o marco normativo aplicável? | Legislação, licenças, contratos, compliance |
| Operacional | A organização consegue executar e operar? | Capacidade da equipe, processos, logística, fornecedores |
| Temporal | É viável no prazo e com os marcos exigidos? | Cronogramas, dependências, análise de caminho crítico |
| Risco | O que pode falhar e com qual impacto? | Matrizes de risco, análise de sensibilidade, cenários |

Cada dimensão é relativamente autônoma em sua análise, mas suas conclusões **interagem**: um risco técnico alto pode tornar inviável uma rentabilidade aparentemente atraente. Essa interação é responsabilidade do orquestrador, que sintetiza os achados parciais em um parecer integrado.

## 4. A arquitetura proposta

### 4.1 Visão geral

A arquitetura segue um padrão **orquestrador-trabalhadores** (também conhecido como *supervisor pattern* na engenharia de agentes).

```
                     ┌─────────────────────────────────────────────┐
                     │                ORQUESTRADOR                 │
                     │ Planejamento · Roteamento · Síntese · QA    │
                     │ Memória compartilhada · Orçamento · Traço   │
                     └──────┬──────┬──────┬──────┬──────┬──────────┘
                            │      │      │      │      │
              ┌─────────────┘      │      │      │      └─────────────┐
              │                    │      │      │                    │
       ┌──────▼──────┐     ┌───────▼────┐ ┌──▼───────┐        ┌──────▼──────┐
       │  AGENTE      │     │  AGENTE     │ │  AGENTE  │  ...   │  AGENTE     │
       │  TÉCNICO     │     │ FINANCEIRO  │ │ MERCADO  │        │  RISCOS     │
       │ skills+tools │     │ skills+tools│ │ skills+  │        │ skills+tools│
       └──────┬──────┘     └───────┬────┘ │ tools    │        └──────┬──────┘
              │                    │      └──────────┘               │
        ┌─────▼──────────┐  ┌──────▼──────────┐            ┌─────────▼────────┐
        │ tools: calc,   │  │ tools: fin API, │            │ tools: web,     │
        │ sim, repo, docs│  │ sheet, fx rates │            │ db, reports     │
        └────────────────┘  └─────────────────┘            └──────────────────┘
```

O fluxo geral é:

1. O **orquestrador** recebe a solicitação de viabilidade e a descrição do projeto.
2. **Planeja**: decompõe o problema em dimensões, identifica quais agentes são necessários conforme o tipo de projeto e define a ordem e as dependências.
3. **Roteia** os subproblemas para os agentes correspondentes, entregando contexto suficiente e requisitos de saída.
4. Os agentes **executam** a análise usando seus skills e tools, e devolvem resultados estruturados com evidências.
5. O orquestrador **sintetiza**, detecta conflitos entre dimensões, pede esclarecimentos quando necessário e produz o parecer final com recomendação, riscos e plano de ação.

### 4.2 O orquestrador: o cérebro coordenador

O orquestrador não é mais um agente; é o componente que garante **rigor e consistência**. Suas responsabilidades:

- **Planejamento de tarefas**: decompor a análise e decidir o grafo de dependências entre agentes.
- **Gestão de contexto**: construir o "dossiê do projeto" —objetivos, restrições, dados disponíveis— e repassá-lo seletivamente a cada agente para evitar contaminação e ruído.
- **Controle de qualidade**: validar que cada agente devolva o prometido, com evidências e dentro dos critérios mínimos; rejeitar saídas incompletas ou sem sustentação.
- **Resolução de conflitos**: quando duas dimensões chegam a conclusões incompatíveis (por exemplo, viabilidade técnica alta, mas prazo impossível), o orquestrador identifica o conflito e decide se pode resolvê-lo com informação adicional ou se deve escalá-lo para o usuário.
- **Orçamento e limites**: controlar o consumo de tokens, o tempo e as chamadas a tools; interromper ramos improdutivos.
- **Rastreabilidade**: registrar o raciocínio, as fontes e as decisões de cada agente para gerar um relatório auditável.

O orquestrador mantém uma **memória de sessão** com os resultados parciais, o que lhe permite iterar: pedir a um agente financeiro que recalcule sob um novo cenário definido pelo agente de riscos.

### 4.3 O contrato comum de agente

Para que o orquestrador possa coordenar agentes intercambiáveis e configuráveis, cada agente deve expor um **contrato de interface** uniforme. Esse contrato é a decisão de arquitetura que torna possível a extensibilidade:

- **Entrada**: descrição do subproblema, contexto do projeto, restrições, formato de saída esperado, orçamento computacional.
- **Saída**: JSON estruturado com achados, evidências (fontes, cálculos), nível de confiança, premissas, incertezas e dados para o orquestrador.
- **Metadados**: identidade do agente, versão, skills/tools disponíveis, tempo e custo consumidos.

Com esse contrato, o orquestrador não precisa conhecer os detalhes internos de cada agente; basta saber quais capacidades ele declara. Isso é análogo ao princípio de projeto por contrato (Meyer, 1992) aplicado a sistemas de agentes.

### 4.4 Catálogo de agentes base

O sistema nasce com um catálogo de agentes base, um por dimensão de viabilidade. Cada agente é configurado com um **perfil** (papel, critérios, estilo de análise) e um conjunto de **skills e tools** próprias:

| Agente | Skills | Tools típicas |
|---|---|---|
| Técnico | Avaliação de maturidade tecnológica, benchmarking de soluções, estimativa de esforço | Repositórios de código, simuladores, documentação técnica, calculadoras de estimativa |
| Financeiro | Modelagem de fluxos de caixa, cálculo de VPL/TIR, análise de sensibilidade | Planilhas, APIs financeiras, taxas de câmbio, taxas de desconto |
| Mercado | Segmentação, análise da concorrência, estimativa de demanda | Mecanismos de busca, bases de dados de mercado, APIs de pesquisas |
| Jurídico | Verificação normativa, identificação de licenças e riscos de compliance | Bases jurídicas, órgãos reguladores, bases de contratos |
| Operacional | Análise de capacidade, dependências logísticas, plano de recursos | Sistemas de planejamento, catálogos de fornecedores |
| Temporal | Construção de cronogramas, caminho crítico, análise de marcos | Ferramentas de Gantt, algoritmos de scheduling |
| Riscos | Identificação de riscos, matriz de probabilidade-impacto, cenários | Bases de incidentes, simulações de Monte Carlo, árvores de decisão |

Um aspecto essencial é que os agentes **não precisam compartilhar o mesmo LLM subjacente**. A arquitetura permite atribuir modelos diferentes conforme a exigência de cada tarefa: um modelo rápido e econômico para tarefas mecânicas, um modelo de alto raciocínio para síntese e julgamento. Essa decisão tem impacto direto em custo e latência, e é discutida na seção 6.

## 5. Extensibilidade: adaptar os agentes ao tipo de projeto

A viabilidade de uma planta industrial, de uma aplicação de software ou de um investimento imobiliário não compartilha os mesmos critérios. A arquitetura trata essa variabilidade por meio da **configuração de agentes por domínio**, e não pela criação de sistemas completamente diferentes.

### 5.1 Mecanismo de adaptação

O processo de adaptação tem três níveis:

1. **Seleção**: o orquestrador escolhe quais agentes do catálogo participam e quais ficam de fora. Um projeto de software talvez não precise de um agente de licenças de construção; um de infraestrutura, sim.
2. **Configuração**: cada agente recebe um *perfil de domínio* —critérios de avaliação, limiares, fontes autorizadas, restrições regulatórias locais— sem mudar sua interface nem sua lógica de coordenação. Isso equivale a injetar conhecimento de contexto no prompt do agente ou na configuração de seus skills.
3. **Extensão**: quando o catálogo não cobre um domínio, **cria-se um novo agente** ou adicionam-se skills/tools a um existente. O contrato comum garante que o novo componente se integre sem tocar no orquestrador.

### 5.2 Exemplo de perfis por tipo de projeto

| Tipo de projeto | Agentes ativos | Ajustes de domínio |
|---|---|---|
| Construção/Infraestrutura | Técnico, Financeiro, Jurídico, Temporal, Riscos | Normas locais de construção, licenças, cronogramas de obra, códigos técnicos |
| Software/Produto digital | Técnico, Mercado, Financeiro, Operacional, Riscos | Stack tecnológica, métricas de adoção, custos de infraestrutura, dívida técnica |
| Investimento/Financeiro | Financeiro, Mercado, Jurídico, Riscos | Instrumentos, taxas, horizonte de investimento, marco regulatório financeiro |
| Industrial/Manufatura | Técnico, Operacional, Financeiro, Jurídico, Temporal, Riscos | Linhas de produção, cadeia de suprimentos, normas de segurança, capacidade instalada |
| Empreendedorismo/Novo negócio | Mercado, Financeiro, Operacional, Riscos | Validação de demanda, modelo de receita, equipe fundadora, escalabilidade |

A tabela mostra que a **mudança entre domínios é principalmente uma questão de configuração**: o orquestrador e o contrato de agentes permanecem estáveis, enquanto o perfil e a seleção de agentes variam. Essa é a propriedade que torna o sistema sustentável ao longo do tempo.

## 6. Considerações de engenharia

Um desenho academicamente elegante falha em produção se ignora as restrições da engenharia real. Estas são as considerações críticas.

### 6.1 Gestão de contexto e memória

Os LLM têm janelas de contexto limitadas. A arquitetura deve evitar dois extremos: dar a cada agente todo o contexto (ruído, custo, risco de confusão) ou dar muito pouco (análise superficial). O orquestrador deve implementar uma **política de contexto seletivo**: um dossiê canônico do projeto, resumos comprimidos por dimensão e recuperação de informações específicas sob demanda.

### 6.2 Mitigação de alucinações

A viabilidade alimenta decisões de investimento; um número inventado pode ter consequências reais. Mitigações obrigatórias:

- **Evidência obrigatória**: todo achado quantitativo deve citar sua fonte ou seu método de cálculo.
- **Validação de dados**: os cálculos financeiros devem ser executados com tools reais (planilhas, APIs), não estimados pelo modelo.
- **Revisão cruzada**: o orquestrador ou um agente revisor verifica a consistência interna e detecta valores fora da faixa plausível.
- **Declaração de incerteza**: os agentes devem informar seu nível de confiança e as premissas por trás de cada conclusão.

### 6.3 Custos, latência e orçamentos

Cada turno de raciocínio e cada chamada a uma tool consome recursos. O orquestrador deve:

- definir **orçamentos computacionais** por análise (máximo de tokens, número de iterações),
- atribuir **modelos por tarefa** (rápidos para classificação, potentes para síntese),
- permitir **paralelismo controlado** entre dimensões independentes e
- registrar o **custo total por análise** como métrica de operação (ver seção 7).

### 6.4 Observabilidade e rastreabilidade

Um sistema de agentes é um sistema distribuído: cada componente pode falhar, alucinar ou demorar. A rastreabilidade não é um luxo; é o mecanismo de confiança. Cada análise deve produzir um **registro de auditoria**: qual agente fez o quê, com quais tools, quais fontes consultou, quais premissas usou e qual decisão tomou. Esse registro viabiliza a revisão humana, o debugging e a melhoria contínua.

### 6.5 Segurança e controle

Os agentes acessam tools externas com efeitos reais. Princípios mínimos:

- **princípio do menor privilégio**: cada agente acessa apenas as tools de que precisa;
- **sandboxing** para execução de código e acesso à rede;
- **aprovação humana** para ações de alto impacto ou irreversíveis;
- **sanitização de dados sensíveis** do projeto em prompts e registros.

## 7. Avaliação do sistema

Para validar a proposta são necessárias métricas que combinem rigor acadêmico e utilidade prática.

| Métrica | Definição | Nível |
|---|---|---|
| **Cobertura** | Que percentual dos critérios de viabilidade do domínio foi avaliado? | Sistema |
| **Precisão dos dados** | Que proporção dos números-chave coincide com fontes verificáveis? | Agente/Sistema |
| **Consistência** | As conclusões entre dimensões são coerentes entre si? | Sistema |
| **Rastreabilidade** | Que percentual dos achados tem evidência rastreável? | Sistema |
| **Exatidão do parecer** | A recomendação final coincide com o julgamento de especialistas humanos? | Sistema |
| **Custo por análise** | Custo computacional total por estudo de viabilidade | Operação |
| **Latência** | Tempo total até o parecer | Operação |
| **Taxa de retrabalho** | Percentual de análises devolvidas pelo controle de qualidade | Sistema |

Um protocolo de avaliação razoável compara o parecer do sistema com o de um painel de especialistas sobre um conjunto de projetos reais ou sintéticos, medindo exatidão e cobertura, e mede também a **consistência entre execuções** (o mesmo projeto avaliado duas vezes deve produzir resultados equivalentes, salvo variação aleatória controlada).

## 8. Limitações e trabalhos futuros

O desenho apresentado tem limitações que precisam ser reconhecidas. Primeiro, a **qualidade do parecer depende criticamente do orquestrador**: se a decomposição estiver incorreta, o erro se propaga para todo o sistema. Segundo, os **modelos de linguagem continuam propensos a erros de raciocínio**, por isso a validação externa (tools reais, revisão humana) é indispensável, e não opcional. Terceiro, a **configuração de perfis de domínio exige conhecimento especializado**; a qualidade do sistema é limitada pela qualidade desses perfis.

Os trabalhos futuros apontam em várias direções: aprendizado dos perfis de domínio a partir de projetos históricos; mecanismos de **autoaprimoramento** em que o orquestrador ajusta seu planejamento conforme resultados passados; integração com fontes de dados corporativos em tempo real; e avaliação empírica formal do sistema frente a painéis de especialistas em diferentes domínios.

## 9. Conclusões

A viabilidade de projetos é um problema natural para os sistemas multiagente: é multidimensional, requer especialistas, exige rastreabilidade e muda de critérios conforme o domínio. A arquitetura proposta —um orquestrador central que planeja, roteia, controla a qualidade e sintetiza, coordenando agentes especializados que expõem um contrato comum e são configurados por tipo de projeto— oferece um caminho concreto para construir sistemas desse tipo de forma modular, extensível e auditável. A chave do desenho não está na inteligência individual de cada agente, mas na **organização**: a decomposição do problema, o contrato de interface e a supervisão do orquestrador são o que transforma um conjunto de capacidades em um sistema de decisão confiável.

## Referências

- Wooldridge, M. (2009). *An Introduction to MultiAgent Systems* (2.ª ed.). Wiley.
- Yao, S. et al. (2022). *ReAct: Synergizing Reasoning and Acting in Language Models*. arXiv:2210.03629.
- Meyer, B. (1992). *Applying "Design by Contract"*. Computer, 25(10), 40–51.
- Wei, J. et al. (2022). *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. NeurIPS.
- Xi, Z. et al. (2023). *The Rise and Potential of Large Language Model Based Agents: A Survey*. arXiv:2309.07864.
