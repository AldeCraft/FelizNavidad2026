
const de = document.getElementById("de");
const para = document.getElementById("para");
const mensajeInput = document.getElementById("mensajeInput");

// Actualizar nombres
de.addEventListener("input", () => {
    const nombre = de.value.trim();

    document.getElementById("nombreDe").textContent =
        nombre || "Tu nombre";

    document.getElementById("firma").textContent =
        nombre ? `Con cariño, ${nombre} 🎁` : "🎁 ¡Felices fiestas! 🎁";
});

para.addEventListener("input", () => {
    document.getElementById("nombrePara").textContent =
        para.value.trim() || "Alguien especial";
});

// Actualizar mensaje
mensajeInput.addEventListener("input", () => {
    document.getElementById("mensaje").textContent =
        mensajeInput.value.trim() ||
        "Que esta Navidad esté llena de alegría, amor y momentos inolvidables.";
});

// Cargar dibujo personal
document.getElementById("imagenInput").addEventListener(
    "change",
    function() {

        const archivo = this.files[0];
        const dibujo = document.getElementById("dibujo");

        if (!archivo) {
            dibujo.hidden = true;
            dibujo.removeAttribute("src");
            return;
        }

        if (!archivo.type.startsWith("image/")) {
            alert("Selecciona un archivo de imagen válido.");
            this.value = "";
            return;
        }

        const lector = new FileReader();

        lector.onload = function(e) {
            dibujo.src = e.target.result;
            dibujo.hidden = false;
        };

        lector.readAsDataURL(archivo);
    }
);

// Compartir carta
async function compartir() {

    if (navigator.share) {

        try {
            await navigator.share({
                title: "¡Feliz Navidad y Próspero Año Nuevo!",
                text: "Te deseo una Navidad llena de alegría y un excelente Año Nuevo."
            });
        } catch (error) {
            console.log("Compartir cancelado.");
        }

    } else {

        alert(
            "Tu navegador no permite compartir directamente. " +
            "Puedes guardar la carta como PDF."
        );

    }
}