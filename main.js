// Array con objetos que representan las armas
// Cada objeto tiene nombre, emoji, tipo de arma, tipo de magia, y stats (ataque, velocidad, poder mágico)
const weapons = [
    { name: "Pistola", emoji: "🔫", type: "disparo", magic: "trueno", atk: 7, speed: 9, magicPower: 3 },
    { name: "Espada", emoji: "⚔️", type: "cortante", magic: "fuego", atk: 9, speed: 6, magicPower: 4 },
    { name: "Mazo", emoji: "🔨", type: "contundente", magic: "tierra", atk: 10, speed: 4, magicPower: 2 },
    { name: "Láser", emoji: "🔦", type: "laser", magic: "luz", atk: 8, speed: 7, magicPower: 5 },
    { name: "Arco", emoji: "🏹", type: "disparo", magic: "aire", atk: 6, speed: 8, magicPower: 4 },
    { name: "Cuchillo", emoji: "🔪", type: "cortante", magic: "oscuridad", atk: 7, speed: 9, magicPower: 5 },
    { name: "Bastón", emoji: "🪄", type: "contundente", magic: "agua", atk: 4, speed: 5, magicPower: 9 },
    { name: "Espada láser", emoji: "🗡️", type: "laser", magic: "trueno", atk: 10, speed: 7, magicPower: 6 },
    { name: "Rifle de asalto", emoji: "🔫", type: "disparo", magic: "trueno", atk: 9, speed: 8, magicPower: 2 },
    { name: "Katana", emoji: "⚔️", type: "cortante", magic: "aire", atk: 10, speed: 9, magicPower: 3 },
    { name: "Martillo de guerra", emoji: "🔨", type: "contundente", magic: "tierra", atk: 11, speed: 3, magicPower: 1 },
    { name: "Cañón láser", emoji: "🔦", type: "laser", magic: "luz", atk: 9, speed: 6, magicPower: 5 },
    { name: "Ballesta", emoji: "🏹", type: "disparo", magic: "oscuridad", atk: 7, speed: 7, magicPower: 4 },
    { name: "Daga", emoji: "🔪", type: "cortante", magic: "trueno", atk: 6, speed: 10, magicPower: 4 },
    { name: "Vara mágica", emoji: "🪄", type: "contundente", magic: "luz", atk: 5, speed: 6, magicPower: 10 },
    { name: "Espada de plasma", emoji: "🗡️", type: "laser", magic: "fuego", atk: 11, speed: 8, magicPower: 7 },
    { name: "Sable ígneo", emoji: "⚔️", type: "cortante", magic: "fuego", atk: 10, speed: 8, magicPower: 6 },
    { name: "Cañón congelante", emoji: "🔦", type: "laser", magic: "hielo", atk: 10, speed: 8, magicPower: 6 }
];

// Obtener referencia al elemento UL donde se mostrarán las armas
const weaponList = document.getElementById("weapon-list");
// Obtener referencia al mensaje que indica que no hay resultados al filtrar
const noResults = document.getElementById("no-results");

// Objeto para llevar el estado actual de los filtros activos
// Cada propiedad es un Set que guarda los valores seleccionados para esa categoría
const activeFilters = {
    "weapon-type": new Set(),
    "magic-type": new Set()
};

// Añadir evento click a cada contenedor de chips para manejar selección de filtros
document.querySelectorAll(".chips").forEach(chipsContainer => {
    chipsContainer.addEventListener("click", e => {
        // Obtener el chip (elemento) más cercano al lugar del click
        const chip = e.target.closest(".chip");
        if (!chip) return; // Si no se hizo click en un chip, salir

        // Obtener el tipo de filtro del contenedor (weapon-type o magic-type)
        const filterType = chipsContainer.dataset.filter;
        // Obtener el valor del chip (ej. "fuego", "trueno", etc.)
        const value = chip.dataset.value;

        // Si el valor ya está en los filtros activos, se elimina (desmarca)
        if (activeFilters[filterType].has(value)) {
            activeFilters[filterType].delete(value);
            chip.classList.remove("selected"); // Cambiar estilo para mostrar que no está seleccionado
        } else {
            // Si no está, agregarlo (marcar)
            activeFilters[filterType].add(value);
            chip.classList.add("selected"); // Cambiar estilo para mostrar que está seleccionado
        }

        // Volver a renderizar la lista de armas con los filtros aplicados
        renderWeapons();
    });
});

// Función que filtra y muestra las armas en la lista según filtros activos
function renderWeapons() {
    // Filtrar las armas según si coinciden con los filtros seleccionados
    const filtered = weapons.filter(w => {
        // Comprobar si coincide el tipo de arma (o si no hay filtro activo en ese tipo)
        const matchWeapon = activeFilters["weapon-type"].size === 0 || activeFilters["weapon-type"].has(w.type);
        // Comprobar si coincide el tipo de magia (o si no hay filtro activo en ese tipo)
        const matchMagic = activeFilters["magic-type"].size === 0 || activeFilters["magic-type"].has(w.magic);
        // Solo incluir armas que coincidan en ambos filtros
        return matchWeapon && matchMagic;
    });

    // Limpiar la lista de armas antes de renderizar
    weaponList.innerHTML = "";

    // Mostrar mensaje si no hay resultados tras filtrar
    if (filtered.length === 0) {
        noResults.style.display = "block";
        return;
    } else {
        noResults.style.display = "none";
    }

    // Por cada arma filtrada, crear un elemento <li> y rellenar con la info
    filtered.forEach(w => {
        const li = document.createElement("li");
        li.className = "weapon card";

        // Estructura interna del <li> con emoji, nombre, stats y categorías
        li.innerHTML = `
            <div class="emoji">${w.emoji}</div>
            <div>
                <div class="weapon-name">${w.name}</div>
                <div class="stats">
                    <div><strong>ATK:</strong> ${w.atk}</div>
                    <div><strong>Speed:</strong> ${w.speed}</div>
                    <div><strong>Magic:</strong> ${w.magicPower}</div>
                </div>
                <div class="category">Tipo arma: ${w.type} - Magia: ${w.magic}</div>
            </div>
        `;

        // Agregar el <li> a la lista visible en el DOM
        weaponList.appendChild(li);
    });
}

// Llamar a renderWeapons() inicialmente para mostrar todas las armas sin filtro
renderWeapons();