---
name: busca-arquivo-variantes
description: "Buscar pessoa, termo ou registro em arquivo/corpus grande onde o nome foi escrito de dezenas de jeitos: grafia histórica, erro de OCR, transcrição fonética, apelido. Gera variantes, funila milhares de linhas pra dezenas de candidatos e verifica no original. Use em arquivo histórico, processo antigo, genealogia, base legada, log com nome sujo. Triggers on \"buscar no arquivo\", \"grafia antiga\", \"variantes do nome\", \"erro de OCR\", \"registro histórico\", \"agulha no palheiro\". Para pesquisa web atual use deep-research."
---

# Busca em arquivo por variantes — o nome certo está escrito errado

Inspirada no caso de Benjamin Breen (nome de Shakespeare procurado em
julgamentos ingleses de 400 anos: busca por centenas de grafias reduziu
54.000 linhas a 39 registros e achou processo de 1593), contado no vídeo
"As Pessoas Estão Fazendo Coisas IMPOSSÍVEIS com o Claude (15 Exemplos)",
Maestros da IA (https://youtu.be/fFA3_jUOYwQ).

Busca exata falha em arquivo velho ou sujo. O método é gerar o erro antes de
procurar, e tratar resultado como candidato, não como prova.

## Método

1. **Defina o alvo e o contexto**: nome/termo, época, lugar, pessoas e fatos
   vizinhos que confirmam identidade (profissão, parentes, valor, endereço).
   Sem contexto, homônimo vira "descoberta" falsa.
2. **Gere variantes sistemáticas**, não chute:
   - Grafia da época: troca i/y, u/v, ph/f, consoante dobrada, acento ausente.
   - Fonética: como um escrivão ouviria o nome em outra língua/sotaque.
   - OCR: rn/m, cl/d, 0/O, 1/l, letra cortada no fim da linha.
   - Abreviação e apelido: inicial, título, nome do meio, nome de casada.
   - Erro de digitação moderno, se a base é legada: transposição, tecla vizinha.
3. **Funil em etapas**: rode todas as variantes, junte e deduplique; depois
   filtre por contexto (data, lugar, vizinhos). Meta: de milhares pra dezenas
   revisáveis à mão. Guarde a contagem de cada etapa — é sua trilha de auditoria.
4. **Pontue candidatos**: variante rara + contexto batendo vale mais que nome
   exato sem contexto. Ordene pra revisão humana, não decida sozinho.
5. **Verifique no original**: imagem do documento, não só a transcrição.
   Transcrição erra justamente onde você achou. Cite página/linha/registro.
6. **Controle de falso positivo**: procure um nome que você sabe que NÃO está
   lá; se o funil "acha" ele também, seu critério está frouxo demais.

## Variações do mesmo método

- **Dado público arquivado**: fotos, catálogos e bases antigas escondem achado
  novo (o candidato a planeta anão saiu de fotos públicas de 2010). Reprocessar
  arquivo com pergunta nova é busca por variantes do que ninguém procurou.
- **Base legada da empresa**: cliente duplicado com nome grafado de 5 jeitos,
  produto com código antigo. Mesmo funil, mesma verificação.

## Limites

- Candidato não é conclusão: sem documento original e contexto, é hipótese.
- Respeite acesso e licença do arquivo; dado pessoal de gente viva segue a
  lei de proteção de dados, mesmo se estiver "público" numa base velha.
- Registre variantes tentadas e o que não achou — ausência documentada também
  é resultado, e evita repetir a busca daqui a um ano.
