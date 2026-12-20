---
slug: arquitectura-de-intenciones
locale: pt
title: "Arquitetura de intenções: desenvolver software com IA sem perder o controle"
description: Por que o Spec-Driven Development transforma a especificação no contrato entre pessoas e agentes de IA.
publishedAt: 2026/12/19
readingTime: 5
tags:
  - IA
  - SDD
  - Engenharia de software
  - Agentes
---

A inteligência artificial escreve código cada vez mais rápido. Essa é a boa notícia e também o problema: na mesma velocidade ela pode acumular dívida técnica. Quando falta critério técnico, a IA não o substitui, ela amplifica a falta.

## Do vibe coding à intenção explícita

*Vibe coding* é improvisar prompt atrás de prompt até algo parecer funcionar. Serve para explorar e prototipar. Vira risco quando o resultado chega a um ambiente empresarial sem especificações, critérios de aceitação nem limites de arquitetura: o sistema fica frágil, difícil de explicar e sem rastreabilidade.

A resposta não é proibir os agentes. É mudar o centro de gravidade do processo.

## O que é a arquitetura de intenções

Chamo de **arquitetura de intenções** o conjunto versionado de especificações, restrições, critérios de aceitação e decisões arquiteturais que orienta o trabalho entre pessoas e agentes de IA. Ela não substitui a arquitetura de software: torna explícita a intenção que guia a sua construção.

A abordagem que a coloca em prática é o *Spec-Driven Development* (SDD), o desenvolvimento guiado por especificações. Antes de pedir código é preciso responder:

- Que problema estamos resolvendo?
- Que comportamento esperamos?
- Que restrições precisam ser respeitadas?
- Como vamos comprovar que a solução está correta?

Um prompt isolado vive em uma conversa e se perde quando o contexto muda. Uma especificação funciona como um [contrato entre humanos e agentes](https://arxiv.org/abs/2602.00180).

## Não é uma ideia nova

A engenharia de requisitos, o design por contrato, o TDD e o BDD já pediam definir o que é correto antes de implementar, e o [SDD ágil](https://doi.org/10.1007/978-3-540-24853-8_12) aparece no começo deste século. O SDD não substitui o TDD nem o BDD: ele os alimenta com cenários, testes e tarefas.

## Três níveis de SDD agêntico

1. A especificação guia uma tarefa pontual.
2. A especificação continua sendo a referência na manutenção.
3. A especificação é a fonte a partir da qual se regeneram componentes, testes e documentação.

O terceiro nível é o mais ambicioso, e também o que mais exige disciplina e validação.

## Ferramentas

| Ferramenta | O que oferece |
| --- | --- |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Constituição, especificação, plano e tarefas |
| [OpenSpec](https://openspec.dev/) | Propostas e mudanças de especificação antes do código |
| [Kiro](https://kiro.dev/docs/specs/) | Requisitos, design e tarefas dentro do editor |
| [Tessl](https://docs.tessl.io/use/spec-driven-development-with-tessl) | Intenção em arquivos estruturados ligados a testes |

Cursor, Claude Code e GitHub Copilot também se encaixam nesse fluxo quando recebem contexto persistente, embora sozinhos não sejam um framework de SDD. [Esta comparação no site de Martin Fowler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) é um bom ponto de partida.

Há uma limitação clara: em meados de 2026 o suporte visual ainda era parcial. Ver o estado geral de especificações, tarefas e validações em um projeto grande ainda é difícil.

## O novo papel do desenvolvedor

A pergunta já não é quem escreve cada linha, e sim quem define com clareza o que deve ser construído e com quais critérios será aceito. O desenvolvedor se aproxima do papel de **arquiteto de especificações**: modela o domínio, reduz a ambiguidade, decide as restrições e audita o que a IA produz.

## O que ainda precisa ser demonstrado

O SDD pode melhorar a precisão, a rastreabilidade e a manutenibilidade, mas são hipóteses que precisam ser medidas em projetos reais. Ter documentos não garante qualidade sem revisão e testes. E a [dívida técnica do desenvolvimento improvisado](https://arxiv.org/abs/2512.11922) não desaparece sozinha.

*Este texto adapta meu artigo acadêmico sobre arquitetura de intenções e Spec-Driven Development no desenvolvimento assistido por IA, escrito originalmente em espanhol.*
