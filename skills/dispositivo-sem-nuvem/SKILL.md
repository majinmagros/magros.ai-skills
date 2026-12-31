---
name: dispositivo-sem-nuvem
description: "Libertar dispositivo seu do app/nuvem do fabricante: falar direto com impressora, brinquedo BLE, aspirador, carro antigo (OBD) ou IoT pela rede local/Bluetooth, substituir o controle oficial e funcionar offline e privado. Use quando o app morreu, manda dado pra nuvem, não tem seu idioma ou o aparelho 'não tem conserto'. Triggers on \"controlar sem o app\", \"dispositivo offline\", \"BLE\", \"bluetooth do brinquedo\", \"OBD\", \"impressora antiga\", \"IoT local\", \"sem nuvem\". Para binário/app de computador use rea-reverse-engineering."
---

# Dispositivo sem nuvem — seu aparelho, seu protocolo

Inspirada nos casos de "não tem conserto" do vídeo "As Pessoas Estão Fazendo
Coisas IMPOSSÍVEIS com o Claude (15 Exemplos)", Maestros da IA
(https://youtu.be/fFA3_jUOYwQ): impressora que voltou a imprimir, Jeep 1994
lido por placa OBD de US$ 3, brinquedo que mandava voz de criança pra nuvem
refeito offline em português, aspirador controlado por controle de videogame.

Quase todo aparelho "morto" só perdeu o app. O hardware continua falando —
BLE, rede local, porta serial, OBD. Quem aprende a língua é você.

## Método

1. **Confirme que é seu e o que quer**: aparelho seu, na sua rede, pra seu uso.
   Defina a função mínima (imprimir 1 página, ligar/desligar, ler sensor) —
   não reimplemente o app inteiro.
2. **Descubra a interface**: manual, FCC ID, portas abertas na rede local,
   serviços BLE anunciados, padrão conhecido (ESC/POS, IPP, OBD-II, MQTT).
   Padrão aberto primeiro; protocolo proprietário só se não houver padrão.
3. **Observe antes de comandar**: capture o tráfego do app oficial na sua rede
   / pareamento BLE e leia. Entenda o comando mínimo que produz o efeito.
4. **Reproduza o mínimo**: script pequeno que faz 1 ação e lê a resposta.
   Só depois vire controle, automação ou interface.
5. **Corte a nuvem**: bloqueie o aparelho de sair pra internet (VLAN/firewall
   do roteador) e prove que continua funcionando. Offline de verdade se testa
   desligando o cabo, não confiando.
6. **Privacidade como requisito**: voz, câmera e localização ficam locais.
   Se o aparelho gravava criança/família pra nuvem, apague conta e dados no
   fabricante depois de migrar.

## Se achar falha que afeta outros

Aconteceu no caso do aspirador: controlar o seu revelou acesso a milhares de
aparelhos alheios. Aí para tudo:

- Não acesse aparelho de ninguém, nem "pra testar".
- Documente o mínimo pra provar, avise o fabricante por canal de segurança e
  dê prazo razoável antes de publicar qualquer detalhe.
- Publique a história, não a receita de invasão.

## Limites

- Só aparelho seu ou com autorização escrita do dono. Rede e conta alheias
  estão fora, mesmo com boa intenção.
- Carro: ler diagnóstico é uma coisa; mexer em freio, direção, airbag ou
  emissão pra passar em inspeção é outra — segurança e lei mandam.
- Firmware modificado pode inutilizar o aparelho e anular a garantia; prefira
  controlar por fora (rede/BLE) a regravar por dentro.
- Documente protocolo e comandos no repo do projeto: daqui a 2 anos, o
  "conserto" é esse documento, não sua memória.
