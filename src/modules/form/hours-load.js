// Renderiza as horas disponíveis
import dayjs from "dayjs"
import {openingHours} from "../../utils/opening-hours.js"
import { hoursClick } from "./hours-click.js"

const hours = document.getElementById("hours")

export function hoursLoad ({date, dailySchedules}) {
  // Primeiro limpa a lista de horários (fizemos isso quando a possibilidade de mudança da data no calendário para futuro)
  hours.innerHTML = ""

  // obtém a lista de horários ocupados.
  const unavailableHours = dailySchedules.map((schedule) =>
    dayjs(schedule.when).format("HH:mm")
  ) 

  const opening = openingHours.map((hour) => {
    // recupera somente a hora
    // aqui eu divido o hora minuto pelos dois pontos e através do colchetes eu pego so o primeiro split que é o parâmetro de horas
    const [scheduleHour] = hour.split(":")

    // adiciona a hora na data e verifica se ela esta no passado
    const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs())

    const available = !unavailableHours.includes(hour) && !isHourPast

    return{
      hour,
      available
    }
  
  })

  // Renderizando os horários na tela

  opening.forEach(({hour, available}) => {

    // criando a tag li no html
    const li = document.createElement("li")

    // adicionando as classes a tag li
    li.classList.add("hour")
    // adicionando a classe conforme a condição de available
    li.classList.add(available ? "hour-available":"hour-unavailable")
    // adicionando a hora ao conteúdo da li
    li.textContent = hour

    // verifico se os horários a serem adicionados são manha, tarde e noite
    if (hour === "9:00")
      // chamo a função para adicionar o cabeçalho das horas
      {hourHeaderAdd("Manhã")}
    else if (hour === "13:00")
      {hourHeaderAdd("Tarde")}
    else if (hour === "18:00")
      {hourHeaderAdd("Noite")}

    // criando uma li abaixo do ul
    hours.append(li)

  })

  // Adiciona o evento de clique nos horários disponíveis
  hoursClick()

}

// criando uma função apenas para adicionar o titulo do período dos horários
function hourHeaderAdd(title) {
  const header = document.createElement("li")
  header.classList.add("hour-period")
  header.textContent = title
  hours.append(header)
}