var [inicio, fim] = lines[0].trim().split(/\s+/).map(Number);

let duracao;

if (inicio < fim) {
    duracao = fim - inicio;
} else if (inicio > fim) {
    duracao = (24 - inicio) + fim;
} else {
    duracao = 24; 
}

console.log("O JOGO DUROU " + duracao + " HORA(S)");