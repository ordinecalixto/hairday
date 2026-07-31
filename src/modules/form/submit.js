// ===================
// Schedule submission
// ===================

// Handles the schedule submission

import dayjs from "dayjs"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")
const clientName = document.getElementById("client")

// Definir a data atual para uso
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual e defini data atual como data minima
selectedDate.value = inputToday
selectedDate.min = inputToday

form.onsubmit = (event) => {
  event.preventDefault()

  try {
    // recupera o nome do cliente e verificar se ele esta vazio
    const name = clientName.value.trim()
    if (!name) {
      return alert("Informe o nome do cliente.")
    }

    // recupera o horário selecionado
    const hourSelected = document.querySelector(".hour-selected")
    if (!hourSelected) {
      return alert("Selecione um horário para o agendamento.")
    }

    // recupera somente a hora
    const [hour] = hourSelected.innerText.split(":")
    
    // inserir a hora na data
    const when = dayjs(selectedDate.value).add(hour, "hour")

    // Gera um id para o agendamento
    const id = new Date().getTime()
    
  } catch (error) {
    alert("NÃO FOI POSSÍVEL REALIZAR O AGENDAMENTO")
    console.log(error)
  }
}