function handleForm(event) {
   event.preventDefault()

const nome = document.getElementById("nome").value

const email = document.getElementById("email").value

const idade = document.getElementById("idade").value

console.log(nome)
}

const form = document.getElementById("userform")
form.addEventListener("submit", handleForm)
