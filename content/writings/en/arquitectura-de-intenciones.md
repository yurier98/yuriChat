---
slug: arquitectura-de-intenciones
locale: en
title: "Architecture of intent: building software with AI without losing control"
description: Why Spec-Driven Development turns the specification into the contract between people and AI agents.
publishedAt: 2026/12/19
readingTime: 5
tags:
  - AI
  - SDD
  - Software engineering
  - Agents
---

Artificial intelligence writes code faster every month. That is the good news and also the problem: at the same speed it can pile up technical debt. When technical judgment is missing, AI does not replace it, it amplifies the gap.

## From vibe coding to explicit intent

*Vibe coding* means improvising prompt after prompt until something seems to work. It is useful for exploring and prototyping. It becomes risky when the result reaches a business environment with no specifications, acceptance criteria or architectural limits: the system is fragile, hard to explain and untraceable.

The answer is not to ban agents. It is to move the centre of gravity of the process.

## What an architecture of intent is

I call **architecture of intent** the versioned set of specifications, constraints, acceptance criteria and architectural decisions that guides the work between people and AI agents. It does not replace software architecture: it makes explicit the intent that drives how it is built.

The approach that puts it into practice is *Spec-Driven Development* (SDD). Before asking for code you have to answer:

- What problem are we solving?
- What behaviour do we expect?
- Which constraints must be respected?
- How will we check that the solution is correct?

A single prompt lives inside a conversation and gets lost when the context changes. A specification works as a [contract between humans and agents](https://arxiv.org/abs/2602.00180).

## Not a new idea

Requirements engineering, design by contract, TDD and BDD already asked us to define what correct means before implementing, and [agile SDD](https://doi.org/10.1007/978-3-540-24853-8_12) shows up early this century. SDD does not replace TDD or BDD: it feeds them with scenarios, tests and tasks.

## Three levels of agentic SDD

1. The specification guides a single task.
2. The specification stays as the reference during maintenance.
3. The specification is the source from which components, tests and documentation are regenerated.

The third level is the most ambitious, and also the one that demands the most discipline and validation.

## Tools

| Tool | What it brings |
| --- | --- |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Constitution, specification, plan and tasks |
| [OpenSpec](https://openspec.dev/) | Proposals and spec changes before the code |
| [Kiro](https://kiro.dev/docs/specs/) | Requirements, design and tasks inside the editor |
| [Tessl](https://docs.tessl.io/use/spec-driven-development-with-tessl) | Intent in structured files linked to tests |

Cursor, Claude Code and GitHub Copilot also fit this flow when given persistent context, although on their own they are not an SDD framework. [This comparison on Martin Fowler's site](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) is a good starting point.

There is a clear limitation: as of mid 2026 visual support was still partial. Seeing the overall state of specifications, tasks and validations in a large project is still hard.

## The developer's new role

The question is no longer who writes each line, but who defines clearly what must be built and by which criteria it is accepted. The developer moves towards being a **specification architect**: modelling the domain, removing ambiguity, deciding constraints and auditing what the AI produces.

## What still has to be proven

SDD may improve precision, traceability and maintainability, but these are hypotheses that need to be measured in real projects. Having documents does not guarantee quality without review and testing. And the [technical debt of improvised development](https://arxiv.org/abs/2512.11922) does not go away by itself.

*This piece adapts my academic article on the architecture of intent and Spec-Driven Development for AI-assisted software, originally written in Spanish.*
