---
name: landing-page-audit
description: "Auditoria de landing page em conversão, design, SEO e busca por IA, devolvendo um único prompt de correção. Use quando quiser saber por que os visitantes não compram, não se cadastram ou não clicam, quando a página parece genérica ou 'feita por IA', quando for revisar uma landing page antes de lançar, ou quando precisar de uma lista priorizada do que corrigir — e não de uma opinião solta. Triggers on \"auditar landing page\", \"audita minha página\", \"por que ninguém compra\", \"por que ninguém se cadastra\", \"revisar página de vendas\", \"página genérica\", \"parece feita por IA\", \"AI slop\", \"melhorar conversão\", \"revisar headline\". Non-trigger: construir uma landing page do zero (use landing-page-design) ou redesenhar um site existente inteiro (use redesign-existing-projects)."
---

# Landing Page Audit — Por Que os Visitantes Vão Embora

Uma landing page é julgada em segundos. O visitante decide quase na hora se entendeu o que está sendo vendido, se acreditou e se sabe o que acontece quando clica. Esta skill audita a página do jeito que um comprador e um designer leriam: primeiro o que impede a venda, depois o resto.

**Princípio central:** a auditoria não é uma lista de gostos. Cada achado precisa dizer **o que está errado, onde está e o que acontece se não corrigir**. No final, tudo vira **um único prompt de correção** com só o que o usuário aprovou — nada de reescrever a página inteira por conta própria.

Skill autoral do repositório magros.ai-skills, inspirada na metodologia pública de auditoria de landing pages do Slopscan (slopscan.co) — auditoria em conversão, design, SEO e busca por IA, com um prompt de correção no final. O texto desta skill foi escrito do zero; o Slopscan é um produto pago e não foi copiado.

## Quando usar

- Antes de lançar ou relançar uma landing page.
- Quando a página recebe visitas mas quase ninguém converte (cadastro, trial, compra, demo).
- Quando a página "parece genérica", "parece feita por IA" ou igual a todos os templates.
- Quando o pedido é revisar headline, prova, botões ou hierarquia visual.
- Quando o usuário quer uma lista priorizada do que corrigir, não um redesign completo.

Não use para: construir uma landing page do zero (isso é `landing-page-design`); redesenhar um site ou app inteiro (isso é `redesign-existing-projects`); auditar código ou performance (use as skills de auditoria de código e de performance do repo).

## Método — 5 passos, nesta ordem

### 1. Leia como um comprador, em 5 segundos

Abra a página (URL ao vivo ou o código-fonte) e responda sem rolar:

- Dá para dizer **o que está sendo vendido** só pelo headline?
- Dá para dizer **para quem** é?
- Dá para dizer **o que acontece** quando clica no botão principal?

Se qualquer resposta for "não", isso é o achado número 1. Nada abaixo importa enquanto o topo não responde essas três perguntas.

### 2. Audite a conversão

É a aba que decide se a página vende. Marque cada achado com um número na página (headline, prova, botões, dúvidas) e escreva a frase exata para usar no lugar.

**Headline**
- O headline diz o que o produto vende ou é um slogan sobre "workflows", "eficiência" e "o futuro"?
- Tem resultado específico (número, tempo, economia) ou só adjetivo vago?
- O visitante entende sem conhecer a empresa?

**Prova**
- A prova prova alguma coisa? Depoimento de só primeiro nome, sem empresa e sem resultado, não prova nada.
- A prova está **ao lado do botão que ela deveria sustentar** ou enterrada no rodapé?
- Números, logos de clientes, estudos de caso e garantias são reais e verificáveis? Se um número não tem fonte, marque como "inventado ou sem fonte" — nunca invente um número para tapar o buraco.

**Botões**
- O botão diz o que acontece no clique ("Começar teste grátis", "Agendar demo") ou é um "Get started" / "Saiba mais" que não diz nada?
- Dois botões competem no topo? Um só é o primário; o outro, se existir, é secundário e visualmente menor.
- O botão principal aparece uma única vez acima da dobra e de novo no final, idêntico?

**Dúvidas e objeções**
- As três maiores objeções (preço, confiança, "será que funciona para mim?") têm uma seção que responde, ou viraram nota de rodapé?
- Tem reversão de risco (trial grátis, sem cartão, cancele quando quiser, garantia)?
- O FAQ responde perguntas reais de quem está quase comprando, com 6 a 12 perguntas?

### 3. Audite o design

Aqui a leitura é de designer: layout, tipografia, espaçamento, hierarquia — e os sinais de "AI slop", o visual genérico de template de IA.

**Sinais de slop (marque todos que encontrar)**
- Gradiente roxo-azul ou gradiente em botão, fundo e card ao mesmo tempo.
- Blobs borrados de cor no fundo que não significam nada.
- Serif jogada no meio de um título sans só para "parecer editorial".
- Botão com gradiente competindo com o texto que deveria ser clicado.
- Três cards iguais em fileira, com o mesmo ícone genérico e o mesmo texto.
- Depoimentos idêntics, com as mesmas aspas e o mesmo formato.
- Ícones de foguete para "lançamento" e escudo para "segurança".
- Espaçamento e tipografia sem escala: cada seção com um tamanho inventado.

**Hierarquia e leitura**
- Existe uma hierarquia clara (título > subtítulo > corpo > detalhe) ou tudo grita ao mesmo tempo?
- As fontes são uma só família (mais mono só para código/dados) ou há mistura sem motivo?
- O espaçamento segue uma escala ou cada seção inventou o seu?
- Em 390px de largura a página não tem rolagem horizontal, os botões mantêm o texto dentro e a ação principal aparece na primeira tela?

**Estados e acabamento**
- Botões têm hover, foco visível e estado de carregamento?
- Links mortos (`#`) ou botões que não levam a lugar nenhum?
- Favicon, título, meta description e `og:image` existem?

### 4. Audite SEO e busca por IA

**SEO (o que o Google realmente recebe)**
- Título e meta description dizem o que a página vende, com as palavras que o cliente buscaria?
- Headings em ordem lógica (`h1` único, depois `h2`/`h3`)?
- Links internos da home e das páginas de produto apontando para cá?
- FAQ em pergunta e resposta simples, com schema de FAQ quando fizer sentido?

**Busca por IA (ChatGPT, Claude, Perplexity)**
- O que esses sistemas conseguem ler e dizer sobre o produto a partir desta página?
- A página responde, em texto simples, "o que é, para quem é, quanto custa, por que confiar"?
- Se a resposta que a IA daria hoje estiver errada ou vaga, escreva o plano em passos: o que falta na página para ela virar a resposta certa?

### 5. Escreva o prompt único de correção

Só depois de mostrar os achados ao usuário e ele dizer quais ficam. Regras do prompt:

- **Um prompt só**, implementável, não um documento de redesign.
- Contém **só os achados aprovados**, na ordem de prioridade (o que impede a venda primeiro).
- Cada item traz a frase exata para usar no lugar (headline nova, texto de botão novo), não só "melhorar o headline".
- Não pede para reescrever a página inteira, trocar de framework ou mudar a marca.
- Termina com o que **não** mudar: o que já funciona e deve ser preservado.

Entregue o prompt em bloco de código, pronto para copiar, e ofereça baixar como arquivo se o usuário quiser.

## Formato do relatório

Entregue a auditoria nesta ordem, sem enrolação:

1. **Veredito em 3 linhas** — o que a página vende (ou não vende), para quem, e o maior motivo de saída.
2. **Achados numerados por aba** — 01 Conversão, 02 Design, 03 SEO, 04 Busca por IA. Cada achado: onde está, o que está errado, o que acontece se não corrigir, a correção sugerida.
3. **O que já funciona** — 3 a 5 pontos para não mexer.
4. **Prompt único de correção** — só após aprovação dos achados.

Prioridade dos achados: o que impede a conversão vem antes do que é só feio. Um headline que não diz o que vende vale mais que dez ajustes de espaçamento.

## Anti-patterns

- **Auditar sem ler a página.** Nunca audite de memória ou pelo nome do produto. Leia a URL ou o código.
- **Listar gosto pessoal como achado.** "Eu não gosto de azul" não é achado. "O botão usa gradiente e compete com o texto" é.
- **Corrigir tudo sem perguntar.** A auditoria propõe; o usuário decide o que fica. O prompt final só leva o aprovado.
- **Inventar prova.** Nunca crie depoimento, número ou logo de cliente para tapar buraco. Marque como ausente e peça ao usuário.
- **Transformar auditoria em redesign.** Se a conclusão for "precisa reconstruir", diga isso e pare — reconstruir é `redesign-existing-projects`, não esta skill.
- **Ignorar mobile.** A maioria do tráfego é mobile; auditar só o desktop é auditar metade da página.

## Checklist rápido

- [ ] Headline diz o que vende, para quem, com especificidade
- [ ] Prova real ao lado do botão que ela sustenta
- [ ] Botão principal diz o que acontece no clique; sem competidor no topo
- [ ] Três maiores objeções respondidas; ao menos uma reversão de risco
- [ ] Nenhum sinal de slop: sem gradiente gratuito, sem blob borrado, sem cards idênticos
- [ ] Hierarquia tipográfica clara, uma família de fonte, escala de espaçamento respeitada
- [ ] 390px sem rolagem horizontal, ação principal visível na primeira tela
- [ ] Title, description, headings e FAQ prontos para SEO e para busca por IA
- [ ] Achados numerados, priorizados, com a frase exata de correção
- [ ] Prompt único com só o aprovado, pronto para copiar

## Related skills

- `landing-page-design` — Sistema completo de landing pages: estrutura, copy de conversão e regras visuais rígidas.
- `redesign-existing-projects` — Auditoria e upgrade de um site que já existe, quando corrigir não basta e vale reconstruir.
- `visual-qa-designer` — QA visual de interfaces: consistência, hierarquia e acabamento.
- `doctor` — Auditoria e enxugamento de "peso morto" em instruções e contexto; mesmo espírito de cortar o que não serve.
- `auditar-skills` — Auditoria de skills com scorecard; mesmo formato de achado numerado e priorizado.
