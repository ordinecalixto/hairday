// ===============
// Load schedules
// ===============

// Right and Left sides - schedules appointments and free time slots

import {hoursLoad} from "../form/hours-load.js"

const selectedDate = document.getElementById("date")

export function schedulesDay(){
  // Renderizar as horas disponíveis
  // obtém a data do input
  const date = selectedDate.value
  hoursLoad({date})

}