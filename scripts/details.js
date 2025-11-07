const getFooterYear = function () {
  const footer = document.getElementById("year")
  footer.innerText = new Date().getFullYear()
}
getFooterYear()
const url = window.location.search
const parameters = new URLSearchParams(url)
const id = parameters.get("washerID")
console.log(id)
