---
slug: fitness-counter-vision-computadora-ejercicios
locale: pt
title: Fitness Counter
description: Sistema de contagem automática de repetições de exercícios por meio da análise da postura corporal em tempo real.
publishedAt: 2024/09/14
readingTime: 5
cover: fitness-counter/cover.webp
favorite: false
tags:
  - AI
  - Computer Vision
  - OpenCV
  - MediaPipe
  - Fitness Tech
  - Python
  - Saúde
---
# Fitness Counter: contador automático de exercícios com Visão Computacional

> **Problema:** manter a contagem das repetições enquanto se faz exercício.
>
> **Decisão:** detectar a postura com MediaPipe Pose e contar a partir dos ângulos articulares, usando apenas uma webcam.
>
> **Resultado:** um aplicativo que conta flexões, agachamentos, abdominais e elevações de pernas em tempo real, aceitando uma margem de erro de 5% em troca de estabilidade. Construído em 2021, antes do boom da IA generativa.

## Introdução

Acompanhar exercícios físicos com precisão é um desafio comum tanto para atletas quanto para pessoas em reabilitação. Em 2021 desenvolvi o **Fitness Counter**, um aplicativo que usa visão computacional para contar automaticamente as repetições por meio da análise da postura corporal em tempo real.

O projeto atacava um problema real: a dificuldade de manter a contagem mental durante os exercícios, especialmente em treinos de alta intensidade ou ao aprender uma técnica nova.

## 🎯 O Desafio

Criar um sistema que:
- Detectasse automaticamente diferentes tipos de exercício
- Contasse repetições com alta precisão
- Desse feedback em tempo real sobre a execução
- Funcionasse com equipamento comum (uma webcam)

## ⚒️ Tech Stack

- **OpenCV**: processamento de vídeo em tempo real
- **MediaPipe Pose**: detecção de 33 pontos do corpo
- **Python** + **NumPy**: lógica da aplicação e cálculos matemáticos
- **Scikit-learn**: algoritmos de classificação de exercícios
- **Custom Rep Counter Module**: desenvolvido especificamente para o projeto

## 🏗️ Arquitetura do Sistema

### Pipeline de processamento
1. **Captura de vídeo**: aquisição de frames da câmera
2. **Detecção de pose**: identificação dos landmarks do corpo
3. **Cálculo de ângulos**: análise das articulações principais
4. **Classificação do exercício**: reconhecimento do movimento atual
5. **Contagem de repetições**: detecção de ciclos completos
6. **Feedback visual**: retorno em tempo real

### Exercícios implementados
- **Flexões de braço (push-ups)**
- **Agachamentos (squats)**
- **Abdominais (crunches)**
- **Elevações de pernas**

## 🔮 Aplicações Futuras
### Reabilitação física
* Monitoramento de exercícios terapêuticos
* Prevenção de má postura
* Registro automático de progresso

### Treinamento esportivo
* Análise avançada de técnica
* Detecção de fadiga muscular
* Otimização de rotinas

### Bem-estar corporativo
* Programas de exercício no escritório
* Prevenção de lesões causadas pelo sedentarismo
* Gamificação do fitness no trabalho

## Conclusões

*   **A UX é fundamental desde o início:** um algoritmo preciso é inútil se a interface não der um feedback claro. Um simples indicador de "detectado" ou "não detectado" melhorou enormemente a experiência.
*   **Menos é mais:** meu primeiro design, com muitos gestos complexos, falhou. Reduzir a interação ao essencial tornou o app imediatamente utilizável.
*   **Teste com usuários reais, e cedo:** o que eu achava intuitivo nem sempre era para os outros. O feedback antecipado me guiou até as funcionalidades que realmente importavam.
*   **O "perfeito" é inimigo do "funcional":** aceitar uma margem de erro de 5% para ter um app estável e responsivo foi a melhor decisão técnica e de UX que tomei.

Este projeto me ensinou que o sucesso não está na tecnologia mais complexa, mas em criar uma experiência que as pessoas *consigam* e *queiram* usar.
