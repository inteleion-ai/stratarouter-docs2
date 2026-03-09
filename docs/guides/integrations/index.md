---
icon: material/puzzle-outline
---

# Integrations

Connect StrataRouter to your AI framework of choice — with native integrations for every major ecosystem.

---

## Available Integrations

<div class="sr-feature-grid">

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-link"></i></div>
  <div class="sr-feature-card__title">LangChain</div>
  <div class="sr-feature-card__desc">Native chain and retriever integration. Use StrataRouter as a routing chain inside any LangChain pipeline.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-diagram-project"></i></div>
  <div class="sr-feature-card__title">LangGraph</div>
  <div class="sr-feature-card__desc">Graph-based stateful workflows. Route between graph nodes dynamically based on semantic intent.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-users"></i></div>
  <div class="sr-feature-card__title">CrewAI</div>
  <div class="sr-feature-card__desc">Multi-agent team coordination. Assign tasks to the most capable agent based on query semantics.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-comments"></i></div>
  <div class="sr-feature-card__title">AutoGen</div>
  <div class="sr-feature-card__desc">Group chat speaker selection. Route conversation turns to the optimal agent automatically.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-brands fa-google"></i></div>
  <div class="sr-feature-card__title">Google (Gemini)</div>
  <div class="sr-feature-card__desc">Native Gemini 3.1 Pro and Vertex AI integration with multimodal routing support.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-code"></i></div>
  <div class="sr-feature-card__title">Custom Integrations</div>
  <div class="sr-feature-card__desc">Build your own integration using the provider client interface. Any REST API or local model is supported.</div>
</div>

</div>

---

## Framework Comparison

| Framework | Best For | Integration Style | Complexity |
|-----------|---------|-------------------|------------|
| LangChain | Chains and retrievers | Native chain node | Low |
| LangGraph | Stateful workflows | Graph node router | Medium |
| CrewAI | Multi-agent teams | Agent selector | Medium |
| AutoGen | Group chat systems | Speaker selector | Medium |
| Custom | Any use case | REST / Python API | Variable |

---

## Quick Examples

=== "LangChain"

    ```python
    from stratarouter.integrations.langchain import StrataRouterChain

    router_chain = StrataRouterChain(router)
    result = router_chain.route("Where's my invoice?")
    print(result.route_id)  # "billing"
    ```

=== "LangGraph"

    ```python
    from stratarouter.integrations.langgraph import StrataRouterNode

    node = StrataRouterNode(router)
    graph.add_node("router", node)
    graph.add_conditional_edges("router", node.route_fn)
    ```

=== "CrewAI"

    ```python
    from stratarouter.integrations.crewai import StrataRouterCrew

    crew = StrataRouterCrew(router, agents=[billing_agent, support_agent])
    result = crew.kickoff("Handle this refund request")
    ```

=== "AutoGen"

    ```python
    from stratarouter.integrations.autogen import StrataRouterSelector

    selector = StrataRouterSelector(router)
    groupchat = autogen.GroupChat(agents=[...], speaker_selection_method=selector)
    ```

---

## Guides

<div class="sr-card-grid">

<a class="sr-link-card" href="langchain.md">
  <div class="sr-link-card__title">LangChain</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Chains, retrievers, agents, and production LangChain patterns.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="langgraph.md">
  <div class="sr-link-card__title">LangGraph</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Stateful graph workflows with semantic routing between nodes.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="crewai.md">
  <div class="sr-link-card__title">CrewAI</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Semantic agent selection for multi-agent crew systems.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="autogen.md">
  <div class="sr-link-card__title">AutoGen</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Group chat speaker selection and conversation routing.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="google.md">
  <div class="sr-link-card__title">Google / Gemini</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Gemini 3.1 Pro and Vertex AI integration guide.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="custom.md">
  <div class="sr-link-card__title">Custom Integration</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Build your own integration with any model or framework.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>
