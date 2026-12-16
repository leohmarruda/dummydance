# Teste de mocap — rodada 2: dá para um MVP com as ferramentas web de hoje?

Testa a suposição **A11** (`assumption-log.md`): *movimentos simples a dois saem suaves, com edição mínima, em pelo menos uma ferramenta web atual.*
É um critério mais exigente que o da A1 ("reconhecível com correção") — pedido do Leo em 2026-12-16.
Preparado em 2026-12-16 · Executor: Leo

---

## 1. Gravação (melhor caso controlado)

O objetivo é saber se **a melhor gravação possível** funciona. Se falhar mesmo assim, não é viável hoje.

- **Vídeo próprio** (A6 resolvido): você e um par, ou um casal de colegas.
- **Câmera:** celular no tripé, parada, na horizontal, 1080p, 30 ou 60 fps.
- **Posição:** 3–4 m de distância, na altura do quadril, a **45°** do casal (de frente, um corpo esconde o outro; de lado também).
- **Enquadramento:** os dois corpos inteiros sempre no quadro, com folga, pés incluídos.
- **Roupa:** um de roupa escura, outro de roupa clara; nada largo demais.
- **Fundo e luz:** fundo liso, boa luz, ninguém mais passando.
- **Início de cada clipe:** 1 s parados, lado a lado, sem se tocar (ajuda a ferramenta a identificar cada pessoa).
- **Duração:** 10–15 s por clipe.

## 2. Movimentos (dificuldade crescente)

| # | Movimento | Por que |
|---|---|---|
| M0 | Cada um faz o passo básico **sozinho** (controle) | Separa problema de "duas pessoas" de problema de "pé rápido" |
| M1 | Básico em **posição aberta**, de mãos dadas a um braço de distância | Caso a dois mais fácil |
| M2 | Básico de forró em **abraço fechado** | O caso central do forró, o mais difícil para o tracking |
| M3 | **Giro simples** por baixo do braço | Cruzamento e troca de posição: maior risco de troca de identidade |

## 3. Ferramentas

| Ferramenta | Cota grátis (fontes de terceiros, conferir na hora) | Duas pessoas no grátis? | Formato no grátis | Observação |
|---|---|---|---|---|
| **DeepMotion** | 60 créditos/mês, clipes até 20 s | Sim (até 2) | GLB | Já testado; par de 10 s ≈ 20 créditos |
| **QuickMagic** | 50 créditos/mês, clipes até 30 s | **Não confirmado** (uma fonte diz que é só nos planos pagos) | Só FBX no grátis | O visualizador ainda não abre FBX (ver §6) |
| **Plask** | 15 s por dia | Sim | GLB, BVH, FBX | Não rodou no seu PC: tente outro navegador (Chrome com aceleração de hardware ligada) ou outro computador |
| **Rokoko Vision** | 30 s por mês | Não confirmado | — | Só se sobrar tempo |
| Move One | 30 créditos únicos | **Não**: uma pessoa por câmera | — | Fora do teste |
| RGB MoCap (local) | Sem cota | Sim (PromptHMR) | BVH, FBX | Adiado: falta espaço em disco |

**Orçamento:** M1–M3 a dois no DeepMotion ≈ 60 créditos = a cota do mês inteiro. Rode o M0 no Plask ou no QuickMagic.

## 4. Medidas (uma linha por movimento × ferramenta)

| Movimento | Ferramenta | Trocas de identidade (nº) | Tremor (0/1/2) | Pé deslizando (0/1/2) | Corpos se atravessam (0/1/2) | Reconhecível sem editar? (s/n) | **Tempo de edição até ficar aceitável** | Créditos gastos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| M0 | | | | | — | | | | |
| M1 | | | | | | | | | |
| M2 | | | | | | | | | |
| M3 | | | | | | | | | |

- **Trocas de identidade:** use "Find likely swaps" no visualizador e confirme olhando as cores.
- **Tempo de edição:** cronômetro desde abrir o arquivo até exportar uma versão que você publicaria.

## 5. Regra de decisão (proposta — ajuste antes de gravar)

"Edição mínima" = **≤ 2 min de edição** por clipe de 15 s, **0 trocas de identidade** que exijam correção manual e tremor ≤ 1.

| Resultado | Leitura |
|---|---|
| M1 **e** M2 dentro da edição mínima em pelo menos uma ferramenta | **A11 Valid** → MVP viável com ferramentas web de hoje |
| Só M1 dentro da edição mínima; M2 precisa de muita edição | **Valid com escopo reduzido**: MVP só com posição aberta; abraço fechado vira limitação conhecida |
| Nem M1 passa sem edição pesada (> 10 min) | **A11 Invalid** → não é viável como MVP hoje. Opções: pausar e reavaliar quando as ferramentas melhorarem; ou testar um pipeline local que rastreia identidade (RGB MoCap/PromptHMR), sabendo que isso tira o processamento das mãos do professor comum |

M3 não decide nada; mostra até onde dá para ir.

## 6. Visualizador para este teste (atualizado em 2026-12-16)

- **Abre .glb, .fbx e .bvh**, então serve para DeepMotion, QuickMagic (FBX no grátis) e Plask.
- **"Measure this file"** dá, por dançarino, o **tremor** (ruído quadro a quadro das articulações, em mm, escalado para um corpo de 1,70 m) e o **deslizamento do pé** (velocidade horizontal do pé quando está no chão, em cm/s), mais o número de trocas prováveis. "Copy as text" cola na planilha. Use os números para **comparar ferramentas no mesmo clipe**; ainda não há limiar calibrado para "bom" ou "ruim".
- **Pose mode** agora gira (R) e também **move** articulações (T), com a mesma mistura em ± quadros.

Acrescente à planilha do §4 as colunas **Tremor medido (mm)** e **Deslizamento medido (cm/s)**.
