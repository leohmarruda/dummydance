# Spec — DummyDance (tier Lite: uma página)

> **M2, Fase A — decisões do Leo registradas em 2026-12-16.** As fases B–D entram depois do checkpoint da Fase A.

## 2.1 Definição

DummyDance é um site gratuito onde quem está aprendendo vê um passo de dança, solo ou a dois, em 3D e de qualquer ângulo. Os passos vêm de vídeos comuns: o professor processa o vídeo numa ferramenta de mocap, corrige o resultado no editor do DummyDance e publica. No POC, só o Leo publica: o catálogo tem 3–5 passos e não há contas nem envio público.

## 2.2 Funcionalidades

| # | Funcionalidade | Tier |
|---|---|---|
| F1 | **Página do passo:** visualizador 3D com câmera livre e vistas prontas, velocidade (0,25–1×), quadro a quadro, loop de trecho, espelho, esconder um dançarino, cor por dançarino | **Core** |
| F2 | **Catálogo:** lista dos passos com nome, dança, nível e crédito/licença | **Core** |
| F3 | **Editor do autor:** troca de dançarinos, suavização, corte, pose de articulação, exportação do `.glb` (já existe em `tools/step-viewer.html`; no POC roda só na máquina do Leo) | **Core** |
| F4 | **Multilíngue** com detecção automática do idioma (ver §2.3a) | **Core** |
| F5 | **Crédito e licença** visíveis em cada passo (CC BY ou vídeo do próprio autor; A6) | **Core** |
| F6 | Narração do professor gravada e sincronizada com o 3D | Full |
| F7 | Professores criam conta e publicam os próprios passos; link para compartilhar com a turma | Full |
| F8 | Busca e filtros (dança, nível, idioma) | Full |
| F9 | Processamento integrado ao site com a conta do professor (BYOK; ADR-003) | Full |
| F10 | Anotação de condução (setas, momento, intensidade) | Full |
| F11 | Repositório aberto para qualquer pessoa; gramática de passos; força estimada; comparar o aluno com o passo | Extended |

**F6 (Leo, 2026-12-16):** narração fica no Full. Estava no pedido original, mas não é necessária para testar a A2.

## 2.3 Visão geral da interface

| Tela | Conteúdo |
|---|---|
| **Catálogo** | Grade de cartões de passo (miniatura 3D parada, nome, dança, nível); seletor de idioma no topo |
| **Passo** | Visualizador ocupando a maior parte da tela; controles embaixo (play, quadro, velocidade, loop); vistas e opções num painel; crédito e licença no rodapé. No celular, o painel vira uma gaveta |
| **Editor** (só no POC local) | O visualizador atual com o painel "Edit and export" |

Detalhes ficam para o M2D (Passe A, tier Lite).

## 2.3a Idiomas e localização

**Resposta do Leo (2026-12-16):** é uma plataforma **multilíngue**, com **detecção automática** de idioma. Caminho "Multilingual" do framework → ADR-004 + entrada "Internationalization" no `patterns.md`.

| Item | Proposta | |
|---|---|---|
| **Idiomas suportados** | Inglês e português do Brasil no POC; espanhol no Full | Confirmado |
| **Idioma padrão e reserva** | Inglês. Chave sem tradução → mostra em inglês e registra no log; nunca mostra a chave crua | Confirmado |
| **Ordem de detecção** | (1) escolha explícita, salva em cookie; (2) idioma do navegador (`navigator.languages`); (3) inglês. Nunca por IP. Seletor sempre visível; a detecção nunca sobrescreve a escolha; o idioma detectado aparece no seletor para poder ser corrigido | Padrão do framework |
| **Idioma da interface vs. do conteúdo** | O conteúdo do passo (nome, descrição; narração no Full) tem idioma próprio, definido por quem publica. Nomes de passos ficam no original (ex.: "giro simples", "swing out"), com tradução opcional ao lado. Sem tradução automática no POC | |
| **LLM** | N/A no POC (não há LLM) | |
| **URLs** | Página por idioma: `/en/…`, `/pt/…`, com `hreflang`. Sem redirecionamento só por detecção na mesma URL | Padrão do framework |
| **Formatos** | Durações e números pelas APIs `Intl` do navegador; mensagens em formato ICU | |
| **Layout** | O português costuma ser mais longo que o inglês: botões e painel testados com o texto em português. Não há idioma da direita para a esquerda | |
| **Fluxo de tradução** | Leo escreve em inglês e português; tradução automática só como rascunho, revisada pelo Leo | Confirmado |

> **[Open Gate]** respondido: nenhuma restrição adicional (Leo, 2026-12-16).

## Checkpoint da Fase A (antes da Fase B)

- **A2** (o 3D ajuda a aprender) e **A6** (vídeos licenciados) têm prazo "antes do M2, Fase A". Pela regra do framework, precisam ser testadas agora ou marcadas **Accepted** com motivo.
- **Proposta para a A2:** dá para testar já, com o visualizador publicado e um passo real do DeepMotion. Depois que a A10 for checada, 3 dançarinos aprendem um passo com o 3D e outro com o vídeo original.
- **Conferir:** as funcionalidades batem com a proposta de valor? (F1 e F2 sim; F3 serve ao autor; F4 e F5 são obrigações.) Algo aqui é aumento de escopo disfarçado?
