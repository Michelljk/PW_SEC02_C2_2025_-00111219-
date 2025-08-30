// Variables para controlar el estado de los botones
let isRowLayout = false;
let isTitleChanged = false;
let areColorsChanged = false;
let isImageAdded = false;

// Función para cambiar el layout de columnas a filas
function toggleLayout() {
    const citiesContainer = document.getElementById("cities-container");
    
    if (!isRowLayout) {
        citiesContainer.classList.add("row-layout");
        isRowLayout = true;
    } else {
        citiesContainer.classList.remove("row-layout");
        isRowLayout = false;
    }
}

// Función para cambiar el título del header
function changeTitle() {
    const titleElement = document.getElementById("main-title");
    
    if (!isTitleChanged) {
        titleElement.textContent = "HTML & CSS: Curso práctico avanzado";
        isTitleChanged = true;
    } else {
        titleElement.textContent = "University Demo";
        isTitleChanged = false;
    }
}

// Función para cambiar colores de los títulos y textos de las ciudades
function changeColors() {
    const cityTitles = document.querySelectorAll(".city-title");
    const cityDescriptions = document.querySelectorAll(".city-description");
    const cityDetails = document.querySelectorAll(".city-details");
    const cityExtras = document.querySelectorAll(".city-extra");
    
    if (!areColorsChanged) {
        // Cambiar a nuevos colores
        cityTitles.forEach(title => {
            title.classList.add("changed-color");
        });
        
        cityDescriptions.forEach(desc => {
            desc.classList.add("changed-color");
        });

        cityDetails.forEach(detail => {
            detail.classList.add("changed-color");
        });

        cityExtras.forEach(extra => {
            extra.classList.add("changed-color");
        });
        
        areColorsChanged = true;
    } else {
        // Volver a colores originales
        cityTitles.forEach(title => {
            title.classList.remove("changed-color");
        });
        
        cityDescriptions.forEach(desc => {
            desc.classList.remove("changed-color");
        });

        cityDetails.forEach(detail => {
            detail.classList.remove("changed-color");
        });

        cityExtras.forEach(extra => {
            extra.classList.remove("changed-color");
        });
        
        areColorsChanged = false;
    }
}

// Función para agregar imagen al footer
function addImageToFooter() {
    const footerImageContainer = document.getElementById("footer-image-container");
    
    if (!isImageAdded) {
        const img = document.createElement("img");
        img.src = "https://img.freepik.com/foto-gratis/vista-reloj-ornamental-ciudad-londres_23-2149437484.jpg"; 
        img.alt = "Footer Image";
        img.style.maxWidth = "100%";
        img.style.height = "auto";
        img.style.marginTop = "10px";
        
        footerImageContainer.appendChild(img );
        isImageAdded = true;
    } else {
        footerImageContainer.innerHTML = "";
        isImageAdded = false;
    }
}

// Event listeners para los botones
document.addEventListener("DOMContentLoaded", function() {
    // Botón para cambiar layout
    document.getElementById("btn-layout").addEventListener("click", toggleLayout);
    
    // Botón para cambiar título
    document.getElementById("btn-title").addEventListener("click", changeTitle);
    
    // Botón para cambiar colores
    document.getElementById("btn-colors").addEventListener("click", changeColors);
    
    // Botón para agregar imagen
    document.getElementById("btn-image").addEventListener("click", addImageToFooter);
});
