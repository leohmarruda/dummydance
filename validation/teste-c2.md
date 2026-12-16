# Teste C2 — dá para extrair passos de dança de vídeo?

Testa a suposição **A1** (`assumption-log.md`). Decide o critério de corte C2 (`pre-checagem-viabilidade.md`).
Data de preparo: 2026-12-15 · Executor: Leo

---

## 1. Clipes

Licença conferida na página de cada vídeo em 2026-12-15: "Creative Commons Attribution license (reuse allowed)".
O conteúdo visual **não** foi conferido: o navegador de onde fiz a busca não reproduz vídeos do YouTube. Assista antes de recortar.

| # | Caso | Vídeo | Autor | Duração total | Trecho a usar |
|---|---|---|---|---|---|
| 1 | Solo | [Aulas de Forró Alone em Caruaru](https://www.youtube.com/watch?v=douulK9x1kA) (2011) | ruysalles | 48 s | 10–15 s com o corpo inteiro visível |
| 2 | Par, posição aberta | [Learn2LindyHop, Ch. 5 – Torque and Swivels](https://www.youtube.com/watch?v=0uZEOikDB-s) (2025, estúdio, fundo liso) | Doug Silton | 2:36 | 10–15 s do par dançando, sem cortes de câmera |
| 3 | Par, abraço fechado | [Valter e Fernandinha – Dançam Forró](https://www.youtube.com/watch?v=3C_qzlFxkP8) (2014) | Escola Valtertanz | 23 s | 10–15 s em abraço fechado |
| 4 | Mesmo passo, 2º ângulo | — | — | — | **Sem vídeo CC encontrado.** Gravar você mesmo, ou deixar para uma 2ª rodada |

Reservas, caso algum clipe seja ruim (licença **não** conferida): outros capítulos da série Learn2LindyHop (Ch. 10 Underarm Turn, Ch. 13 Swingout), e a busca do YouTube com o filtro Creative Commons.

**Critérios para escolher o trecho:** corpo inteiro no quadro, câmera parada, sem cortes, nenhuma outra pessoa cruzando a frente, ≤ 15 s (cabe no limite diário do Plask).

**Licença vs. termos do YouTube:** a CC BY resolve o direito autoral, mas o modo de baixar ainda esbarra nos termos do YouTube. Se quiser zerar o risco, peça o arquivo ao autor.

### Atribuição (obrigatória na CC BY)

Onde o resultado aparecer, use o formato: "*Título*", de *Autor* — link — licença CC BY (YouTube) — "movimento extraído e convertido em 3D".

---

## 2. Ferramentas

| Ferramenta | Cota grátis | Observação |
|---|---|---|
| DeepMotion Animate 3D | 60 créditos/mês, até 20 s/clipe, até 2 pessoas | Um par de 10 s gasta ~20 créditos. Desligar mãos e rosto |
| **RGB MoCap** (substitui o Plask) | Sem cota, roda local | App Windows open source (MIT) que reúne vários modelos (GVHMR, PromptHMR, FlowHMR etc.). Exige GPU NVIDIA e ~71 GB de disco. Pesos dos modelos com licenças próprias. Repo: github.com/toyxyz/toyxyz_RGBMocap |
| Via aberta no Colab (opcional) | Sem cota | Demo do SAM 3D Body ou GVHMR. Mais trabalho de preparo |

**Plano mínimo:** clipes 1–3 no DeepMotion (≈ 50 créditos com par em 10 s) e os mesmos clipes no RGB MoCap (sem cota; para os pares, testar o PromptHMR).

---

## 3. Como julgar

**Juiz:** de preferência, um dançarino que **não** viu os clipes originais; você conhece os vídeos e tende a "ver" o passo onde ele não está. Mostre só o boneco 3D (viewer da própria ferramenta), sem o vídeo lado a lado.

**Pergunta binária ao juiz:** "Que passo é este?" Conta como reconhecido se ele nomear o passo ou descrevê-lo corretamente.

### Planilha (uma linha por clipe × ferramenta × configuração)

Rode primeiro **sem** suavização: essa linha mede a qualidade bruta da extração. Se houver rerun, acrescente uma linha com suavização moderada; ela mostra o que o usuário veria. Compare as duas, sobretudo nos passos de pé rápidos.

| Clipe | Ferramenta | Config. (modelo / suavização / physics filter) | Reconhecido? (s/n) | Troca de identidade entre parceiros (s/n) | Corpos se atravessam (0 nenhum · 1 às vezes · 2 sempre) | Pé deslizando (0/1/2) | Tremor (0/1/2) | Tempo de processamento | Créditos/segundos gastos | Notas |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | RGB MoCap | | | — | — | | | | | |
| 1 | DeepMotion | | | — | — | | | | | |
| 2 | RGB MoCap | | | | | | | | | |
| 2 | DeepMotion | | | | | | | | | |
| 3 | RGB MoCap | | | | | | | | | |
| 3 | DeepMotion | | | | | | | | | |

---

## 4. Regra de decisão (proposta — ajuste antes de rodar)

| Resultado | Status da A1 | Próximo passo |
|---|---|---|
| Pelo menos 1 ferramenta tem clipes 1 **e** 2 reconhecidos | **Valid** para solo e posição aberta | Seguir para o M1 |
| ...e o clipe 3 também foi reconhecido | **Valid** também para abraço fechado | Seguir para o M1 sem restrição de escopo |
| Clipes 1 e 2 sim, clipe 3 não | Valid com ressalva | Seguir para o M1; abraço fechado vira limitação conhecida (**Accepted**) ou escopo Extended |
| Clipe 2 falha nas duas ferramentas | **Invalid** | Critério C2 não passa → não fazer, ou testar a via aberta antes de decidir |

Registre o resultado no `assumption-log.md` (status da A1) e uma linha no `execution-log.md`.

---

## 5. Achados durante o teste

- **2026-12-16 · DeepMotion, par:** o tremor vinha de **troca de identidade**: no Rotoscope Pose Editor, o esqueleto pula de um dançarino para o outro. Suavização não corrige isso. Marcar "Troca de identidade = s" na planilha. Implicação para a spec: rastrear quem é quem (caixa ou máscara por pessoa ao longo do vídeo) deve ser uma etapa separada, antes da reconstrução 3D de cada pessoa.
- **2026-12-16 · Plask:** não rodou bem no PC do Leo (problema local, causa não investigada). Plask sai do teste; DeepMotion fica como ferramenta principal. A regra de decisão (§4) continua válida: exige pelo menos uma ferramenta. Impressão inicial do Leo sobre o DeepMotion: "não perfeito, mas promissor" — ainda falta o julgamento formal da planilha.
- **2026-12-16 · RGB MoCap:** sem espaço em disco no PC do Leo agora. Instalação mínima (ExMR + FlowHMR + GVHMR) ≈ 41 GiB; PromptHMR soma ≈ 12 GiB (README do repo). Fica adiado; A1 pode fechar só com o DeepMotion (§4). A comparação com um pipeline que rastreia identidade passa a ser uma pergunta do M2, Fase B (escolha do extrator).

---

## 6. Resultado

**2026-12-16 — A1 = Valid**, julgada pelo Leo: "não perfeito, mas promissor", e suficiente com as correções do visualizador (`tools/step-viewer.html`: troca de dançarinos por trecho, suavização, corte, pose).

Limitações registradas:
- **Juiz não cego:** o Leo conhecia os clipes. Aceito para um POC Lite.
- **Uma ferramenta só:** DeepMotion. Plask não rodou; RGB MoCap adiado por falta de espaço em disco.
- **Correção manual necessária:** o custo dessa correção vira a suposição A8.
