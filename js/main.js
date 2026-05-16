function mostrar (){
    fecha = document.getElementById("fecha").value
    id = document.getElementById("id").value
    nom = document.getElementById("nom").value
    peso = document.getElementById("peso").value
    estatura = document.getElementById("estatura").value
    imc = peso / (estatura * estatura)// document busca la informacion en html



alert (
    
    "\n fecha: " + fecha +
    "\n id: " + id +
    "\n nombre: " + nom +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" +
    "\n xxxxxxxxxxxx Datos de IMC xxxxxxxxxxxxxxxxxxxxxx" +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" +
    "\n peso: " + peso +
    "\n estatura: " + estatura +
    "\n imc: " + imc)

}