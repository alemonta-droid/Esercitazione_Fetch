const form = document.getElementById("form-citta")
const input = document.getElementById("citta")
const risultato = document.getElementById("risultato")

form.addEventListener("submit", async (evento) => {
  evento.preventDefault()
  const nome = input.value.trim()


  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nome)}&count=5&language=it`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  console.log(dati)
})