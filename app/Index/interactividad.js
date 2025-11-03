/*global document, window, alert */

document.addEventListener("DOMContentLoaded", function () {
    // Alerta de bienvenida
    let alerta = document.createElement("div");
    alerta.className = "alert-glamour text-center";
    alerta.role = "alert";
    alerta.innerText = "¡Bienvenida a Glamour!\n" + 
        "Descubre productos que realzan tu belleza";
    document.body.insertBefore(alerta, document.body.firstChild);

    // Mensaje de saludo
    mostrarMensaje("Claudia");

    // Función para mostrar el modal
    function mostrarModal(producto) {
        const modal = document.createElement("div");
        modal.className = "modal-glamour";

        modal.innerHTML = "<div class=\"modal-glamour-content\">" +
            " " + " <span class=\"modal-glamour-close\">&times;</span>" +
            " " + " <p>¡Has seleccionado 5 unidades de <strong>" +
            " " + producto +
            " " + " </strong>, la cantidad recomendada!</p>" +
            " " + " </div>";

        document.body.appendChild(modal);
        modal.style.display = "block";

        modal.querySelector(".modal-glamour-close").onclick = function () {
            modal.remove();
        };

        window.onclick = function (event) {
            if (event.target === modal) {
                modal.remove();
            }
        };
    }

    // Función de saludo
    function mostrarMensaje(nombre) {
        alert("Hola " + nombre + ", gracias por visitar nuestra página");
    }

    // Validación por producto
    const botones = document.querySelectorAll(".enviar-btn");

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const fila = boton.closest("tr");
            const input = fila.querySelector(".cantidad-input");
            const cantidad = parseInt(input.value, 10);
            const producto = input.dataset.producto;

            if (cantidad === 5) {
                mostrarModal(producto);
            }
        });
    });
});