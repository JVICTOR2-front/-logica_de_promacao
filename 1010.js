
var lines = input.trim().split('\n');

let a = lines.shift().split(' ');
let b = lines.shift().split(' ');

let total =
  parseInt(a[1]) * parseFloat(a[2]) +
  parseInt(b[1]) * parseFloat(b[2]);

console.log(`VALOR A PAGAR: R$ ${total.toFixed(2)}`);
