document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-agendamento");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("ultimoAgendamento", JSON.stringify({
      dono: form.dono.value,
      pet: form.pet.value,
      servico: form.servico.value,
      data: form.data.value,
      contato: form.contato.value
    }));
    window.location = "confirmado.html";
  });
});
