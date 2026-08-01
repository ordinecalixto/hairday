import dayjs from "dayjs"

// selecionar as sessões manhã, tarde e noite
const periodMorning = document.getElementById("period-morning")
const periodAfternoon = document.getElementById("period-afternoon")
const periodNight = document.getElementById("period-night")


export function schedulesShow({dailySchedules}) {
  try {
    // Limpa as listas dos períodos para depois carregar novamente
    periodMorning.innerHTML = ""
    periodAfternoon.innerHTML = ""
    periodNight.innerHTML = ""

    // Renderizar os agendamentos por período
    dailySchedules.forEach((schedule) => {

      // criando as tags do html
      const item = document.createElement("li")
      const time = document.createElement("strong")
      const name = document.createElement("span")

      // Adiciona o ID no agendamento
      item.setAttribute("data-id", schedule.id)
      // adiciona o horário do agendamento
      time.textContent = dayjs(schedule.when).format("HH:mm")
      // adiciona o nome do cliente
      name.textContent = schedule.name

      // cria o ícone de cancelar no agendamento
      const cancelIcon = document.createElement("img")
      cancelIcon.classList.add("cancel-icon")
      cancelIcon.setAttribute("src", "./src/assets/cancel.svg")
      cancelIcon.setAttribute("alt", "Cancelar")

      // Adiciona o tempo, nome e ícone no item do html
      item.append(time, name, cancelIcon)

      // Obtém a hora para montar a condição e colocar dentro dos períodos corretos
      const hour = dayjs(schedule.when).hour()

      // Renderiza o agendamento dentro das sessões conforme manhã, tarde e noite.
      if(hour <= 12){
        periodMorning.appendChild(item)
      } else if (hour > 12 && hour <= 18) {
        periodAfternoon.appendChild(item)
      } else {
        periodNight.appendChild(item)
      }

    })

  } catch (error) {
    alert("Não foi possível exibir os agendamentos.")
    console.log(error)
  }
}