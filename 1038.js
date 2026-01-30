var [codigo, quantidade] = input.trim().split(/\s+/).map(Number);


var precos = [0, 4.00, 4.50, 5.00, 2.00, 1.50];

var total = precos[codigo] * quantidade;

console.log("Total: R$ " + total.toFixed(2));