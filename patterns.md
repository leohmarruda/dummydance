# Pattern Preference Register — DummyDance

> Base: framework v1.10, Appendix A. **Cole abaixo a cópia literal do Appendix A** a partir do seu template de projeto. Esta seção registra a revisão do §0.4 contra o stack provável.

## Revisão do M0 (§0.4)

Stack ainda não escolhido (M2.5). O stack provável é um frontend web com visualizador 3D (three.js / React Three Fiber) e talvez nenhum backend no POC.

| Entrada do Appendix A | Status | Nota |
|---|---|---|
| Application Architecture | Aplica (provisório) | O POC pode ser frontend estático; decidir no §2.4 |
| Module Boundaries | Aplica | — |
| Data Access | Aplica; atalho provável | Se os passos ficarem em JSON estático, o "repositório" vira um módulo de carga. Decidir no §2.6 e declarar aqui |
| API Design (HTTP) | Provável N/A no POC | Sem backend se o POC for estático |
| Frontend State | Aplica | Começar em estado local; a timeline do player é o primeiro candidato a subir de nível |
| Error Handling | Aplica | — |
| Configuration | Aplica | — |
| Async | Aplica | — |
| Testing | Aplica (Lite) | — |
| LLM Invocation | N/A (provisório) | O POC não chama LLM; a extração usa ferramenta de mocap. Reabrir se algum LLM entrar (ex.: descrever o passo em texto) |
| Internationalization | **Aplica** (ADR-004) | Catálogo de strings + resolvedor de idioma + formatação `Intl`; nomes de passos no idioma original do conteúdo |
| Accessibility | Aplica — **ponto de atenção** | Um visualizador 3D é difícil de operar por teclado: timeline, câmera e velocidade precisam de controles por teclado; a narração precisa de legenda |
| Monitoring & Error Reporting | N/A enquanto local | Lite: só se o POC for publicado |
| UI Components | Aplica | — |
| External Integrations (ACL) | Aplica — **central** | Cada extrator (DeepMotion, Plask, Rokoko, modelos abertos) entrega um esqueleto e um formato diferentes (BVH/FBX/GLB, SMPL, MHR). Um adaptador converte cada um para o modelo interno de passo; o domínio nunca vê o formato do extrator |
| GoF — Strategy | Só se houver 2+ extratores de fato | Candidato natural, mas YAGNI até o segundo extrator existir |
| YAGNI / Performance | Aplica | — |

Deviations: nenhuma até agora.

---

<!-- Cole aqui o Appendix A literal -->
