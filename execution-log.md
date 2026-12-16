# Execution Log — DummyDance

**Loop counter:** `M4 loop-backs: 0 | consecutive M5 No-Go: 0`

## M0 — Bootstrap (2026-12-15)

- Tier de esforço declarado: **Lite**. Motivo: o Leo quer só um POC. A estimativa de ≤ 1 semana é suposição, não medida; se o M2 mostrar esforço maior, reabrir o tier com motivo registrado aqui.
- Personal-tool flag: **não**. O POC será testado com outros dançarinos.
- ADR tooling: adr-tools em markdown (ADR-000).
- Restrição registrada: projeto não comercial (ADR-001).
- `patterns.md`: revisão do §0.4 feita; falta colar o Appendix A literal.
- `/prompts/`: falta copiar os templates do Appendix B; stub de `PROMPT_CONTEXT` criado.

### Teste C2 preparado (2026-12-15)

- Clipes do teste: vídeos CC BY do YouTube (escolha do Leo). Protocolo em `validation/teste-c2.md`.
- Clipe 4 (segundo ângulo) sem fonte CC; fica para gravação própria ou 2ª rodada.
- A6 adicionada ao `assumption-log.md` (origem licenciada dos vídeos).

### Teste C2 em andamento (2026-12-16)

- DeepMotion: resultado "promissor, não perfeito"; troca de identidade entre parceiros vista no Rotoscope Pose Editor.
- Plask descartado: não rodou bem no PC do Leo. Teste segue com uma ferramenta (permitido pela regra do §4 de `validation/teste-c2.md`).

### Ferramenta de teste: visualizador (2026-12-16)

- `tools/step-viewer.html`: visualizador de .glb/.bvh no navegador (play, velocidade, quadro a quadro, espelho, esqueleto, cor por dançarino, loop de trecho), publicado como artifact. Pedido do Leo para ver os exports do DeepMotion.
- **Desvio consciente do framework:** é código antes do M3. Classificado como utilitário de validação (apoia o teste C2 e o julgamento), não como código de produto. Se for reaproveitado no POC, entra pelo M2/M3 com spec e testes, não como está.

### Decisões do M1 (2026-12-16)

- A1 = Valid, julgada pelo próprio Leo (viés registrado).
- Problema principal: ver o passo de qualquer ângulo. Abordagem B; C rejeitada ("B ou nada"). Projeto internacional → nome em inglês.
- Achado de mercado: At Your Angle (dança de salão em 3D de estúdio, ver de qualquer ângulo). C1 se estreita: o diferencial é o professor criar a partir do próprio vídeo, em qualquer estilo.

### M1 fechado, Gate A em rascunho (2026-12-16)

- Nome: DummyDance (ADR-002). M1: proceed.
- Custo: opção A — professor usa a própria cota e sobe o `.glb`; o site não processa vídeo (ADR-003).
- Gate A: definição de sucesso e A2, A8, A9, A10 como mais arriscadas; A3 e A4 Accepted (fora do POC / absorvida pela A9).
- Repositório renomeado de `passos-3d` para `dummydance`.

### Gate A aceito; M2 Fase A em rascunho (2026-12-16)

- Definição de sucesso confirmada. Tempo semanal do Leo ainda não informado.
- §2.3a: multilíngue com detecção automática (ADR-004, detalhes a confirmar).
- `spec.md` Fase A em rascunho; A2 e A6 vencem no checkpoint da Fase A.

### Fase A: decisões (2026-12-16)

- F6 (narração) no Full; idiomas EN + PT-BR, padrão EN (ADR-004 final); sem restrição adicional no Open Gate.
- Tempo do Leo: 6 h/semana — gatilho para reabrir o tier Lite registrado no `assumption-log.md`.
- A6 Valid para o POC. A2: protocolo em `validation/teste-a2.md`; bloqueia a Fase B.

### Viabilidade do MVP: rodada 2 de mocap (2026-12-16)

- Leo quer confirmar a viabilidade com critério mais exigente: movimentos simples a dois, suaves, com edição mínima, em ferramentas web atuais.
- Nova A11; protocolo `validation/teste-mocap-r2.md` (gravação controlada; M0–M3; DeepMotion, QuickMagic, Plask).
- Ordem: A11 antes da A2. A Fase B do M2 continua bloqueada.

### 2026-12-16 — Visualizador preparado para a rodada 2

- Abre .fbx (QuickMagic grátis só exporta FBX), além de .glb e .bvh. Carregamento de FBX real ainda não testado (sem arquivo de amostra).
- "Measure this file": tremor (mm, escalado a 1,70 m), deslizamento do pé (cm/s) e trocas prováveis por arquivo; sem limiares calibrados, só para comparar ferramentas no mesmo clipe.
- Pose mode também move articulações (T), não só gira (R).
- Testes headless: métricas conferidas num arquivo com ruído conhecido; mover/desfazer ok; sem erros.

### Revisão do visualizador e preparo dos testes A11/A2 (2026-12-16)

- Corrigido: exportação fora do Claude (download normal do navegador); troca de dançarinos quando os dois esqueletos ficam sob o mesmo nó; deslizamento do pé usa um ponto de cada perna; tremor ignora os dedos (medidas anteriores de tremor não são comparáveis).
- Teste automático em `tests/` (`npm install`, depois `npm test`; usa o Chrome instalado e precisa de internet). Planilhas em `validation/resultados/`.
- **A10 ainda aberta:** `Lindy Hop in a day- 6 count basics_default.glb` abre com **1** dançarino só.
- Limitação: arquivos .bvh tocam, mas "Measure this file" não os mede. Para comparar ferramentas, usar .glb ou .fbx.

### Compressões Lite previstas (§0.1), a confirmar quando cada módulo chegar

- M2D: só o Passe A.
- Spec de uma página.
- M5 substituído por 3 testes informais.
- CI opcional → script de smoke test manual.
- §3.4a reduzido a checagens automáticas + passe por teclado do fluxo principal.
- §2.14b: só se o POC for publicado.
