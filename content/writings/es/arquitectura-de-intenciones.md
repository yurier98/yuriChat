---
slug: arquitectura-de-intenciones
locale: es
title: "Arquitectura de intenciones: desarrollar software con IA sin perder el control"
description: Por qué el Spec-Driven Development convierte la especificación en el contrato entre personas y agentes de IA.
publishedAt: 2026/12/19
readingTime: 5
tags:
  - IA
  - SDD
  - Ingeniería de software
  - Agentes
---

La inteligencia artificial escribe código cada vez más rápido. Esa es la buena noticia y también el problema: con la misma velocidad puede acumular deuda técnica. Cuando falta criterio técnico, la IA no lo sustituye, lo amplifica.

## Del vibe coding a la intención explícita

El *vibe coding* consiste en improvisar prompt tras prompt hasta que algo parece funcionar. Sirve para explorar y prototipar. Se vuelve riesgoso cuando ese resultado llega a un entorno empresarial sin especificaciones, criterios de aceptación ni límites de arquitectura: el sistema es frágil, difícil de explicar y sin trazabilidad.

La respuesta no es prohibir los agentes. Es cambiar el centro de gravedad del proceso.

## Qué es la arquitectura de intenciones

Llamo **arquitectura de intenciones** al conjunto versionado de especificaciones, restricciones, criterios de aceptación y decisiones arquitectónicas que orienta el trabajo entre personas y agentes de IA. No sustituye a la arquitectura de software: hace explícita la intención que guía su construcción.

El enfoque que la pone en práctica es el *Spec-Driven Development* (SDD), el desarrollo guiado por especificaciones. Antes de pedir código hay que responder:

- ¿Qué problema se resuelve?
- ¿Qué comportamiento se espera?
- ¿Qué restricciones hay que respetar?
- ¿Cómo se comprobará que la solución es correcta?

Un prompt aislado vive en una conversación y se pierde cuando cambia el contexto. Una especificación funciona como un [contrato entre humanos y agentes](https://arxiv.org/abs/2602.00180).

## No es una idea nueva

La ingeniería de requisitos, el diseño por contrato, TDD y BDD ya pedían definir qué es correcto antes de implementar, y el término [SDD ágil](https://doi.org/10.1007/978-3-540-24853-8_12) aparece a comienzos de este siglo. El SDD no reemplaza a TDD ni a BDD: los alimenta con escenarios, pruebas y tareas.

## Tres niveles de SDD agéntico

1. La especificación guía una tarea puntual.
2. La especificación sigue siendo la referencia durante el mantenimiento.
3. La especificación es la fuente desde la que se regeneran componentes, pruebas y documentación.

El tercer nivel es el más ambicioso, y también el que más disciplina y validación exige.

## Herramientas

| Herramienta | Qué aporta |
| --- | --- |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Constitución, especificación, plan y tareas |
| [OpenSpec](https://openspec.dev/) | Propuestas y cambios de especificación antes del código |
| [Kiro](https://kiro.dev/docs/specs/) | Requisitos, diseño y tareas dentro del editor |
| [Tessl](https://docs.tessl.io/use/spec-driven-development-with-tessl) | Intención en archivos estructurados con vínculos a pruebas |

Cursor, Claude Code y GitHub Copilot también encajan en este flujo si se les da contexto persistente, aunque por sí solos no son un marco de SDD. [Esta comparación en el sitio de Martin Fowler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) es un buen punto de partida.

Hay una limitación clara: a mediados de 2026 el soporte visual seguía siendo parcial. Ver el estado global de especificaciones, tareas y validaciones de un proyecto grande todavía cuesta.

## El nuevo rol del desarrollador

La pregunta ya no es quién escribe cada línea, sino quién define con claridad qué debe construirse y bajo qué criterios se acepta. El desarrollador se acerca al rol de **arquitecto de especificaciones**: modela el dominio, reduce la ambigüedad, decide las restricciones y audita lo que la IA produce.

## Lo que todavía hay que demostrar

El SDD puede mejorar la precisión, la trazabilidad y la mantenibilidad, pero son hipótesis que necesitan medirse en proyectos reales. Tener documentos no garantiza calidad si no hay revisión y pruebas. Y la [deuda técnica del desarrollo improvisado](https://arxiv.org/abs/2512.11922) no desaparece sola.

*Este texto adapta mi artículo académico «Arquitectura de Intenciones: Spec-Driven Development como enfoque metodológico para el desarrollo de software asistido por IA».*
