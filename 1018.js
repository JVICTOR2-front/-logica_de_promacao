

let n = parseInt(lines[0]);


console.log(n);

let notas = [100, 50, 20, 10, 5, 2, 1];

for (let i = 0; i < notas.length; i++) {
    let q = parseInt(n / notas[i]);
    
   
    console.log(q + " nota(s) de R$ " + notas[i] + ",00");
    
    n = n % notas[i];
}