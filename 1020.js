let totalDias = parseInt(lines[0]);

let anos = Math.floor(totalDias / 365);
let resto = totalDias % 365;

let meses = Math.floor(resto / 30);
let dias = resto % 30;

console.log(anos + " ano(s)");
console.log(meses + " mes(es)");
console.log(dias + " dia(s)");