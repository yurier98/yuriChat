---
slug: arquitectura-multiagente-factibilidad
locale: en
title: "Multi-Agent Architecture for Project Feasibility: Designing a System of Intelligent Agents with an Orchestrator"
description: An academic and engineering proposal for a multi-agent system where specialized agents and a central orchestrator ensure rigor and traceability.
readingTime: 9
publishedAt: 2026/09/12
tags:
  - ai
  - agents
  - architecture
  - project-management
---

# Multi-Agent Architecture for Project Feasibility

## Abstract

Assessing the feasibility of a project requires integrating heterogeneous information —technical, financial, market, legal and operational— that rarely lives in a single source. This article proposes a multi-agent system (MAS) architecture in which a **central orchestrator** coordinates a set of **specialized intelligent agents**, each equipped with its own *skills* and *tools*, to produce a structured, traceable and auditable feasibility verdict. The proposal combines foundations from the theory of agents and multi-agent systems with concrete software engineering considerations: interface contracts, context management, result evaluation, cost control and extensibility by project domain. It discusses the design of the orchestrator, the catalog of base agents, the mechanism for adapting to the type of project, evaluation metrics and known limitations.

**Keywords:** multi-agent systems, intelligent agents, LLM, project feasibility, orchestration, software engineering.

## 1. Introduction

The feasibility of a project is a multidimensional decision problem. It is not enough to know whether an idea can technically be built; one must estimate costs and returns, validate demand, check regulatory constraints, size operational resources and anticipate risks. Each dimension has its own methods, data sources and acceptance criteria. In practice, this analysis is carried out by a multidisciplinary team that brings together specialists from different areas —engineering, finance, market, legal— and then synthesizes their findings into a recommendation.

Multi-agent systems based on large language models (LLMs) offer a natural analogy to this process: instead of a single model trying to answer "everything about the project", the work is distributed among specialized agents, each responsible for one dimension, under the supervision of a coordinator. This separation is not merely organizational; it is an architectural decision that improves **modularity**, **traceability** and **adaptability** to different types of project.

This article presents the design of such an architecture. Section 2 introduces the foundations of agents and multi-agent systems. Section 3 models feasibility as a distributable problem. Section 4 details the proposed architecture: orchestrator, agent catalog and common contract. Section 5 explains the mechanism for domain adaptation. Section 6 addresses the engineering considerations. Section 7 proposes evaluation metrics and section 8 closes with limitations and future work.

## 2. Foundations: from a single agent to a multi-agent system

### 2.1 The agent as a unit of capability

An **intelligent agent** is an autonomous system that perceives its environment, reasons about a goal and executes actions to achieve it. In the context of LLMs, an agent combines:

- a **reasoning model** (the LLM) that decides what to do,
- a set of **tools** —invocable external capabilities such as APIs, search engines, calculators, code execution or database access—,
- a **control loop** that alternates thought, action and observation (the *Thought–Action–Observation* pattern, popularized by ReAct), and
- **memory** to retain context within a task or across tasks.

The distinction between *skill* and *tool* is relevant to this design. A **tool** is an execution primitive: "query an API", "run a script", "search the web". A **skill** is a composite, reusable capability: a procedure that can combine several tools and include heuristics, output formats and quality criteria. If the tool is the muscle, the skill is the trained procedure that knows when and how to use each muscle.

### 2.2 The multi-agent system

A **multi-agent system** organizes several agents that collaborate to solve a problem that exceeds the capacity of any single one. MAS have been studied for decades in distributed artificial intelligence, with concepts such as **roles**, **communication protocols**, **organization** and **conflict resolution** (Wooldridge, 2009). Modern LLM-based MAS bring these concepts into software: each agent encapsulates a specialist, and coordination is handled through structured messages or by a supervisor agent.

The value of a MAS over a single agent is threefold:

1. **Specialization**: each agent is trained and configured for one domain, with its own vocabulary, tools and criteria.
2. **Parallelism**: independent dimensions are analyzed concurrently.
3. **Auditability**: each contribution comes from an identifiable component, which makes it easier to review, correct and assign accountability.

## 3. Feasibility as a distributable problem

A feasibility analysis can be decomposed into semi-independent dimensions. This decomposition is the key that enables the multi-agent approach.

| Dimension | Central question | Typical methods and sources |
|---|---|---|
| Technical | Can it be built/implemented with the available technology? | Engineering, prototypes, benchmarking, experts |
| Economic-financial | Is it profitable? What are the CAPEX/OPEX, return and investment? | Financial models, cash flows, NPV, IRR, budgets |
| Market | Is there sufficient and sustainable demand? | Market research, competitor analysis, surveys |
| Legal/regulatory | Does it comply with the applicable regulatory framework? | Legislation, permits, contracts, compliance |
| Operational | Can the organization execute and operate it? | Team capacity, processes, logistics, suppliers |
| Temporal | Is it viable within the deadline and the required milestones? | Schedules, dependencies, critical path analysis |
| Risk | What can fail and with what impact? | Risk matrices, sensitivity analysis, scenarios |

Each dimension is relatively autonomous in its analysis, but their conclusions **interact**: a high technical risk can make an apparently attractive return unviable. This interaction is the responsibility of the orchestrator, which synthesizes the partial findings into an integrated verdict.

## 4. The proposed architecture

### 4.1 Overview

The architecture follows an **orchestrator-workers** pattern (also known as the *supervisor pattern* in agent engineering).

```
                     ┌─────────────────────────────────────────────┐
                     │                ORCHESTRATOR                 │
                     │  Planning · Routing · Synthesis · QA        │
                     │  Shared memory · Budget · Trace             │
                     └──────┬──────┬──────┬──────┬──────┬──────────┘
                            │      │      │      │      │
              ┌─────────────┘      │      │      │      └─────────────┐
              │                    │      │      │                    │
       ┌──────▼──────┐     ┌───────▼────┐ ┌──▼───────┐        ┌──────▼──────┐
       │  TECHNICAL   │     │  FINANCIAL  │ │  MARKET  │  ...   │  RISK       │
       │  AGENT       │     │  AGENT      │ │  AGENT   │        │  AGENT      │
       │ skills+tools │     │ skills+tools│ │ skills+  │        │ skills+tools│
       └──────┬──────┘     └───────┬────┘ │ tools    │        └──────┬──────┘
              │                    │      └──────────┘               │
        ┌─────▼──────────┐  ┌──────▼──────────┐            ┌─────────▼────────┐
        │ tools: calc,   │  │ tools: fin API, │            │ tools: web,     │
        │ sim, repo, docs│  │ sheet, fx rates │            │ db, reports     │
        └────────────────┘  └─────────────────┘            └──────────────────┘
```

The general flow is:

1. The **orchestrator** receives the feasibility request and the project description.
2. It **plans**: it breaks the problem down into dimensions, identifies which agents are needed according to the type of project and defines the order and dependencies.
3. It **routes** the subproblems to the corresponding agents, providing sufficient context and output requirements.
4. The agents **execute** their analysis using their skills and tools, and return structured results with evidence.
5. The orchestrator **synthesizes**, detects conflicts between dimensions, requests clarifications when necessary and produces the final verdict with a recommendation, risks and an action plan.

### 4.2 The orchestrator: the coordinating brain

The orchestrator is not just another agent; it is the component that guarantees **rigor and consistency**. Its responsibilities:

- **Task planning**: decomposing the analysis and deciding the dependency graph between agents.
- **Context management**: building the "project dossier" —goals, constraints, available data— and passing it selectively to each agent to avoid contamination and noise.
- **Quality control**: validating that each agent returns what was promised, with evidence and within the minimum criteria; rejecting incomplete or unsupported outputs.
- **Conflict resolution**: when two dimensions reach incompatible conclusions (for example, high technical viability but an impossible deadline), the orchestrator identifies the conflict and decides whether it can resolve it with additional information or must escalate it to the user.
- **Budget and limits**: controlling token consumption, time and tool calls; stopping unproductive branches.
- **Traceability**: recording each agent's reasoning, sources and decisions to generate an auditable report.

The orchestrator keeps a **session memory** with the partial results, which lets it iterate: asking a financial agent to recalculate under a new scenario defined by the risk agent.

### 4.3 The common agent contract

For the orchestrator to coordinate interchangeable and configurable agents, each agent must expose a uniform **interface contract**. This contract is the architectural decision that makes extensibility possible:

- **Input**: description of the subproblem, project context, constraints, expected output format, compute budget.
- **Output**: structured JSON with findings, evidence (sources, calculations), confidence level, assumptions, uncertainties and data for the orchestrator.
- **Metadata**: agent identity, version, available skills/tools, time and cost consumed.

With this contract, the orchestrator does not need to know the internal details of each agent; it is enough to know which capabilities it declares. This is analogous to the design by contract principle (Meyer, 1992) applied to agent systems.

### 4.4 Catalog of base agents

The system starts with a catalog of base agents, one per feasibility dimension. Each agent is configured with a **profile** (role, criteria, analysis style) and its own set of **skills and tools**:

| Agent | Skills | Typical tools |
|---|---|---|
| Technical | Technology maturity assessment, solution benchmarking, effort estimation | Code repositories, simulators, technical documentation, estimation calculators |
| Financial | Cash flow modeling, NPV/IRR calculation, sensitivity analysis | Spreadsheets, financial APIs, exchange rates, discount rates |
| Market | Segmentation, competitor analysis, demand estimation | Search engines, market databases, survey APIs |
| Legal | Regulatory verification, identification of permits and compliance risks | Legal databases, regulators, contract repositories |
| Operational | Capacity analysis, logistics dependencies, resource plan | Planning systems, supplier catalogs |
| Temporal | Schedule building, critical path, milestone analysis | Gantt tools, scheduling algorithms |
| Risk | Risk identification, probability-impact matrix, scenarios | Incident databases, Monte Carlo simulations, decision trees |

A key aspect is that agents **do not need to share the same underlying LLM**. The architecture allows different models to be assigned according to the demands of each task: a fast, inexpensive model for mechanical tasks, a high-reasoning model for synthesis and judgment. This decision has a direct impact on cost and latency, and is discussed in section 6.

## 5. Extensibility: adapting agents to the type of project

The feasibility of an industrial plant, a software application or a real estate investment does not share the same criteria. The architecture addresses this variability through **agent configuration by domain**, not by creating entirely different systems.

### 5.1 Adaptation mechanism

The adaptation process has three levels:

1. **Selection**: the orchestrator chooses which agents from the catalog take part and which are left out. A software project may not need a construction permits agent; an infrastructure one does.
2. **Configuration**: each agent receives a *domain profile* —evaluation criteria, thresholds, authorized sources, local regulatory constraints— without changing its interface or its coordination logic. This amounts to injecting contextual knowledge into the agent's prompt or its skills configuration.
3. **Extension**: when the catalog does not cover a domain, a **new agent is created** or skills/tools are added to an existing one. The common contract guarantees that the new component integrates without touching the orchestrator.

### 5.2 Example profiles by project type

| Project type | Active agents | Domain adjustments |
|---|---|---|
| Construction/Infrastructure | Technical, Financial, Legal, Temporal, Risk | Local construction regulations, permits, construction schedules, technical codes |
| Software/Digital product | Technical, Market, Financial, Operational, Risk | Technology stack, adoption metrics, infrastructure costs, technical debt |
| Investment/Financial | Financial, Market, Legal, Risk | Instruments, rates, investment horizon, financial regulatory framework |
| Industrial/Manufacturing | Technical, Operational, Financial, Legal, Temporal, Risk | Production lines, supply chain, safety regulations, installed capacity |
| Entrepreneurship/New business | Market, Financial, Operational, Risk | Demand validation, revenue model, founding team, scalability |

The table illustrates that **switching between domains is mainly a matter of configuration**: the orchestrator and the agent contract remain stable, while the profile and the selection of agents vary. This is the property that makes the system maintainable over time.

## 6. Engineering considerations

An academically elegant design fails in production if it ignores the constraints of real engineering. These are the critical considerations.

### 6.1 Context and memory management

LLMs have limited context windows. The architecture must avoid two extremes: giving each agent the whole context (noise, cost, risk of confusion) or giving it too little (shallow analysis). The orchestrator must implement a **selective context policy**: a canonical project dossier, compressed summaries per dimension and on-demand retrieval of specific information.

### 6.2 Hallucination mitigation

Feasibility feeds investment decisions; a made-up figure can have real consequences. Mandatory mitigations:

- **Mandatory evidence**: every quantitative finding must cite its source or its calculation method.
- **Data validation**: financial calculations must be executed with real tools (spreadsheets, APIs), not estimated by the model.
- **Cross-review**: the orchestrator or a reviewer agent verifies internal consistency and detects values outside a plausible range.
- **Uncertainty disclosure**: agents must report their confidence level and the assumptions behind each conclusion.

### 6.3 Costs, latency and budgets

Each reasoning turn and each tool call consumes resources. The orchestrator must:

- set **compute budgets** per analysis (maximum tokens, number of iterations),
- assign **models per task** (fast ones for classification, powerful ones for synthesis),
- allow **controlled parallelism** between independent dimensions and
- record the **total cost per analysis** as an operational metric (see section 7).

### 6.4 Observability and traceability

A system of agents is a distributed system: each component can fail, hallucinate or be slow. Traceability is not a luxury; it is the trust mechanism. Each analysis must produce an **audit log**: which agent did what, with which tools, which sources it consulted, which assumptions it used and which decision it made. This log enables human review, debugging and continuous improvement.

### 6.5 Security and control

Agents access external tools with real effects. Minimum principles:

- **principle of least privilege**: each agent only accesses the tools it needs;
- **sandboxing** for code execution and network access;
- **human approval** for high-impact or irreversible actions;
- **sanitization of sensitive** project **data** in prompts and logs.

## 7. System evaluation

Validating the proposal requires metrics that combine academic rigor and practical usefulness.

| Metric | Definition | Level |
|---|---|---|
| **Coverage** | What percentage of the domain's feasibility criteria were evaluated? | System |
| **Data accuracy** | What proportion of key figures match verifiable sources? | Agent/System |
| **Consistency** | Are the conclusions across dimensions coherent with each other? | System |
| **Traceability** | What percentage of findings have traceable evidence? | System |
| **Verdict accuracy** | Does the final recommendation match the judgment of human experts? | System |
| **Cost per analysis** | Total compute cost per feasibility study | Operation |
| **Latency** | Total time to verdict | Operation |
| **Rework rate** | Percentage of analyses sent back by quality control | System |

A reasonable evaluation protocol compares the system's verdict against that of a panel of experts on a set of real or synthetic projects, measuring accuracy and coverage, and also measures **inter-run consistency** (the same project evaluated twice should produce equivalent results, apart from controlled random variation).

## 8. Limitations and future work

The design presented has limitations that must be acknowledged. First, the **quality of the verdict depends critically on the orchestrator**: if the decomposition is wrong, the error propagates to the whole system. Second, **language models are still prone to reasoning errors**, so external validation (real tools, human review) is indispensable, not optional. Third, **configuring domain profiles requires expert knowledge**; the quality of the system is limited by the quality of those profiles.

Future work points in several directions: learning domain profiles from historical projects; **self-improvement** mechanisms where the orchestrator adjusts its planning according to past results; integration with real-time enterprise data sources; and formal empirical evaluation of the system against expert panels in different domains.

## 9. Conclusions

Project feasibility is a natural problem for multi-agent systems: it is multidimensional, requires specialists, demands traceability and changes criteria according to the domain. The proposed architecture —a central orchestrator that plans, routes, controls quality and synthesizes, coordinating specialized agents that expose a common contract and are configured by project type— offers a concrete path to building systems of this kind in a modular, extensible and auditable way. The key to the design does not lie in the individual intelligence of each agent, but in the **organization**: the decomposition of the problem, the interface contract and the orchestrator's supervision are what turn a set of capabilities into a reliable decision system.

## References

- Wooldridge, M. (2009). *An Introduction to MultiAgent Systems* (2nd ed.). Wiley.
- Yao, S. et al. (2022). *ReAct: Synergizing Reasoning and Acting in Language Models*. arXiv:2210.03629.
- Meyer, B. (1992). *Applying "Design by Contract"*. Computer, 25(10), 40–51.
- Wei, J. et al. (2022). *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. NeurIPS.
- Xi, Z. et al. (2023). *The Rise and Potential of Large Language Model Based Agents: A Survey*. arXiv:2309.07864.
