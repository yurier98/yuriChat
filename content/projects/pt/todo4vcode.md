---
slug: todo4vcode
locale: pt
title: ToDo4VCode
description: Extensão de gestão de tarefas para VS Code e editores compatíveis, para planejar, priorizar e conectar tarefas ao código sem sair do editor.
publishedAt: 2025/12/31
readingTime: 5
cover: todo4vcode/cover.webp
favorite: true
tags:
  - VS Code Extension
  - TypeScript
  - Produtividade
  - Developer Tools
  - Open Source
  - Kanban
  - Planejamento
---

# ToDo4VCode

O ToDo4VCode é uma extensão de gestão de tarefas para VS Code e editores compatíveis com seu ecossistema, como Cursor, Antigravity e outros forks. Criei a extensão com uma ideia muito clara: reduzir o salto constante entre o editor, ferramentas de planejamento, quadros externos e gerenciadores de prioridades.

O problema era cotidiano. Muitos desenvolvedores escrevem código em um lugar, planejam tarefas em outra plataforma, priorizam em outro sistema e acabam trocando de contexto vezes demais durante o dia. Esse fluxo quebra o foco, torna a execução mais lenta e transforma a organização do projeto em uma carga extra. O ToDo4VCode leva o planejamento para o mesmo espaço onde o trabalho técnico acontece.

Lancei a extensão em 31 de dezembro, na véspera de Ano-Novo, como uma primeira versão focada em tarefas, prioridades, prazos e lembretes dentro do editor. Desde então ela evoluiu para uma ferramenta de planejamento mais completa para projetos reais: lista, Kanban, calendário, subtarefas, filtros, dados compartilhados via Git e tarefas conectadas diretamente a trechos de código.

## Impacto

O projeto está publicado no [Open VSX](https://open-vsx.org/extension/YurierHerrera/todo4vcode), no [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=YurierHerrera.todo4vcode) e seu código está disponível no [GitHub](https://github.com/yurier98/ToDo4VCode).

São mais de 4.400 downloads no total: mais de 3.800 no Open VSX e mais de 600 no Visual Studio Marketplace (mais de 400 instalações). A versão atual é a 1.4.2. O peso do Open VSX é um sinal importante, porque esse registro é o canal natural de muitos editores compatíveis com VS Code que não dependem diretamente do marketplace da Microsoft. A extensão também mantém uma avaliação pública de 5,0 estrelas, com comentários que destacam sua utilidade e simplicidade.

Esse crescimento confirma a hipótese inicial: os desenvolvedores não precisam de mais um quadro isolado, precisam de uma forma mais direta de transformar o trabalho pendente em ações visíveis dentro do editor.

## Principais funcionalidades

- Priorização MoSCoW para classificar tarefas como Must, Should, Could ou Won't e focar no impacto real.
- Três visões conectadas: lista para execução rápida, Kanban para acompanhamento de status e calendário para planejamento no tempo.
- Calendário compacto na barra lateral e calendário completo para mover tarefas visualmente entre dias ou deixá-las sem data.
- Subtarefas com acompanhamento de progresso para dividir tarefas grandes sem perder o contexto.
- Lembretes integrados ao VS Code para datas importantes.
- Estatísticas na barra de status com contagens de tarefas críticas, em andamento, concluídas e atrasadas.
- Filtros por busca, etiquetas e tarefas concluídas.
- Links entre código e tarefas: uma seleção no editor pode virar uma nova tarefa ou ser anexada a uma existente.
- Tarefas compartilhadas opcionais em `.todo4vcode/shared-tasks.json`, pensadas para serem versionadas com Git e usadas em equipe.
- Importação e exportação em JSON para fazer backup, migrar ou reutilizar dados em fluxos com agentes e ferramentas de desenvolvimento.

## Evolução do produto

A primeira versão pública partiu de uma base simples: gestão de tarefas, sistema de prioridades, visões Lista e Kanban, prazos, lembretes, subtarefas, estatísticas e suporte visual aos temas do VS Code.

A versão 1.1 melhorou a experiência diária: persistência independente entre a barra lateral e a tela cheia, cartões clicáveis, ajustes visuais, prevenção de vários painéis abertos e abertura dos detalhes da tarefa a partir das notificações.

A versão 1.2 respondeu a necessidades de controle e portabilidade: painel de configurações, importação/exportação de dados, sincronização automática de ajustes e uma correção importante para evitar a perda de subtarefas ao salvar.

A versão 1.3 ampliou o alcance para um planejamento mais profissional: calendário na barra lateral e em tela cheia, matriz drag-and-drop, filtros mais consistentes, melhor manejo de etiquetas, referências diretas ao código, tarefas compartilhadas via Git e importação automática de comentários `TODO`, `FIXME` e `NOTE` do workspace.

Mais do que acumular funcionalidades, a extensão foi se aproximando dos padrões reais de trabalho: planejar, executar, revisar código, colaborar e manter o backlog do projeto sem sair do editor.

## Aprendizados

Este projeto me ensinou que uma ferramenta pequena pode ter impacto quando elimina atrito em um ponto muito frequente do fluxo de trabalho. O essencial não foi criar mais um sistema de gestão de projetos, e sim integrar as decisões de prioridade e acompanhamento ao lugar onde o desenvolvedor já está concentrado.

Também reforçou a importância de publicar em canais abertos como o Open VSX. Muitos usuários trabalham no Cursor, no Antigravity ou em outros ambientes compatíveis com VS Code, e para eles o Open VSX pode ser mais relevante do que o marketplace tradicional da Microsoft.

![ToDo4VCode interface](/projects/todo4vcode/cover.webp)
![ToDo4VCode Kanban](/projects/todo4vcode/kanban.webp)
![ToDo4VCode calendar planning](/projects/todo4vcode/calendar.webp)
![ToDo4VCode task details](/projects/todo4vcode/task-details.webp)
