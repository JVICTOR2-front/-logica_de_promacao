
const nome =(lines.shift());
const salario = parseFloat(lines.shift());
const vendas = parseFloat (lines.shift());

const total = salario + (vendas * 0.15);
console.log(`TOTAL = R$ ${total.toFixed(2)}`);