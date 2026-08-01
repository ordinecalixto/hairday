import {scheduleCancel} from "../../services/schedule-cancel.js"
import {schedulesDay} from "./load.js"

const periods = document.querySelectorAll(".period")

periods.forEach((period) => {
  period.addEventListener("click", async (event) => {
    if (event.target.classList.contains("cancel-icon")) {
      const item = event.target.closest("li")
      // pega o id do agendamento que esta no dataset do li para remover
      const {id} = item.dataset
      // confirma que o id foi selecionado
      if(id) {
        // confirmar se o usuário deseja realmente cancelar o agendamento
        const isConfirm = confirm("Deseja realmente cancelar este agendamento?")
        if(isConfirm) {
          // faz a chamada para o serviço de cancelamento do agendamento
          await scheduleCancel({id})
          // recarrega os agendamentos
          schedulesDay()
        }
      }  
    }
  })
})