# Pré-checagem de viabilidade — repositório 3D de passos de dança

Data: 2026-12-15 · Fase: antes do Módulo 0 · Destino: alimenta o §1.4 (mercado) e o Gate A (suposições) do framework v1.10

Legenda: (+) bem fundamentado · (~) plausível/incerto · (-) especulativo

---

## Critérios de corte definidos pelo Leo

- **C1** — Não fazer se já existir um projeto bom e parecido.
- **C2** — Não fazer se não for possível extrair o movimento de vídeo, ao menos de forma aproximada.

---

## C1 — O que já existe

| Projeto | O que faz | Dança a dois? | Usuários cadastram passos? | Vídeo → 3D? | Força/condução? |
|---|---|---|---|---|---|
| Dance Dance AR, iDance, Dance Reality, Choreo AR, Salsa XR | Bonecos 3D/AR com passos já animados; catálogo fechado | Não (iDance inclui salsa/bachata, mas como padrões solo) | Não | Não | Não |
| Avonya, DANCELAB | Vídeo + feedback por visão computacional | Não (DANCELAB menciona sincronia com parceiro) | Não | Não | Não |
| DanceLib | Biblioteca de 8.500+ **vídeos** em 11 danças a dois | Sim | Não informado | Não | Não |
| DanceSnap (Space no Hugging Face) | Protótipo: filma uma dança → avatar 3D rotacionável | Não | Sim (upload) | Sim | Não |
| DeepMotion Animate 3D, Plask, Rokoko Vision, Move.ai, Vmotionize | Ferramentas de mocap por vídeo (não são repositórios) | DeepMotion e Plask rastreiam várias pessoas; o guia do DeepMotion recomenda evitar contato próximo e cruzamentos | — | Sim | Não |
| **At Your Angle** (achado em 2026-12-16) | App 3D para aprendizes visuais de dança de salão: mocap de estúdio de 200+ passos de 9 danças americanas; ver só o condutor, só o conduzido ou os dois; mudar o ângulo e o zoom | **Sim** | Não (catálogo de estúdio) | Não | Não |
| DanceStepper | Notação Labanotation de dança de salão, visualizada em AR por humanoides | Sim | Sim (notação, não vídeo) | Não | Não |
| Mixamo, Sketchfab, MocapDancer, MoCap Online, Rokoko (13 danças grátis), packs de Unity/Unreal | Bibliotecas de animações (FBX) para jogos, com visualizador 3D grátis; downloads pagos em parte delas | Raro (a MocapDancer tem animações solo de swing e lindy) | Não; só o Sketchfab aceita upload genérico de modelos 3D | Não | Não |
| Site de Lindy Hop (Wingert et al., 2025) | Gramática 3D do lindy a partir de mocap: 15 posições, 11 famílias de movimentos | Sim | Não (pesquisa) | Não (mocap de estúdio) | Não |
| Espiral — Biblioteca Digital de Movimentos Dançados (UFRGS) | Acervo em vídeo da técnica de uma coreógrafa (Eva Schul) | Não informado | Não (acervo acadêmico) | Não | Não |
| Datasets: CoMPAS3D (salsa), ExPI e ReMoCap (lindy), LindyHop600K, MDD, DD100, InterDance | Dados de pesquisa de duetos em mocap | Sim | Não | Não | Não |
| Forró | Nada encontrado em 3D; só cursos em vídeo | — | — | — | — |

As bibliotecas da linha anterior (sugestão do Gemini) não mudam o C1. São acervos de loops e emotes para personagens de jogo, solo e sem didática. Para o POC, servem como referência de visualizador e como dados de teste.

**Conclusão C1 — (~) passa.** Não encontrei nenhum repositório **colaborativo** de passos de dança a dois que combine extração a partir de vídeo, forró e uma camada de condução/força. Ressalva: isto se baseia em ~10 buscas, e não encontrar não prova que não exista. A parte "biblioteca de vídeos de passos" já está ocupada (DanceLib); o diferencial teria de ser o 3D a dois + a condução.

---

## C2 — Extração a partir de vídeo

| Situação | Viabilidade | Base |
|---|---|---|
| **Solo, corpo inteiro visível** | (+) Viável hoje | Modelos abertos maduros: WHAM, GVHMR, SAM 3D Body (Meta, com checkpoints abertos; é por imagem, então vídeo precisa de suavização temporal, como faz o SAM-Body4D). O OpenCap Monocular, que parte do WHAM, mediu 4,8° de erro de rotação e 3,4 cm de translação frente a mocap com marcadores, mas só em marcha, agachamento e sentar-levantar, não em dança. |
| **Par em posição aberta** (giros, lindy aberto) | (~) Viável com erros | Os erros aparecem sobretudo em cruzamentos e troca de identidade entre os dois. |
| **Par em abraço fechado** (forró colado) | (~)/(-) O caso mais difícil | Há oclusão e contato contínuos. Os autores do CoMPAS3D registram que extrair esqueletos 3D de vídeo é especialmente difícil em danças de contato próximo. Métodos de pesquisa atacam o problema (SocialMirror, CVPR 2026; CloseInt; BUDDI; MultiPhys), mas existem como código de pesquisa, não como produto. |
| **Pés / footwork** | (~) Ponto fraco conhecido | Há trabalhos recentes dedicados só a melhorar os pés em mocap monocular, sinal de que o problema segue aberto. No forró, o trabalho de pés é central. |

**Conclusão C2 — passa para solo e posições abertas; para o forró fechado, é a suposição mais arriscada.** Teste barato no fim deste documento.

---

## Ativação de força / condução

**O que existe:** o OpenCap Monocular estima forças de reação do chão, momentos articulares e forças musculares a partir de um único celular. A validação cobre só uma pessoa e só tarefas simples.

**Por que a força de condução não sai do vídeo (+):** para cada dançarino, a aceleração do centro de massa fixa a **soma** das forças externas, mas não a sua divisão:

```
F_chão,esq + F_chão,dir + F_parceiro = m · (a_CM − g)
```

Uma equação vetorial e três forças desconhecidas: o sistema é indeterminado sem sensor (palmilha, placa de força, dinamômetro) ou sem uma hipótese forte. Existe pesquisa de forças a partir de vídeo para pessoa–objeto (Li et al., 2019); para pessoa–pessoa, não encontrei estudo validado.

**Alternativas viáveis:**

| Opção | Viabilidade | Comentário |
|---|---|---|
| a) **Anotação do instrutor** — setas de direção, momento e intensidade relativa (ex.: 1–3) sobre a timeline 3D | (+) | É o que a condução ensina na prática: direção e timing. Barato de construir. |
| b) **Proxy calculado** — aceleração do centro de massa do conduzido como indicador da condução recebida | (~) | Mostra *quando* algo mudou, não *quanto* veio do parceiro. Deve aparecer na interface com o rótulo "estimativa". |
| c) **Sensores** (IMU de relógio ou celular no punho) | (~) | Escopo Extended. |

---

## Instruções gravadas (estilo vídeo instrutivo)

Narração e anotações sincronizadas à timeline 3D, com câmera livre: (+) tecnicamente simples (gravação de áudio no navegador, marcadores, legendas). Exportar MP4 de um ângulo escolhido: (~) esforço moderado.

---

## Pontos cegos

1. **Licenças dos modelos.** O SMPL e os modelos que dependem dele (WHAM, GVHMR) têm, até onde sei, licença não comercial (não verificado nesta checagem). O SAM 3D Body / MHR tem licença própria (não verificada). Confirmar antes de decidir entre projeto comercial e não comercial.
2. **Direitos sobre vídeos.** Extrair movimento de vídeos de terceiros (YouTube, Instagram) envolve direito autoral e de imagem. Corpo e rosto em vídeo são dados pessoais (LGPD). Opção a avaliar: descartar o vídeo e guardar só o esqueleto.
3. **Partida a frio.** Um repositório colaborativo vale pelo conteúdo. Quem alimenta os primeiros passos: você, professores, escolas de forró?
4. **Valor pedagógico do 3D frente a vídeo lento ou espelhado.** Não verificado (~). É a suposição de valor; testar com alunos.
5. **Custo de GPU por vídeo processado.** Ainda sem número; medir no teste (Regra de Integridade de Entradas).

---

## Ferramentas freemium (conferido em 2026-12-15)

| Ferramenta | Plano gratuito | Várias pessoas | Fonte | Observação |
|---|---|---|---|---|
| Plask | 15 s de captura por dia; exporta FBX/GLB/BVH | Sim | Página oficial de preços | Confere com o Gemini |
| DeepMotion Animate 3D | 60 créditos/mês, clipes de até 20 s, uso só não comercial | Até 2 no plano gratuito | Agregadores ⚠️ + CG Channel (2023); página oficial não lida | Confere com o Gemini. Pessoas multiplicam o custo: um par de 10 s gasta 20 créditos (≈3 clipes de dupla por mês); mãos e rosto custam mais |
| Rokoko Vision | 30 s de processamento **por mês** | Não verificado | Página oficial | **Corrige o Gemini**, que falava em teste único de ~30 s |
| Mixamo | Grátis com conta Adobe | — | Não verificado nesta checagem | Biblioteca, não extrai movimento de vídeo |

Somados, os planos gratuitos cobrem o teste de 4 clipes em poucos dias. A via aberta (GVHMR/WHAM/SAM 3D Body no Colab) não tem cota; com o projeto não comercial, a licença do SMPL tende a permitir o uso (~, ler o texto da licença: o uso permitido pode se restringir a pesquisa, ensino e arte não comerciais).

---

## Decisões tomadas após a pré-checagem (2026-12-15)

- **Escopo de danças:** geral (solo e a dois). O abraço fechado passa a ser um caso entre vários, não o caso central.
- **Fins:** não comercial.
- **Ambição atual:** POC.

---

## Teste barato proposto (decide o C2)

> Protocolo detalhado, com os clipes CC BY escolhidos: `validation/teste-c2.md`.

- **Clipes (10–20 s cada):** (1) passo básico solo; (2) par em posição aberta com giro; (3) par em abraço fechado (forró, por exemplo); (4) o mesmo passo do clipe 3 filmado de um segundo ângulo.
- **Ferramentas:** Plask (15 s/dia) e DeepMotion (2 pessoas no plano gratuito) + uma via aberta (demo do SAM 3D Body ou GVHMR no Colab).
- **Critério binário (proposta, ajustar):** um dançarino que conhece o passo o reconhece no boneco, sem ver o vídeo, em pelo menos 3 de 4 clipes.
- **Registrar:** troca de identidade, interpenetração dos corpos, pé deslizando, tempo e custo por clipe.
- **Saída:** primeira linha do `assumption-log.md` (Gate A).

---

## Fontes

- OpenCap Monocular (arXiv 2603.24733): https://arxiv.org/abs/2603.24733 · lançamento: https://mobl.mech.utah.edu/opencap-monocular-released/
- OpenCap (PLOS Comp Bio, 2023): https://pmc.ncbi.nlm.nih.gov/articles/PMC10586693
- SAM 3D Body: https://github.com/facebookresearch/sam-3d · SAM-Body4D: https://arxiv.org/html/2512.08406v1
- SocialMirror (CVPR 2026): https://arxiv.org/html/2604.13581v1
- MultiPhys: https://arxiv.org/html/2404.11987v1
- CoMPAS3D: https://arxiv.org/html/2507.19684v1 · dataset: https://huggingface.co/datasets/Rosie-Lab/compas3d
- MDD (duetos, 15 gêneros): https://arxiv.org/html/2508.16911v1
- Harmony4D: https://arxiv.org/pdf/2410.20294
- Lindy Hop 3D (Wingert et al.): https://homepage.univie.ac.at/christoph.reuter/unterwegs/DGM2025_Wingert_Williams_Cui_Reuter.pdf
- Plask (preços): https://plask.ai/pricing · Rokoko Vision: https://rokoko.com/products/video · DeepMotion, plano gratuito (2023): https://www.cgchannel.com/2023/10/deepmotion-launches-deepmotion-animate-3d-5-0/ · agregador ⚠️: https://www.softwaresuggest.com/deepmotion/pricing
- MocapDancer no Sketchfab (exemplo de swing): https://www.sketchfab.com/3d-models/am-electro-swing-2-113-bpm-dance-animation-6d7ec2e21aff494cb0d45b3999ecdba4
- DeepMotion (guia de várias pessoas): https://deepmotion.com/post/multi-person-tracking-guide · review ⚠️: https://wavespeed.ai/blog/3d-model-access/deepmotion-review/
- DanceSnap: https://jfand-dancesnap-3d-groove-guru.static.hf.space/index.html
- DanceLib: https://apps.apple.com/cy/app/dancelib/id6670781631
- Dance Dance AR: https://rawg.io/games/dance-dance-ar · iDance: https://3d4medical.com/apps/idance
- Li et al. 2019, forças pessoa–objeto: https://arxiv.org/abs/1904.02683
