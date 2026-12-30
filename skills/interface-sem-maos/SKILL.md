---
name: interface-sem-maos
description: "Desenhar interface sob medida pra quem não usa mouse/teclado como o padrão: limitação motora, tetraplegia, tremor, uso deitado, uma mão só. A pessoa descreve a tela que quer, o agente constrói, testa com ela e itera. Use ao criar controle por voz, olhar, sopro, botão único, alvos gigantes ou tela de cabeceira. Triggers on \"sem as mãos\", \"controle por voz\", \"acessibilidade motora\", \"botão único\", \"tela de cabeceira\", \"hands-free\". Para auditoria WCAG genérica use accessibility/frontend-a11y."
---

# Interface sem mãos — a pessoa descreve, a tela obedece

Inspirada no caso de Felipe Cavalcanti, programador tetraplégico que descreveu
a telinha que queria ao lado da cama e o agente construiu (claude-code-eyes),
contado no vídeo "As Pessoas Estão Fazendo Coisas IMPOSSÍVEIS com o Claude
(15 Exemplos)", Maestros da IA (https://youtu.be/fFA3_jUOYwQ). Nas palavras
dele: o código removeu a barreira, não o pensamento.

Acessibilidade genérica (WCAG) é piso, não teto. Interface sob medida começa
do corpo e da rotina de uma pessoa concreta — ela é a especialista, você é a
ferramenta.

## Método

1. **Mapeie o que a pessoa controla bem**: voz, olhar, cabeça, sopro, um dedo,
   um botão. E o que cansa: quantos comandos seguidos antes de fadigar.
   Pergunte, não presuma diagnóstico nem capacidade.
2. **Liste as 5 ações que importam** na rotina real (chamar alguém, luz,
   música, mensagem, código). Tela inicial é essas 5, não menu completo.
3. **Um caminho, sem beco**: toda tela tem voltar/cancelar alcançável pelo
   mesmo canal de entrada. Erro de reconhecimento de voz não pode prender
   a pessoa numa tela sem saída.
4. **Alvo grande, estado óbvio**: fonte e botão dimensionados pra distância
   real de uso (cama, cadeira), contraste alto, foco visível de longe,
   confirmação sonora/visual de cada ação.
5. **Entrada redundante**: voz + botão, olhar + permanência (dwell). Se um
   canal falha (ruído, luz), o outro segura. Comando destrutivo pede
   confirmação por canal diferente do que disparou.
6. **Teste com a pessoa, na posição real**: deitada, à noite, cansada.
   Protótipo aprovado sentado na mesa não prova nada. Itere no que ela
   apontar — atrito dela manda mais que sua estética.
7. **Funciona sem internet** pro essencial: chamar ajuda e controlar o quarto
   não podem depender de nuvem nem de login que expira.

## Detalhes que fazem diferença

- Latência percebida: responda na hora (som/cor) mesmo se a ação demora.
- Vocabulário da pessoa: comandos com as palavras que ela já usa, não as suas.
- Modo noite: brilho mínimo, sem som alto, sem notificação que acorda a casa.
- Quem cuida também usa: tela de configuração simples pra família ajustar
  sem chamar programador.

## Limites

- Não prometa autonomia que o teste real não mostrou; segurança (chamar
  ajuda, emergência) precisa de caminho que funcione no pior dia, não no bom.
- Dado de saúde e rotina é sensível: local primeiro, compartilhar só com
  consentimento explícito e revogável.
- Se a pessoa quer programar/trabalhar, não só "se comunicar", construa pra
  isso: o objetivo é o dela, não o que parece razoável pra você.
