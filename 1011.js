var raio = parseFloat(lines.shift());
var pi = 3.14159;

var volume = (4.0 / 3) * pi * Math.pow(raio, 3);

console.log("VOLUME = " + volume.toFixed(3))