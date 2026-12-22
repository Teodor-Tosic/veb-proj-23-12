let formaButton = document.getElementById("formaButton")
let formaRButton = document.getElementById("formaRButton")

function f1() {
    let ime = document.getElementById("ime").value
    let email = document.getElementById("email").value
    let tarea = document.getElementById("tarea").value
    if (ime === "" || email === "" || tarea === "") {
        console.log("Unesi po nesto u svako polje")
        return
    }
    if (email.endsWith("@gmail.com")) {
        console.log(ime)
        console.log(email)
        console.log(tarea)
        document.getElementById("ime").value = ""
        document.getElementById("email").value = ""
        document.getElementById("tarea").value = ""
    }
    else {
        console.log("Mejl mora da se zavrsava sa '@gmail.com'")
        document.getElementById("email").value = ""
        return
    }
}

formaButton.addEventListener("click", f1)

function f2() {
    let ime = document.getElementById("ime").value
    let email = document.getElementById("email").value
    let tarea = document.getElementById("tarea").value
    document.getElementById("ime").value = ""
    document.getElementById("email").value = ""
    document.getElementById("tarea").value = ""
}

formaRButton.addEventListener("click", f2)