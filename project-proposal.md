# Project Proposal — DummyDance

> **Módulo 1 concluído em 2026-12-16.** Rascunho do Claude com as decisões do Leo registradas em cada seção. Decisão do §1.8: **proceed**.
> Nada aqui é decisão até o Leo confirmar. **[Decidir]** marca o que é dele; **[Open Gate]** marca as pausas obrigatórias do framework.
> Problema e público são hipóteses: ainda não foram validados com ninguém.
> Legenda: (+) bem fundamentado · (~) plausível/incerto · (-) especulativo

---

## 1.1 Ponto de partida

Ideia crua, já com pré-checagem feita (`pre-checagem-viabilidade.md`). Três decisões já tomadas: danças em geral, projeto não comercial e escopo de POC. A extração a partir de vídeo (A1) está em teste (`validation/teste-c2.md`).

---

## 1.2 Definição do problema (hipótese)

**Problema:** aprender um passo de dança, sobretudo a dois, por vídeo é difícil.
- O ângulo é fixo, e um corpo esconde o outro.
- É difícil isolar o que um dos dois faz.
- A condução — direção, momento e intensidade do que o condutor comunica — é invisível no vídeo.
- Os passos ficam espalhados em vídeos soltos, sem nome padronizado, nível ou pré-requisitos.

**Quem tem o problema (hipótese):**
- Alunos de dança social, de iniciante a intermediário, que revisam passos entre as aulas.
- Professores que querem material de apoio para a turma.

**Como lidam hoje (hipótese):** gravam a aula no celular, reveem o vídeo, perguntam de novo ao professor, procuram no YouTube.

**Mundo com o problema resolvido:** o aluno abre o passo, gira a câmera, vê pelo ângulo de quem conduz ou de quem é conduzido, isola um dos dançarinos, desacelera, vê as setas de condução e ouve a explicação do professor.

> **Decidido (Leo, 2026-12-16):** o problema principal é **(a) ver o passo de qualquer ângulo**. Condução e organização ficam para depois do POC.

---

## 1.3 Geração de soluções

Abordagens diferentes entre si, não variações da mesma:

| # | Abordagem | Como funciona | Depende de A1? | Força | Fraqueza |
|---|---|---|---|---|---|
| A | **Repositório colaborativo 3D** (ideia original) | Qualquer pessoa sobe um vídeo; o sistema extrai o 3D; a comunidade anota | Sim | Escala; acervo aberto | Partida a frio; moderação; qualidade irregular |
| B | **Ferramenta de autoria do professor** | O professor transforma o próprio vídeo numa "aula 3D" (manequins + narração + setas de condução) e compartilha um link com a turma | Sim | Cada professor traz o próprio conteúdo e o próprio público, sem partida a frio; direitos resolvidos (vídeo dele) | Depende de convencer professores |
| C | **Camada sobre o vídeo, sem 3D** | Player com espelho, câmera lenta, loop, narração e setas de condução desenhadas sobre o vídeo | **Não** | Testa o valor da condução sem o risco técnico | Não resolve ângulo nem oclusão |
| D | **Catálogo estruturado de passos** | Gramática de passos (nome, família, posição, pré-requisitos), com vídeo ou 3D só como ilustração | Não | Organização; liga passos entre si | Valor depende de curadoria |

**Reformulação do problema:** "o difícil não é ver o passo, é sentir a condução". Essa leitura leva a:

| # | Abordagem | Como funciona |
|---|---|---|
| E | **Biblioteca de padrões de condução** | Cada entrada mostra só o essencial da condução (setas, tempo e intensidade sobre 2 manequins simples), comparável entre danças |

**Recomendação do Claude (~):** **B** como núcleo do POC, com metadados mínimos de **D**; **A** fica para o tier Full.
- B resolve a partida a frio e os direitos sobre vídeo (A6).
- B testa diretamente as suposições A2 (valor do 3D) e A3 (anotação de condução).

**Ponto cego a registrar:** se a A1 falhar, a abordagem **C** sobrevive e preserva a camada de condução. Seu critério original era "não fazer se não extrair de vídeo". Vale decidir agora se isso significa abandonar o projeto ou pivotar para C.

> **[Open Gate]** Alguma abordagem que a tabela não cobre? Alguma restrição (tempo, interesse, quem testaria) que mude a escolha?
>
> **Decidido (Leo, 2026-12-16):** abordagem **B**. A abordagem C foi rejeitada ("não é boa o bastante"): **é B ou nada**, sem plano alternativo. A A1 passou, então o caminho B segue aberto.

---

## 1.4 Mercado e valor

**Usuário-alvo:** professores de dança social e de salão, e os alunos deles. **Alcance: internacional (decisão do Leo, 2026-12-16).** Idioma inicial e a forma do multilíngue ficam para o §2.3a; o nome já precisa funcionar em inglês.

**Proposta de valor (rascunho, ajustada ao problema escolhido):** "Veja o passo do seu professor de qualquer ângulo, a partir de um vídeo comum."

**Diferenciais:**
- 3D **a dois** a partir de vídeo comum;
- camada de condução;
- narração do professor sincronizada;
- não comercial, com licença aberta.

**O que já existe e onde falha** (detalhe em `pre-checagem-viabilidade.md`):

| Categoria | Exemplos | O que falta |
|---|---|---|
| **Concorrente mais próximo** | **At Your Angle** — dança de salão em 3D, ver condutor/conduzido/ambos, de qualquer ângulo | Catálogo fechado de estúdio, só 9 danças de salão americanas; o professor não cria os próprios passos. **Resolve o problema escolhido, mas só para o próprio catálogo** |
| Apps com bonecos 3D/AR | Dance Dance AR, iDance, Dance Reality, DanceStepper | Catálogo fechado ou notação manual; quase tudo solo |
| Bibliotecas de vídeo | DanceLib | Sem 3D; sem condução |
| Mocap por vídeo | DeepMotion, Plask, Rokoko | São ferramentas, não ensinam |
| Acervos de pesquisa | Gramática 3D do Lindy Hop (Wingert et al.); Espiral — Biblioteca Digital de Movimentos Dançados (UFRGS, vídeo da técnica de Eva Schul) | Não colaborativos; um estilo ou um autor só |

**Posicionamento (Leo, 2026-12-16):** popular e gratuito para quem assiste; no POC, o professor processa o vídeo com a própria cota de uma ferramenta de mocap e sobe o `.glb` (ADR-003); contra o At Your Angle, que parece mais voltado ao público de alto nível (impressão, não verificada).

**Diferencial, refeito depois do At Your Angle (~):** o problema "ver de qualquer ângulo, a dois" já tem solução de estúdio para dança de salão. O que sobra para este projeto é **o professor criar o passo a partir do próprio vídeo, em qualquer estilo** (forró, lindy hop...), sem estúdio de mocap. Se isso não for valorizado, o C1 cai.

**Possível problema de incentivo (~):** muitos professores vendem cursos. Um acervo aberto e gratuito pode competir com a renda deles. A abordagem B contorna isso parcialmente: o professor controla o próprio material e com quem compartilha.

---

## 1.5 Nome

**Restrição nova (Leo, 2026-12-16):** o projeto é internacional, então o nome precisa funcionar em inglês. Passoteca e Passário saem. Sugestão do Leo: algo como "Dance Dummies".

Critérios: legível, distinto, honesto, durável. Checagem de colisão: busca web por nome em 2026-12-16; **domínios e marcas registradas ainda não checados**.

| Candidato | Ideia | Legível | Distinto | Honesto | Durável | Resultado |
|---|---|---|---|---|---|---|
| **Dance Dummies** | bonecos que dançam, à maneira de bonecos de teste | ✓ | ~ nenhum app com esse nome achado, mas fica perto da marca de livros "For Dummies", que também ensina iniciantes | ~ "dummy" também quer dizer "bobo"; pode soar como "dança para leigos" | ✓ | **Passa com risco** de confusão de marca (não sou advogado) |
| **StepAround** | ver o passo dando a volta nele | ✓ fácil para quem fala português ou inglês | ✓ nenhuma colisão achada | ✓ descreve o problema escolhido | ✓ | **Passa** |
| **DummyDance** (proposta do Leo) | bonecos que dançam | ✓ | ~ existe um jogo de ritmo para iPhone chamado "Dummy Dancing" (projeto pequeno, poucas avaliações, outra categoria); menos perto da marca "For Dummies" que "Dance Dummies" | ~ "dummy" também quer dizer "bobo", mas aqui o tom brincalhão combina com "popular e gratuito" | ✓ | **Passa com ressalvas** |
| Dancequins | dance + mannequins | ~ pronúncia ambígua | ✓ nenhuma colisão achada | ✓ | ✓ | Passa, mas é o mais fraco |
| At Any Angle | o problema escolhido | ✓ | ✗ quase igual ao concorrente "At Your Angle" | ✓ | ✓ | Reprovado |
| Passoteca / Passário | (rodada anterior) | ✗ só em português | ✓ | ✓ | ✓ | Reprovados pela nova restrição |

**Recomendação (~):** **StepAround**, que descreve exatamente o problema escolhido sem risco de marca. Dance Dummies é o mais simpático; se for o escolhido, vale checar a marca "Dummies" antes de registrar domínio.

> **[Open Gate]** Alguma associação cultural, convenção sua de nomes ou questão de posicionamento que os 4 critérios não pegam?
>
> **Decidido (Leo, 2026-12-16): DummyDance** (ADR-002, com os motivos dos descartes). Pendente: checar domínio e marca.

---

## 1.6 Escopo

| Tier | Conteúdo (proposta) |
|---|---|
| **Core = POC** | **1 passo de ponta a ponta + 2 a 4 passos de catálogo.** Vídeo → 3D por ferramenta externa (exportado à mão) → visualizador web com 1–2 manequins: câmera livre, velocidade, loop, espelhar, isolar um dançarino → setas de condução anotadas à mão na linha do tempo → narração gravada e sincronizada. Catálogo mínimo com nome, dança, nível e crédito/licença. Sem contas, sem upload público. |
| Full | Professores cadastram passos (abordagem B); extração integrada ao site; contas; busca; licença concedida no envio (A6). |
| Extended | Repositório aberto (abordagem A); gramática de passos (D); força estimada ou sensores; comparar o aluno com o passo. |

> **[Open Gate]** Algo nos seus objetivos que mude a leitura desses tiers?
>
> **[Decidir]** Confirmar Core = POC acima.

---

## 1.7 Saída

Este arquivo, depois das decisões marcadas.

---

## 1.8 Avaliação crítica — `PROMPT_CHALLENGE_IDEATION` (rodado pelo Claude)

**1. Três razões mais fortes para falhar:**
- (~) A extração em dança a dois sai ruim o bastante para o boneco **confundir** em vez de ajudar (A1).
- (~) Manequins perdem o que faz a dança: peso, tensão da estrutura, estilo. Quem aprende pode preferir o vídeo real (A2).
- (~) Ninguém alimenta o acervo: professores não têm incentivo para preparar material aberto, e parte deles vende cursos.

**2. A suposição que mais estraga se for falsa:** **A2** (o 3D ajuda a aprender). A A1 decide *como* fazer; a A2 decide *se vale* fazer.

**3. Versão mais simples com o mesmo objetivo central:** a abordagem C — vídeo + setas de condução + narração, sem 3D. Testa a camada de condução em poucos dias e não depende da A1.

**4. O que provavelmente não estou vendo por estar perto demais:** a origem do problema é a experiência de quem faz aula. Talvez a dor principal seja **lembrar o passo entre as aulas**, e não vê-lo em 3D. Isso se resolve com algo muito mais simples (caderno de passos com o vídeo da aula). Vale perguntar a 3 colegas de turma qual é a dor real antes do M2.

**Decisão (Leo, 2026-12-16): proceed.**
- A1 passou e a abordagem B foi escolhida (C rejeitada).
- Recomendação: **proceed**, com dois avisos: o At Your Angle já resolve o problema escolhido para dança de salão de estúdio (o diferencial fica sendo o professor criar a partir do próprio vídeo, em qualquer estilo); e a A8 (custo de corrigir a extração) passa a ser a suposição mais arriscada depois da A2.

---

## Próximo: Gate A (prévia)

**Definição de sucesso (proposta, binária):** "Um dançarino que não conhece o passo consegue executá-lo de forma reconhecível pelo professor usando só a página do POC, em até 15 minutos." Ajustar o tempo.

As suposições A1–A6 já estão semeadas no `assumption-log.md`. A pergunta do ponto 4 acima (qual é a dor real) é candidata a A7.
