let formaButton = document.getElementById("formaButton")

function f1(){
    let ime = document.getElementById("ime").value
    let email = document.getElementById("email").value
    let tarea = document.getElementById("tarea").value
    console.log(ime)
    console.log(email)
    console.log(tarea)
    document.getElementById("ime").value = ""
    document.getElementById("email").value = ""
    document.getElementById("tarea").value = ""
}

formaButton.addEventListener("click", f1)