# Assumption Log — DummyDance

> **Gate A — aceito pelo Leo em 2026-12-16.**
> Status: **Untested** · **Valid** · **Invalid** · **Accepted** (não testada, carregada de propósito como limitação conhecida, com motivo registrado)

## Definição de sucesso (confirmada pelo Leo, 2026-12-16)

**Um dançarino que não conhece o passo consegue executá-lo de forma reconhecível pelo professor, depois de usar só a página do POC por até 15 minutos.**

(Observável e binária. O tempo de 15 minutos foi proposto pelo Claude e aceito.)

---

## Suposições mais arriscadas (ordem de risco)

| # | Suposição | Por que importa | Teste barato | Testar até | Dono | Status |
|---|---|---|---|---|---|---|
| **A11** | Movimentos simples a dois (posição aberta e abraço fechado) saem **suaves e com edição mínima** (≤ 2 min por clipe de 15 s, sem trocas de identidade a corrigir) em pelo menos uma ferramenta web atual | Critério de viabilidade do MVP definido pelo Leo em 2026-12-16; mais exigente que a A1 | Protocolo em `validation/teste-mocap-r2.md` | Antes do teste A2 (o A2 usa os clipes resultantes) | Leo | Untested |
| **A2** | Ver o passo em 3D, de qualquer ângulo, ajuda a aprender mais do que o vídeo original em câmera lenta ou espelhado | É a proposta de valor inteira (problema escolhido: "ver de qualquer ângulo") | Protocolo em `validation/teste-a2.md` | Antes do M2, Fase A | Leo | Untested |
| **A8** | Corrigir à mão os erros da extração (troca de dançarinos, tremor, pose) leva um tempo aceitável por passo | Com a ADR-003, o professor faz todo o trabalho; se cada passo exigir muito retrabalho, ninguém contribui | Medida junto com a A11 (`validation/teste-mocap-r2.md`). O critério mais exigente da A11 (≤ 2 min) define a viabilidade do MVP; ≤ 10 min continua sendo o limite para o professor aceitar contribuir | Antes do M2, Fase B | Leo | Untested |
| **A9** | Uma cota grátis de mocap rende passos suficientes para um professor alimentar o site sem pagar | "Gratuito" + ADR-003: o professor paga a extração com a própria cota | Calcular, com os créditos medidos no teste A1, quantos passos a dois de 10–15 s cabem em um mês do plano grátis do DeepMotion; critério proposto: ≥ 3 passos por mês | Antes do M2, Fase D (§2.14a) | Leo | Untested |
| **A10** | O GLB de dois dançarinos do DeepMotion chega com um esqueleto por pessoa (necessário para trocar dançarinos e colorir cada um) | Toda a correção de troca de identidade depende disso | Abrir o `.glb` do clipe 2 ou 3 no visualizador e ver se aparecem 2 dançarinos com cores diferentes | Antes do M2, Fase B | Leo | Untested |
| A6 | Os passos podem vir de vídeo próprio ou licenciado (CC BY, ou licença concedida no envio) | Direito autoral, termos das plataformas e LGPD | No POC: só vídeos CC BY ou do próprio professor; no produto: termo de licença no envio | Antes do M2, Fase A | Leo | **Valid para o POC** (2026-12-16: 3 vídeos CC BY com licença conferida achados e usados no teste A1). O termo de licença no envio fica para o Full (F7) |
| A5 | As licenças das ferramentas permitem um site público não comercial | ADR-001 e ADR-003 | Ler os termos do plano grátis do DeepMotion sobre uso do resultado (não só do processamento) em site público | Antes do M2, Fase B | Leo | Untested |

## Já resolvidas ou fora do POC

| # | Suposição | Status |
|---|---|---|
| A1 | Ferramentas atuais extraem passos de dança, inclusive a dois, de forma reconhecível | **Valid** (2026-12-16, julgada pelo próprio Leo — viés: conhecia os clipes; só DeepMotion; troca de identidade corrigível no visualizador, ver A8) |
| A3 | A anotação manual de condução é entendida por quem conduz e por quem é conduzido | **Accepted** — condução saiu do escopo do POC (problema escolhido: ver de qualquer ângulo). Volta no tier Full |
| A4 | Os planos gratuitos bastam para o POC | **Accepted** — absorvida pela A9 (ADR-003: o site não processa vídeo) |

---

## Checagens do Gate A

**Encaixe pessoal:**
- *Habilidades:* stack web + 3D já demonstrada (visualizador em three.js funcionando).
- *Interesse:* alto; você pratica forró e lindy hop.
- *Tempo disponível:* **6 h/semana** (Leo, 2026-12-16). O tier Lite supõe ≤ 1 semana de esforço; se a estimativa do M3 passar de ~40 h (~7 semanas nesse ritmo), reabrir o tier.

**Pulso de viabilidade técnica — o que ainda não se sabe construir:**
- **Estrutura real do GLB do DeepMotion** com dois dançarinos (A10). Ainda não verificada.
- **Desempenho do 3D no celular** com dois personagens com pele animados (o público é popular, e muitos vão assistir no celular).
- **Onde guardar os `.glb` e as narrações** de forma gratuita. Decide-se no M2, §2.7 e §2.14a.

**Próximo passo depois do Gate A:** M2 (spec de uma página, tier Lite), começando pela pergunta obrigatória do §2.3a sobre idiomas.
