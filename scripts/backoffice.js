const getFooterYear = function () {
  const footer = document.getElementById("year")
  footer.innerText = new Date().getFullYear()
}
getFooterYear()

class WashingMachine {
  constructor(_name, _description, _brand, _imageUrl, _price) {
    this.name = _name
    this.description = _description
    this.brand = _brand
    this.imageUrl = _imageUrl
    this.price = _price
  }
}

const form = document.getElementById("machine-form")
form.addEventListener("submit", (e) => {
  e.preventDefault()
  const name = document.getElementById("name").value
  const description = document.getElementById("description").value
  const brand = document.getElementById("brand").value
  const imageUrl = document.getElementById("washer-img").value
  const price = parseFloat(document.getElementById("price").value)
  const newWashingMachine = new WashingMachine(
    name,
    description,
    brand,
    imageUrl,
    price
  )
  console.log("New lavatrice", newWashingMachine)

  const endpoint = "https://striveschool-api.herokuapp.com/api/product/"

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYmFlY2Y0YmQ0NzAwMTU4NWIxZTgiLCJpYXQiOjE3NjI1MDc1MDAsImV4cCI6MTc2MzcxNzEwMH0.NJN18itLbW0Va-qRoVrgA_xG3TMtZOLDaTJTmJ24LlI"

  fetch(endpoint, {
    method: "POST",
    body: JSON.stringify(newWashingMachine),
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then((res) => {
      if (res.ok) {
        alert("DATI LAVATRICE SALVATI")
        form.reset()
      } else {
        throw new Error(`ERRORE: ${res.status}`)
      }
    })
    .catch((err) => {
      console.log("PROBLEM", err)
    })
})
const endpoint = "https://striveschool-api.herokuapp.com/api/product/"
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYmFlY2Y0YmQ0NzAwMTU4NWIxZTgiLCJpYXQiOjE3NjI1MDc1MDAsImV4cCI6MTc2MzcxNzEwMH0.NJN18itLbW0Va-qRoVrgA_xG3TMtZOLDaTJTmJ24LlI"
fetch(endpoint + "/" + "690df24871438f0015d32ab0", {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
  },
}).then((res) => {
  if (res.ok) {
    console.log("Evento eliminato con successo")
  } else {
    throw new Error(`PROBLEMA,${res.status}`)
  }
})
fetch(endpoint + "/" + "690dfc0b71438f0015d32b16", {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
  .then((res) => {
    if (!res.ok) {
      throw new Error(`PROBLEMA,${res.status}`)
    } else {
      console.log("Evento eliminato con successo")
    }
  })
  .catch((err) => {
    console.log("Errore", err)
  })
