let x = parseInt(lines[0]);

let cont = 0;


while (cont < 6) {
    if (x % 2 !== 0) {
        console.log(x);
        cont++; 
    }
    x++; 
}