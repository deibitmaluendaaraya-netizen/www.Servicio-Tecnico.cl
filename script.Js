document.getElementById("formCita").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const equipo = document.getElementById("equipo").value;
    const servicio = document.getElementById("servicio").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    document.getElementById("mensaje").textContent =
        "✔ Cita agendada para " + nombre +
        " (" + equipo + ") - " + servicio +
        " el día " + fecha + " a las " + hora;

    this.reset();
});
