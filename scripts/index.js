const getFooterYear = function () {
  const footer = document.getElementById("year")
  footer.innerText = new Date().getFullYear()
}
getFooterYear()

const endpoint = "https://striveschool-api.herokuapp.com/api/product/"

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYmFlY2Y0YmQ0NzAwMTU4NWIxZTgiLCJpYXQiOjE3NjI1MDc1MDAsImV4cCI6MTc2MzcxNzEwMH0.NJN18itLbW0Va-qRoVrgA_xG3TMtZOLDaTJTmJ24LlI"

const getWashingMachines = function () {
  fetch(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json()
      } else {
        throw new Error(`ERRORE NELLA RISPOSTA DAL SERVER ${res.status}`)
      }
    })
    .then((arrayOfWashingMachines) => {
      console.log("ARRAYOFWASHINGMACHINES", arrayOfWashingMachines)
      const washingMachinesRow = document.getElementById("washing-machines-row")
      arrayOfWashingMachines.forEach((washer) => {
        console.log(washer)
        console.log(washer.imageUrl)
        washingMachinesRow.innerHTML += `
      <div class=col>
          <div class="card h-100">
            <img src="${washer.imageUrl}" class="card-img-top px-5 py-5" alt="...">
            <div class="card-body">
            <h5 class="card-title text-capitalize">${washer.name}</h5>
            <p class="card-text text-capitalize">${washer.description}</p>
            <p class="card-text text-capitalize"> ${washer.brand}</p>
            <p class="card-text ">${washer.price} $</p>
            <a href="./details.html?washerID=${washer._id}" class="btn btn-primary" id="detailsButton">Go to details</a>
           </div>
          </div>
        </div>`
      })
    })
    .catch((err) => {
      console.log("ERRORE", err)
    })
}
getWashingMachines()
