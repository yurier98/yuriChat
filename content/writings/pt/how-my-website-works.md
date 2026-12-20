---
slug: how-my-website-works
locale: pt
title: Como funciona o meu site?
description: Meu novo site usa uma stack fantástica e eu explico como funciona o meu playground
publishedAt: 2024/06/21
readingTime: 5
tags:
  - web
---

Meu site pessoal é um playground superengenheirado onde eu fuço, exploro novas tecnologias, experimento ferramentas, quebro regras convencionais e satisfaço minha profunda curiosidade sobre software para a web.

Enquanto ainda está fresco na minha memória, quis documentar como funciona esta versão do site, as ferramentas que usei para construí-la e os desafios que superei para levá-la ao estado atual.

::prose-img
---
src: /writings/how-my-website-works/website.png
label: Website
caption: Captura de tela do site
---
::

O site está disponível em três idiomas: inglês, espanhol e português do Brasil (pt-BR).

## 1 - Ideias e objetivos

Na maior parte do tempo, trabalho no meu site por diversão e sem nenhuma intenção de lucro. No entanto, ao construir esta última versão, consegui manter em mente algumas ideias e objetivos principais:

### 1.1 -  Reduzir o atrito na escrita

Esta nova versão do meu site foi construída com a ideia de que eu deveria poder adicionar, editar e excluir conteúdo diretamente pelo front-end. Isso significa que tudo precisa ser apoiado por um banco de dados ou um CMS, o que rapidamente adiciona complexidade. Mas, no fim das contas, adicionar um favorito deveria ser questão de colar uma URL e clicar em salvar. Escrever um post no blog deveria ser questão de digitar um pouco de Markdown e clicar em publicar.

Qualquer atrito extra nesses processos diminuiria as chances de eu manter as coisas atualizadas ou compartilhar novidades.

### 1.2 - Um playground para ideias

Quero que meu site seja um playground onde eu possa experimentar com segurança novas tecnologias e pacotes, incluindo testar frameworks (como a nova stack do Nuxt 4), melhorar estilos CSS com Tailwind e descobrir novas tecnologias e frameworks, de um jeito que permita isolá-los e removê-los facilmente. Esse requisito fez do Nuxt.js uma escolha óbvia, graças ao seu suporte a estratégias híbridas de renderização de páginas: estática, renderizada no servidor ou no cliente. Falo mais sobre isso abaixo.

### 1.3 - Rápido

A nova versão do meu site é mais rápida que a antiga, graças à versão mais recente do Nuxt. Essa melhoria aprimora a experiência geral do usuário e garante que o site continue responsivo e eficiente.

## 2 - FrontEnd e BackEnd com Nuxt 4

Eu queria que esta versão do meu site refletisse a minha personalidade, principalmente porque parecia um projeto divertido! Como seria uma 'aplicação pessoal' que mostrasse tudo o que já criei? Busquei um design limpo e monocromático, com vários 'easter eggs' para manter as coisas interessantes.

### 2.1 - Nuxt 4

O Nuxt.js é o meu framework de front-end preferido. Gosto especialmente dele pelo ecossistema abrangente e complementar de Vue e Nuxt. O roteador baseado no sistema de arquivos oferece uma abstração intuitiva e poderosa para construir a hierarquia de rotas. O Nuxt.js também se beneficia de uma grande comunidade que testou o framework a fundo, tratando casos extremos e desenvolvendo soluções criativas para problemas comuns de Vue, de busca de dados e de desempenho. Sempre que encontro um problema, recorro às discussões do Nuxt.js no [GitHub](https://github.com/nuxt) ou ao [servidor no Discord](https://go.nuxt.com/discord). Quase sempre descubro que outras pessoas já criaram soluções inovadoras para desafios parecidos.

O Nuxt.js também é rápido. Ele otimiza o desempenho acelerando os builds locais, comprimindo automaticamente os arquivos estáticos e garantindo deploys rápidos. As atualizações frequentes do projeto fazem com que meu site fique cada vez mais rápido com o tempo, sem custo extra!

### 2.2 - Estilização

#### Tailwind CSS

O Tailwind é a minha ferramenta favorita para escrever CSS... de todos os tempos. É incrivelmente eficaz. Vejo com frequência debates no Twitter sobre se o Tailwind é a melhor ou a pior coisa que já existiu, e prefiro não entrar nessa discussão. Esta é a minha opinião:

O Tailwind é um kit de ferramentas que torna tudo ótimo por padrão e rápido. A mágica está no sistema de tokens e nos valores padrão embutidos no framework. Depois que entendi a semântica do Tailwind, passei a estilizar minhas tags na velocidade do pensamento.

O Tailwind oferece tudo o que preciso logo de cara, mas fui adicionando aos poucos um pouco de CSS personalizado para deixar as coisas mais únicas.

#### Nuxt UI

O Nuxt UI é uma ferramenta nova que uso desde o lançamento para aprimorar e agilizar meus projetos Nuxt. É um módulo que oferece uma coleção de componentes e composables Vue construídos com Tailwind CSS e Headless UI, projetado para ajudar você a criar interfaces de usuário bonitas e acessíveis.

O Nuxt UI busca fornecer tudo o que você precisa para a interface ao construir uma aplicação Nuxt, incluindo componentes, ícones, cores, modo escuro e atalhos de teclado. É uma excelente ferramenta tanto para iniciantes quanto para desenvolvedores experientes.

### 2.3 - Banco de dados e deploy

#### Vercel

O site está publicado na Vercel.

### 2.4 - Escrita

#### Nuxt Studio

::prose-img
---
src: /writings/how-my-website-works/nuxt-studio.png
label: Nuxt Studio
caption: Captura de tela do Nuxt Studio
---
::

O Nuxt Studio traz uma nova experiência de edição para o seu site com Nuxt Content, com personalização ilimitada e uma interface amigável. Edite seu site sem esforço com nosso editor, que lembra o Notion e favorece uma colaboração fluida entre desenvolvedores e redatores. Ele oferece um editor de texto rico, suporte a Markdown e pré-visualização em tempo real, permitindo criar e editar conteúdo com facilidade.

### Markdown

Abandonei o uso de editores de texto rico na web. Eles são complexos demais, cada um com suas próprias abstrações intrincadas para blocos e elementos. Para evitar outra grande reescrita em breve, busquei a solução mais simples e direta para publicar conteúdo no meu site: texto puro.

O artigo que você está lendo é um arquivo Markdown guardado no repositório e renderizado com o Nuxt Content.

Concessões são inevitáveis! Escolhi abrir mão de alguns recursos em favor da simplicidade e da velocidade. Estou satisfeito com a decisão, pois ela está alinhada com meu objetivo de reduzir o atrito no processo de escrita.

## 3 - Quanto tudo custa

Muitas vezes me perguntam quanto custa manter o meu site no ar. Aqui está o detalhamento dos custos:

- Vercel: 0€
- Nuxt Studio: 0€

Total: 0€ graças ao plano gratuito do Nuxt e ao plano gratuito da Vercel

## 4 - Agradecimentos

Quero agradecer à equipe do Nuxt pelo trabalho árduo e pela dedicação ao projeto. Também quero agradecer à comunidade pelo apoio e por me fornecer as ferramentas de que eu precisava para construir este site. Quero deixar um agradecimento especial a [Estéban](https://x.com/soubiran_) por resolver `All` os meus problemas e por me inspirar a reescrever meu site.
