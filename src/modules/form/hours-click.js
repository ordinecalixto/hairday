export function hoursClick() {
  const hours = document.querySelectorAll(".hour-available")
  
  hours.forEach((available)=> {
    available.addEventListener("click", (selected) => {

      // Quando eu clico eu remove a classe de selected de todos
      hours.forEach((hour) => {
        hour.classList.remove("hour-selected")
      })

      // Quando eu ciclo eu adiciono a classe de selected apenas no selecionado
      selected.target.classList.add("hour-selected")

    })
  })
}