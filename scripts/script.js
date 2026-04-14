const nomeInput = document.querySelector("input")
const contenitoreNome = document.getElementById("placeholder-nome")
const bottoneSalva = document.getElementById("bottone-salva")
const bottoneRimuovi = document.getElementById("bottone-rimuovi")
const form = document.querySelector("form")

const nome = localStorage.getItem("nome")
contenitoreNome.innerText = `${nome}`

bottoneSalva.addEventListener("click", function (e) {
  e.preventDefault()

  const nome = nomeInput.value
  console.log("Salvato")
  localStorage.setItem("nome", nome)

  form.reset()

  contenitoreNome.innerText = `${nome}`
})

bottoneRimuovi.addEventListener("click", function () {
  localStorage.removeItem("nome")
  contenitoreNome.innerText = ``
})

let conteggio = sessionStorage.getItem("contatore")
setInterval(() => {
  conteggio++
  const span = document.querySelector("span")
  span.innerHTML = `${conteggio}`
  sessionStorage.setItem("contatore", conteggio)
}, 1000)
