let prompt = require('prompt-sync')();
let age = Number(prompt("Introduce tu edad "));

if (isNaN(age)){
    console.log("Ingrese un número válido")
}
else {
    console.log(verifyAge(age))
}

function verifyAge(age){
    if (age < 18) return "Menor de edad"
    else if(age >=  60) return "Adulto mayor"
    else return "Mayor de edad"
}
