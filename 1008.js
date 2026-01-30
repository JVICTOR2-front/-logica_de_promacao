

const numero = parseInt(lines.shift());
const horas = parseInt(lines.shift());
const valorhora = parseFloat(lines.shift());

const salario = horas * valorhora;

console.log(`NUMBER = ${numero}`);
console.log(`SALARY = U$ ${salario.toFixed(2)}`);

