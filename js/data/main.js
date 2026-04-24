// js/data/main.js
function insertarFooter() {
    fetch('components/footer.html') 
        .then(respuesta => {
            if (!respuesta.ok) throw new Error("No se encontró el archivo en components/footer.html");
            return respuesta.text();
        })
        .then(datos => {
            const el = document.getElementById('footer');
            if (el) {
                el.innerHTML = datos;
                console.log("Footer cargado correctamente desde la carpeta components");
            }
        })
        .catch(error => console.error('Error detallado:', error));
}

document.addEventListener('DOMContentLoaded', insertarFooter);