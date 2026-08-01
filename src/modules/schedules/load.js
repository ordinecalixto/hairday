// ===============
// Load schedules
// ===============

// Right and Left sides - schedules appointments and free time slots

import {hoursLoad} from "../form/hours-load.js"
import {scheduleFetchByDay} from "../../services/schedule-fetch-by-day.js"
import {schedulesShow} from "../schedules/show.js"

const selectedDate = document.getElementById("date")

export async function schedulesDay(){
  // Renderizar as horas disponíveis
  // obtém a data do input
  const date = selectedDate.value

  // busca na API os agendamentos
  const dailySchedules = await scheduleFetchByDay({date})

  // Exibe os agendamentos
  schedulesShow({dailySchedules})

  // renderiza as horas disponíveis
  hoursLoad({date, dailySchedules})


}