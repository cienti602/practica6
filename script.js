
const formulario = document.getElementById("formulario");


formulario.addEventListener("submit", function(event) {

   
    event.preventDefault();

    
    let frase = document.getElementById("frase").value.toLowerCase();

   
    let contador = 0;

   
    for (let i = 0; i < frase.length; i++) {

        if (
            frase[i] === "a" ||
            frase[i] === "e" ||
            frase[i] === "i" ||
            frase[i] === "o" ||
            frase[i] === "u"
        ) {
            contador++;
        }

    }

   
    document.getElementById("resultado").innerHTML =
        "La frase tiene " + contador + " vocal(es).";

});