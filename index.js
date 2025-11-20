/* Instruções para entrega
# 1️⃣ Desafio Classificador de nível de Herói

**O Que deve ser utilizado**

- Variáveis - no caso usei (let e const)
- Operadores - no caso usei (<= em if, else if e else e < e ++ em for)
- Laços de repetição - no caso usei (for)
- Estruturas de decisões - no caso usei (if, else if e else)
(BÔNUS: Achei melhor usar funções para resolver o problema)

## Objetivo

Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**"

  */

function classificarNivel(xp) {
  if (xp <= 1000) {
    return "Ferro";
  } else if (xp <= 2000) {
    return "Bronze";
  } else if (xp <= 5000) {
    return "Prata";
  } else if (xp <= 7000) {
    return "Ouro";
  } else if (xp <= 8000) {
    return "Platina";
  } else if (xp <= 9000) {
    return "Ascendente";
  } else if (xp <= 10000) {
    return "Imortal";
  } else {
    return "Radiante";
  }
}

function processarHeroi(nome, xp) {
  let nivel = classificarNivel(xp);
  console.log(`O Herói de nome ${nome} está no nível ${nivel}`);
}

function executar() {
  for (let i = 0; i < 5; i++) {
    const prompt = require("prompt-sync")();

    let nome = prompt("Nome do herói: ");
    let xp = Number(prompt("XP do herói: "));

    processarHeroi(nome, xp);
  }
}

executar();
