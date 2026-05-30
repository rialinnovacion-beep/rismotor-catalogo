const motos = [
    {
        key: "kam-250",
        nombre: "KAM 250",
        categoria: "deportiva",
        descripcion: "Mayor cilindrada para quienes quieren más potencia.",
        motor: "250 cc",
        tipoMotor: "Cadenero, 4 tiempos",
        alimentacion: "Carburador PZ30",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "23 HP / 7500 RPM",
        precio: "6,300",
        agotado: false,
        colores: [
            { nombre: "Negro", code: "#1a1a1a", img: "https://i.postimg.cc/Zq4jBZZb/KAM-250-BLACK.png" },
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/Zq4jBZZq/KAM-250-BLUE.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/fbD5tZZy/KAM-250-RED.png" }
        ]
    },
    {
        key: "baik-250",
        nombre: "BAIK 250",
        categoria: "deportiva",
        descripcion: "Naked deportiva con radiador de aceite, control y alarma.",
        motor: "250 cc",
        tipoMotor: "Cadenero, 4 tiempos",
        alimentacion: "Carburador estándar",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "23 HP / 7500 RPM",
        precio: "6,200",
        agotado: false,
        colores: [
            { nombre: "Negro", code: "#1a1a1a", img: "https://i.postimg.cc/NMvCgBpZ/BAIK-250-BLACK.jpg" },
            { nombre: "Gris", code: "#7d8792", img: "https://i.postimg.cc/9MHgWCJ6/BAIK-250-GREY.jpg" },
            { nombre: "Amarillo", code: "#f1c40f", img: "https://i.postimg.cc/pTMc2RsN/BAIK-250-YELLOW.jpg" }
        ]
    },
    {
        key: "mad-max-200",
        nombre: "MAD MAX 200",
        categoria: "trabajo",
        descripcion: "Resistente para ciudad y rutas mixtas.",
        motor: "200 cc",
        tipoMotor: "Varillero (OHV), gran torque",
        alimentacion: "Carburador estándar",
        frenos: "Tambor en ambas ruedas",
        potencia: "17 HP / 8000 RPM",
        precio: "4,500",
        agotado: false,
        colores: [
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/rpMg0ccK/MAD-MAX-200-BLUE.png" },
            { nombre: "Gris", code: "#8d959f", img: "https://i.postimg.cc/HLd3cHHJ/MAD-MAX-200-GRAY.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/1zsMnPPN/MAD-MAX-200-RED.png" }
        ]
    },
    {
        key: "mad-max-250",
        nombre: "MAD MAX 250",
        categoria: "trabajo",
        descripcion: "Base robusta para trabajo pesado.",
        motor: "250 cc",
        tipoMotor: "Varillero balanceado",
        alimentacion: "Carburador estándar",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "20 HP / 7500 RPM",
        precio: "5,300",
        agotado: false,
        colores: [
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/Zq4jBZZ3/MAD-MAX-250-BLUE.png" },
            { nombre: "Gris", code: "#8d959f", img: "https://i.postimg.cc/yNsngBBc/MAD-MAX-250-GRAY.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/zf8pb55C/MAD-MAX-250-RED.png" }
        ]
    },
    {
        key: "madison-300",
        nombre: "MADISON 300",
        categoria: "adventure",
        descripcion: "Confort urbano con estilo moderno.",
        motor: "300 cc",
        tipoMotor: "Varillero líquido",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "26 HP / 9000 RPM",
        precio: "6,300",
        agotado: false,
        colores: [
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/tgpDZyyt/MADISON-300-BLUE.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/KYxQkFFN/MADISON-300-RED.png" },
            { nombre: "Amarillo", code: "#f1c40f", img: "https://i.postimg.cc/N0Bb9YYD/MADISON-300-YELOW.png" }
        ]
    },
    {
        key: "sensei-gol-300",
        nombre: "SENSEI GOL 300",
        categoria: "trabajo",
        descripcion: "Agarre firme y alto rendimiento.",
        motor: "300 cc",
        tipoMotor: "Varillero balanceado",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "25 HP / 7500 RPM",
        precio: "5,800",
        agotado: false,
        colores: [
            { nombre: "Negro", code: "#1a1a1a", img: "https://i.postimg.cc/bvpLD886/SENSEI-GOL-300-BLACK.png" },
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/Bv4NLssY/SENSEI-GOL-300-BLUE.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/rpjj5bFG/SENSEI-GOL-300-RED.png" }
        ]
    },
    {
        key: "sensei-max-300",
        nombre: "SENSEI MAX 300",
        categoria: "trabajo",
        descripcion: "Versión premium con gran presencia.",
        motor: "300 cc",
        tipoMotor: "Varillero balanceado",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "25 HP / 7500 RPM",
        precio: "6,000",
        agotado: false,
        colores: [
            { nombre: "Beige", code: "#d5bc98", img: "https://i.postimg.cc/SKddc5Nd/SENSEI-MAX-300-BEIGH.png" },
            { nombre: "Gris", code: "#8d959f", img: "https://i.postimg.cc/tgkkFfC2/SENSEI-MAX-300-GRAY.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/3w1126Jt/SENSEI-MAX-300-RED.png" }
        ]
    },
    {
        key: "vencedor-200",
        nombre: "VENCEDOR 200",
        categoria: "trabajo",
        descripcion: "Trabajo diario con bajo consumo.",
        motor: "200 cc",
        tipoMotor: "Varillero (OHV)",
        alimentacion: "Carburador estándar",
        frenos: "Tambor en ambas ruedas",
        potencia: "17.5 HP / 8000 RPM",
        precio: "5,300",
        agotado: false,
        colores: [
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/SKddc5NT/VENCEDOR-200-BLUE.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/5tgg8GNk/VENCEDOR-200-RED.png" }
        ]
    },
    {
        key: "vencedor-300",
        nombre: "VENCEDOR 300",
        categoria: "trabajo",
        descripcion: "Fuerza y estabilidad para trayectos largos.",
        motor: "300 cc",
        tipoMotor: "Varillero balanceado",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "25 HP / 7500 RPM",
        precio: "5,800",
        agotado: false,
        colores: [
            { nombre: "Azul", code: "#1f5fd3", img: "https://i.postimg.cc/25GGnJ8J/VENCEDOR-300-BLUE.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/d10B6BhQ/VENCEDOR-300-RED.png" },
            { nombre: "Blanco", code: "#f1f5f9", img: "https://i.postimg.cc/XJv8L8rG/VENCEDOR-300-WHITE.png" }
        ]
    },
    {
        key: "vencedor-300-max",
        nombre: "VENCEDOR 300 MAX",
        categoria: "trabajo",
        descripcion: "Versión Max para mayor presencia.",
        motor: "300 cc",
        tipoMotor: "Varillero balanceado",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "25 HP / 7500 RPM",
        precio: "6,000",
        agotado: false,
        colores: [
            { nombre: "Beige", code: "#d5bc98", img: "https://i.postimg.cc/GpKKvNmC/VENCEDOR-300-MAX-BEIGH.png" },
            { nombre: "Gris", code: "#8d959f", img: "https://i.postimg.cc/7L99ScZx/VENCEDOR-300-MAX-GRAY.png" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/cHJmhmvN/VENCEDOR-300-MAX-RED.png" }
        ]
    },
    {
        key: "voraz-300",
        nombre: "VORAZ 300",
        categoria: "adventure",
        descripcion: "Adventure con exploradoras y estilo robusto.",
        motor: "300 cc",
        tipoMotor: "Varillero líquido",
        alimentacion: "Carburador de alto flujo",
        frenos: "Disco delantero / Tambor trasero",
        potencia: "26 HP / 9000 RPM",
        precio: "6,300",
        agotado: false,
        colores: [
            { nombre: "Beige", code: "#d5bc98", img: "https://i.postimg.cc/RhMPHGrs/VORAZ-300-BEIGH.jpg" },
            { nombre: "Gris", code: "#8d959f", img: "https://i.postimg.cc/8c1y6w8y/VORAZ-300-GREY.jpg" },
            { nombre: "Rojo", code: "#dc2f3a", img: "https://i.postimg.cc/hvSCdMFZ/VORAZ-300-RED.jpg" }
        ]
];

const botRules = [
    {
        keys: ["vencedor"],
        text: "🔥 ¡Excelente elección! La línea <b>VENCEDOR</b> es nuestra más buscada.<br>✅ Incluye placa, tarjeta y garantía."
    },
    {
        keys: ["placa", "placas", "tiempo", "demora"],
        text: "⏱️ El trámite de placa y tarjeta toma entre 20 y 26 días. Nosotros nos encargamos de todo el papeleo."
    },
    {
        keys: ["ubicacion", "tienda", "donde", "direccion", "lima", "trujillo"],
        text: "📍 Contamos con tiendas principales en <b>Lima</b> y <b>Trujillo</b> con stock para entrega inmediata. Para separar tu moto solo necesitamos: foto de tu DNI, nombre completo, ubicación de envío y modelo de moto."
    }
];

const catalogGrid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const chatToggle = document.getElementById("chatToggle");
const chatWidget = document.getElementById("chatWidget");
const closeChatBtn = document.getElementById("closeChatBtn");
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");
const showAllBtn = document.getElementById("showAllBtn");

function buildWhatsAppMessage(nombre, color, precio) {
    return `Hola RISMOTOR, quiero separar la ${nombre} en color ${color}. Precio aproximado S/ ${precio}. ¿Me ayudan con el pedido?`;
}

function formatColorName(nombre) {
    return nombre.replace(/\+/g, " ").trim();
}

function createColorButtons(moto, cardId, imageId) {
    return moto.colores
        .map((color) => {
            return `<button type="button" class="color-btn" title="${color.nombre}" style="background:${color.code}" data-img="${color.img}" data-color="${color.nombre}" aria-label="Seleccionar color ${color.nombre}" data-card="${cardId}" data-image="${imageId}"></button>`;
        })
        .join("");
}

function createCard(moto, index) {
    const imageId = `img-${moto.key}`;
    const cardId = `card-${moto.key}`;
    const defaultColor = moto.colores[0].nombre;
    const delay = index * 0.08;
    const wspLink = `https://wa.me/51967350685?text=${encodeURIComponent(buildWhatsAppMessage(moto.nombre, defaultColor, moto.precio))}`;

    return `
        <article class="moto-card ${moto.categoria} ${moto.agotado ? "sold-out" : ""}" id="${cardId}" data-nombre="${moto.nombre}" data-precio="${moto.precio}" data-category="${moto.categoria}" style="animation-delay: ${delay}s;">
            <img src="${moto.colores[0].img}" alt="${moto.nombre} en color ${defaultColor}" class="card-image" id="${imageId}">
            <div class="card-details">
                <div>
                    <h3 class="moto-title">${moto.nombre}</h3>
                    <p class="moto-sub">${moto.descripcion}</p>
                </div>
                ${moto.agotado ? '<span class="stock-badge">Agotado</span>' : ''}
                <div class="color-selector">
                    <span class="color-label">Color: <strong class="selected-color-text">${defaultColor}</strong></span>
                    <div class="color-group">${createColorButtons(moto, cardId, imageId)}</div>
                </div>
                <div class="moto-specs">
                    <span class="spec-item"><i class="fas fa-tachometer-alt"></i>${moto.motor}</span>
                    <span class="spec-item"><i class="fas fa-bolt"></i>${moto.potencia}</span>
                </div>
                <span class="price-tag">S/ ${moto.precio}</span>
                <button class="secondary-btn btn-details" style="width: 100%; border: 1px solid var(--accent); color: var(--accent); background: transparent;" data-id="${moto.key}">Ver ficha técnica</button>
                <a class="btn-buy" href="${wspLink}" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i> Consultar por WhatsApp</a>
            </div>
        </article>`;
}

function renderCatalog(items = motos) {
    catalogGrid.innerHTML = items.map((moto, index) => createCard(moto, index)).join("");
    
    // Asignar evento a los nuevos botones de detalles
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const motoKey = e.target.getAttribute('data-id');
            const motoInfo = motos.find(m => m.key === motoKey);
            abrirModal(motoInfo);
        });
    });
}

function abrirModal(moto) {
    const defaultColor = moto.colores[0].nombre;
    const wspLink = `https://wa.me/51967350685?text=${encodeURIComponent(buildWhatsAppMessage(moto.nombre, defaultColor, moto.precio))}`;

    modalBody.innerHTML = `
        <div class="modal-grid">
            <div>
                <img src="${moto.colores[0].img}" alt="${moto.nombre}" class="modal-image">
            </div>
            <div>
                <h2 class="moto-title" style="font-size: 2rem;">${moto.nombre}</h2>
                <p class="price-tag" style="margin: 0.5rem 0;">S/ ${moto.precio}</p>
                <p>${moto.descripcion}</p>
                
                <ul class="modal-specs-list">
                    <li><span>Cilindrada:</span> <strong>${moto.motor}</strong></li>
                    <li><span>Motor:</span> <strong>${moto.tipoMotor}</strong></li>
                    <li><span>Alimentación:</span> <strong>${moto.alimentacion}</strong></li>
                    <li><span>Frenos:</span> <strong>${moto.frenos}</strong></li>
                    <li><span>Potencia:</span> <strong>${moto.potencia}</strong></li>
                </ul>
                
                <a href="${wspLink}" target="_blank" class="btn-buy"><i class="fab fa-whatsapp"></i> Separar por WhatsApp</a>
            </div>
        </div>
    `;
    productModal.classList.remove("hidden");
}

function cerrarModal() {
    productModal.classList.add("hidden");
}

function updateWhatsAppLink(card, colorName) {
    const action = card.querySelector(".btn-buy");
    if (!action || action.classList.contains("disabled")) return;

    const nombre = card.dataset.nombre;
    const precio = card.dataset.precio;
    const mensaje = buildWhatsAppMessage(nombre, colorName, precio);
    action.href = `https://wa.me/51967350685?text=${encodeURIComponent(mensaje)}`;
}

function handleCardInteraction(event) {
    const button = event.target.closest(".color-btn");
    if (!button) return;

    const cardId = button.dataset.card;
    const imageId = button.dataset.image;
    const imageUrl = button.dataset.img;
    const colorName = button.dataset.color;
    const image = document.getElementById(imageId);
    const card = document.getElementById(cardId);

    if (image) {
        image.style.opacity = "0.4";
        setTimeout(() => {
            image.src = imageUrl;
            image.style.opacity = "1";
        }, 180);
    }

    if (card) {
        const selectedText = card.querySelector(".selected-color-text");
        if (selectedText) selectedText.textContent = colorName;
        updateWhatsAppLink(card, colorName);
    }
}

function filterCatalog(category) {
    const query = searchInput.value.trim().toLowerCase();

    const visibleItems = motos.filter((moto) => {
        const matchesCategory = category === "all" || moto.categoria === category;
        const matchesSearch = moto.nombre.toLowerCase().includes(query) || moto.descripcion.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    renderCatalog(visibleItems);
}

function handleFilterClick(event) {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterCatalog(button.dataset.category);
}

function handleSearchInput() {
    const activeButton = document.querySelector(".filter-btn.active");
    const category = activeButton ? activeButton.dataset.category : "all";
    filterCatalog(category);
}

function appendMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = text;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotReply(message) {
    const lowerMessage = message.toLowerCase();

    const rule = botRules.find((ruleItem) => ruleItem.keys.some((key) => lowerMessage.includes(key)));
    if (rule) return rule.text;

    return "Buenísima pregunta 🤔 Para ayudarte al detalle, pulsa el botón de WhatsApp en el modelo que te interesa y charlamos directo. ¿Quieres una recomendación entre Trabajo, Deportiva o Adventure?";
}

function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    chatInput.value = "";

    setTimeout(() => {
        appendMessage(getBotReply(message), "bot");
    }, 500);
}

function toggleChatWidget() {
    const isClosed = chatWidget.classList.toggle("closed");
    chatWidget.setAttribute("aria-hidden", isClosed ? "true" : "false");
}

function init() {
    renderCatalog();

    catalogGrid.addEventListener("click", handleCardInteraction);
    document.querySelector(".filter-buttons").addEventListener("click", handleFilterClick);
    searchInput.addEventListener("input", handleSearchInput);

    // Event listeners del modal
    closeModalBtn.addEventListener("click", cerrarModal);
    productModal.addEventListener("click", (e) => {
        if (e.target === productModal) cerrarModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !productModal.classList.contains("hidden")) cerrarModal();
    });

    chatToggle.addEventListener("click", toggleChatWidget);
    closeChatBtn.addEventListener("click", toggleChatWidget);
    sendChatBtn.addEventListener("click", sendChatMessage);
    chatInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") sendChatMessage();
    });

    showAllBtn.addEventListener("click", () => {
        document.querySelector(".filter-btn[data-category='all']")?.click();
        window.location.hash = "#catalogSection";
    });
}

init();
