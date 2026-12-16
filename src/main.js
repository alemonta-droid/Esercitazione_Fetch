const form = document.getElementById('form-citta');
const input = document.getElementById('citta');
const risultato = document.getElementById('risultato');
 


form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  risultato.textContent = "Ricerca in corso..."


  const citta = await cercaCitta(input.value.trim())
  const temperatura = await cercaTemperatura(citta.lat, citta.lon)
  risultato.textContent = `${citta.nome}: LAT ${citta.lat}, LONG ${citta.lon}`
})

async function cercaCitta(nome) {
  const url =`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nome)}&count=1&language=it`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  const citta = dati.results[0]
  return { nome: citta.name, lat: citta.latitude, lon: citta.longitude }
}

async function cercaTemperatura(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  return dati.current_weather.temperatura
}