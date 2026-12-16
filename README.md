# DummyDance

POC de um repositório de passos de dança visualizados em 3D por manequins. Os passos podem vir de vídeo, recebem a narração do instrutor e uma camada de anotação da condução.

## Estado

| Item | Valor |
|---|---|
| Framework | v1.10 |
| Tier de esforço (§0.1) | **Lite** — POC, estimativa ≤ 1 semana (estimativa ainda não medida; ver `execution-log.md`) |
| Personal-tool flag | **Não** — o POC serve para testar com outros dançarinos |
| Escopo de danças | Geral (solo e a dois) |
| Fins | Não comercial (ADR-001) |
| Módulo atual | M0 e M1 concluídos; Gate A em rascunho (`assumption-log.md`) |

## Arquivos

| Arquivo | Papel | Preenchido em |
|---|---|---|
| `project-proposal.md` | Saída do M1 | M1 |
| `pre-checagem-viabilidade.md` | Critérios de corte C1/C2, mercado, teste barato | Pré-M0 (absorvido por `project-proposal.md` §1.4 e pelo Gate A) |
| `decisions.md` | Log de ADRs | M0 em diante |
| `patterns.md` | Registro de padrões (Appendix A) + revisão do M0 | M0 |
| `assumption-log.md` | Suposições mais arriscadas | Gate A (candidatas já semeadas) |
| `spec.md` | Spec de uma página (Lite) | M2 |
| `dev-plan.md`, `execution-log.md` | Plano e desvios | M3 |
| `ops.md` | Monitoramento | §2.14b |
| `/design/`, `/prompts/`, `/validation/` | Design, prompts, validação | M2D, M0/M3, M5 |
