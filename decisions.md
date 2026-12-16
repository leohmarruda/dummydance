# Decisions — DummyDance

Formato: adr-tools, markdown neste arquivo (ADR-000).

---

## ADR-000 — Ferramenta de ADR

- **Decision:** ADRs em markdown no estilo adr-tools, em `decisions.md`; a CLI é opcional.
- **Context:** projeto Lite e solo; precisa de log de decisões desde o M0.
- **Pattern baseline:** —
- **Alternatives:** Log4brains (interface web navegável).
- **Rationale:** zero setup; mesmo padrão dos demais projetos do portfólio; um histórico curto não justifica interface.
- **Reversibility:** Easy
- **Consequences:** o Git é o histórico das decisões. Migrar para Log4brains se o projeto subir para Standard e o histórico crescer.

---

## ADR-001 — Projeto não comercial

- **Decision:** o projeto é não comercial.
- **Context:** decisão do Leo em 2026-12-15. Determina quais extratores de movimento e planos gratuitos podem ser usados.
- **Pattern baseline:** —
- **Alternatives:** comercial (exige licença comercial do extrator ou modelo com licença permissiva).
- **Rationale:** é um POC. Permite usar o plano gratuito do DeepMotion (restrito a uso não comercial) e, possivelmente, modelos de licença acadêmica baseados em SMPL (WHAM, GVHMR) — verificar o texto da licença antes de depender deles.
- **Reversibility:** Costly — virar comercial pode forçar a troca do pipeline de extração.
- **Consequences:** qualquer mudança para comercial reabre a escolha de extrator e esta ADR.

---

## ADR-002 — Nome do projeto: DummyDance

- **Decision:** o projeto se chama **DummyDance** (Leo, 2026-12-16).
- **Context:** projeto internacional e popular/gratuito; o nome precisa funcionar em inglês (M1, §1.5).
- **Pattern baseline:** —
- **Alternatives:** StepAround (recomendado pelo Claude; descartado pelo Leo em favor de um tom mais brincalhão), Dance Dummies (perto da marca de livros "For Dummies"), Dancequins (pronúncia ambígua), At Any Angle (quase igual ao concorrente "At Your Angle"), Passoteca e Passário (só funcionam em português).
- **Rationale:** tom brincalhão que combina com "popular e gratuito"; descreve os bonecos que dançam.
- **Riscos aceitos:** existe um jogo de ritmo para iPhone chamado "Dummy Dancing" (pequeno, outra categoria); "dummy" também quer dizer "bobo". Domínio e marca ainda não checados.
- **Reversibility:** Easy agora; Costly depois de publicar e registrar domínio.
- **Consequences:** checar domínio e marca antes de publicar qualquer coisa com o nome.

---

## ADR-003 — POC sem processamento de vídeo no servidor

- **Decision:** no POC, o professor processa o vídeo na própria conta de uma ferramenta de mocap (ex.: cota grátis do DeepMotion) e sobe o `.glb` pronto. O site só visualiza, edita e guarda.
- **Context:** posicionamento popular e gratuito para quem assiste (2026-12-16) + projeto não comercial (ADR-001). Processar vídeo custa créditos ou GPU.
- **Pattern baseline:** External Integrations (ACL) — o adaptador lê o `.glb` de cada ferramenta.
- **Alternatives:** (B) conta do professor ligada ao site por chave própria (BYOK); (C) site vende créditos — conflita com o ADR-001 e com as licenças não comerciais; (D) créditos grátis bancados por doações ou editais.
- **Rationale:** custo zero de processamento para o site, nenhuma decisão anterior muda, e testa a A9 diretamente.
- **Reversibility:** Easy (B pode ser adicionada no tier Full sem desfazer nada).
- **Consequences:** mais atrito para o professor (dois sites); a A8 (custo da correção) e a A9 (quantos passos a cota grátis rende) viram centrais.

---

## ADR-004 — Plataforma multilíngue com detecção automática

- **Decision:** multilíngue, com detecção automática de idioma (resposta do Leo ao §2.3a, 2026-12-16). Inglês e português do Brasil no POC (espanhol no Full); padrão e reserva: inglês; tradução escrita pelo Leo, com tradução automática só como rascunho revisado. Detalhes em `spec.md` §2.3a.
- **Context:** projeto internacional (M1).
- **Pattern baseline:** Internationalization (Appendix A) — agora aplica.
- **Alternatives:** monolíngue agora com multilíngue nomeado para o Full.
- **Rationale:** reformar a internacionalização depois que a interface existe é caro; o POC tem pouca interface, então o custo agora é baixo.
- **Reversibility:** Costly.
- **Consequences:** nenhum texto fixo na interface desde o primeiro commit de UI; URLs por idioma com `hreflang`; checagem de chaves faltantes; testar o layout com o texto em português.
