/*
  IMPORTANTE:
  Pega dentro de catalogoLibros el catálogo original
  que ya tienes en tu antiguo index.html.
*/

const catalogoLibros = [

    // MATRIMONIOS Y PADRES
    {clave:"2964",nombre:"CÓMO ALCANZAR LA DICHA EN EL MATRIMONIO",categoria:"MATRIMONIOS Y PADRES",contado:396,credito:440},
    {clave:"3181",nombre:"EN MI CASA QUIEN MANDA A QUIEN",categoria:"MATRIMONIOS Y PADRES",contado:360,credito:400},
    {clave:"2666",nombre:"FAMILIAS FELICES NO PERFECTAS *",categoria:"MATRIMONIOS Y PADRES",contado:400,credito:400},
    {clave:"1512",nombre:"HIJOS TRIUNFADORES",categoria:"MATRIMONIOS Y PADRES",contado:558,credito:620},
    {clave:"3400",nombre:"LAS ESTACIONES DEL AMOR",categoria:"MATRIMONIOS Y PADRES",contado:486,credito:540},
    {clave:"1890",nombre:"ME CASARÍA DE NUEVO CONTIGO",categoria:"MATRIMONIOS Y PADRES",contado:513,credito:570},
    {clave:"1733",nombre:"OYE TENGO ALGO QUE DECIRTE *",categoria:"MATRIMONIOS Y PADRES",contado:440,credito:440},
    {clave:"2311",nombre:"¿QUÉ LE PASA A MI CUERPO?",categoria:"MATRIMONIOS Y PADRES",contado:216,credito:240},
    {clave:"2066",nombre:"QUERIDA HIJA QUERIDO HIJO",categoria:"MATRIMONIOS Y PADRES",contado:513,credito:570},

    // NIÑOS
    {clave:"2969",nombre:"BIBLE STORIES FOR THE LITTLE ONES",categoria:"NIÑOS",contado:279,credito:310},
    {clave:"3226",nombre:"COLECCIÓN ANIMALES EXTRAORDINARIOS",categoria:"NIÑOS",contado:4320,credito:4800},
    {clave:"3387",nombre:"CUADERNO DE ACTIVIDADES ANIMALES EXTRAORDINARIOS",categoria:"NIÑOS",contado:534.60,credito:594},
    {clave:"2336",nombre:"COLECCIÓN DESCUBRE LA BIBLIA 6 TOMOS",categoria:"NIÑOS",contado:5544,credito:6160},
    {clave:"3106",nombre:"CRECE FELIZ CRECE CON SALUD",categoria:"NIÑOS",contado:396,credito:440},
    {clave:"2898",nombre:"CRECE FELIZ CRECE CON VALORES",categoria:"NIÑOS",contado:594,credito:660},
    {clave:"1217",nombre:"HABÍA UNA VEZ UN ZOOLÓGICO",categoria:"NIÑOS",contado:216,credito:240},
    {clave:"2975",nombre:"HISTORIAS DE LA BIBLIA PARA LOS MÁS PEQUEÑOS",categoria:"NIÑOS",contado:315,credito:350},
    {clave:"1511",nombre:"PRIMEROS PASOS",categoria:"NIÑOS",contado:396,credito:440},
    {clave:"2624",nombre:"VIVE CON VALORES",categoria:"NIÑOS",contado:216,credito:240},

    // JÓVENES
    {clave:"1495",nombre:"CÓMO TRIUNFAR EN EL AMOR",categoria:"JÓVENES",contado:396,credito:440},
    {clave:"2667",nombre:"DESAFÍA TUS LÍMITES",categoria:"JÓVENES",contado:558,credito:620},
    {clave:"2623",nombre:"SEXO Y JUVENTUD *",categoria:"JÓVENES",contado:220,credito:220},
    {clave:"2622",nombre:"20 COSAS QUE DEBES SABER SOBRE EL NOVIAZGO",categoria:"JÓVENES",contado:171,credito:190},

    // SUPERACIÓN PERSONAL
    {clave:"3120",nombre:"CON GANAS DE TRIUNFAR",categoria:"SUPERACIÓN PERSONAL",contado:495,credito:550},
    {clave:"2610",nombre:"TÚ TAMBIÉN PUEDES LLEGAR",categoria:"SUPERACIÓN PERSONAL",contado:558,credito:620},
    {clave:"2952",nombre:"20 COSAS QUE DEBES SABER SOBRE LA AUTOESTIMA",categoria:"SUPERACIÓN PERSONAL",contado:171,credito:190},

    // ESTILO DE VIDA
    {clave:"2061",nombre:"COLECCIÓN VIDA ABUNDANTE 10 TOMOS",categoria:"ESTILO DE VIDA",contado:477,credito:530},
    {clave:"3163",nombre:"ADELANTE CON TU SALUD *",categoria:"ESTILO DE VIDA",contado:400,credito:400},
    {clave:"1047",nombre:"A PESAR DE TODO QUÉ LINDA ES LA VIDA",categoria:"ESTILO DE VIDA",contado:441,credito:490},
    {clave:"2910",nombre:"CÁNCER *",categoria:"ESTILO DE VIDA",contado:600,credito:600},
    {clave:"2981",nombre:"CÁNCER - INGLÉS *",categoria:"ESTILO DE VIDA",contado:1300,credito:1300},
    {clave:"2399",nombre:"DISFRUTA LA VIDA *",categoria:"ESTILO DE VIDA",contado:800,credito:800},
    {clave:"3161",nombre:"¡EL DINERO CUENTA!",categoria:"ESTILO DE VIDA",contado:513,credito:570},
    {clave:"2739",nombre:"EL PODER INTEGRAL DEL EJERCICIO FÍSICO *",categoria:"ESTILO DE VIDA",contado:400,credito:400},
    {clave:"2893",nombre:"FELICIDAD A TU ALCANCE *",categoria:"ESTILO DE VIDA",contado:260,credito:260},
    {clave:"3426",nombre:"HÁBITOS DE LA GENTE FELIZ",categoria:"ESTILO DE VIDA",contado:567,credito:630},
    {clave:"2217",nombre:"OBESIDAD Y SOBREPESO *",categoria:"ESTILO DE VIDA",contado:300,credito:300},
    {clave:"3162",nombre:"PARA VIVIR MEJOR *",categoria:"ESTILO DE VIDA",contado:400,credito:400},
    {clave:"3435",nombre:"RELACIONES HUMANAS POSITIVAS (2da. Edición)",categoria:"ESTILO DE VIDA",contado:585,credito:650},
    {clave:"2627",nombre:"VIVE SANO Y SÉ FELIZ",categoria:"ESTILO DE VIDA",contado:160,credito:160},
    {clave:"2968",nombre:"30 DÍAS PARA CAMBIAR TU VIDA ¡COMENZANDO HOY!",categoria:"ESTILO DE VIDA",contado:558,credito:620},
    {clave:"2609",nombre:"101 SECRETOS PARA UNA VIDA SANA *",categoria:"ESTILO DE VIDA",contado:340,credito:340},

    // SALUD MENTAL
    {clave:"2817",nombre:"CÓMO ENFRENTAR LAS CRISIS *",categoria:"SALUD MENTAL",contado:380,credito:380},
    {clave:"3231",nombre:"UN CORAZÓN TRANQUILO",categoria:"SALUD MENTAL",contado:486,credito:540},
    {clave:"3029",nombre:"20 COSAS QUE DEBES SABER SOBRE EL ESTRÉS Y LA ANSIEDAD",categoria:"SALUD MENTAL",contado:171,credito:190},
    {clave:"2807",nombre:"20 COSAS QUE DEBES SABER SOBRE LA DEPRESIÓN",categoria:"SALUD MENTAL",contado:171,credito:190},

    // NUTRICIÓN
    {clave:"2816",nombre:"¡BEBIDAS SALUDABLES NUTRITIVAS Y DELICIOSAS!",categoria:"NUTRICIÓN",contado:558,credito:620},
    {clave:"1442",nombre:"DULCEMENTE SALUDABLE",categoria:"NUTRICIÓN",contado:513,credito:570},
    {clave:"1391",nombre:"EL PODER MEDICINAL DE LAS PLANTAS",categoria:"NUTRICIÓN",contado:693,credito:770},
    {clave:"2611",nombre:"EL PODER MEDICINAL DE LOS JUGOS",categoria:"NUTRICIÓN",contado:1287,credito:1430},
    {clave:"3336",nombre:"EL PODER MEDICINAL DE LOS SUPERALIMENTOS",categoria:"NUTRICIÓN",contado:1296,credito:1440},
    {clave:"2866",nombre:"EL RETO VERDE 28 DÍAS DE COMER ENSALADAS",categoria:"NUTRICIÓN",contado:216,credito:240},
    {clave:"2892",nombre:"NUTRICIÓN PARA VIVIR MÁS Y MEJOR *",categoria:"NUTRICIÓN",contado:400,credito:400},
    {clave:"3035",nombre:"QUE TU ALIMENTO SEA TU MEDICINA",categoria:"NUTRICIÓN",contado:558,credito:620},
    {clave:"3112",nombre:"RECETAS SALUDABLES PARA TODA OCASIÓN",categoria:"NUTRICIÓN",contado:558,credito:620},

    // VALORES
    {clave:"3075",nombre:"BIBLIA DE LA FAMILIA SAFELIZ",categoria:"VALORES",contado:4554,credito:5060},
    {clave:"2200",nombre:"COLECCIÓN TESOROS DE VIDA",categoria:"VALORES",contado:3960,credito:4400},
    {clave:"3232",nombre:"CUANDO EL ÉXITO NO ES SUFICIENTE",categoria:"VALORES",contado:621,credito:690},
    {clave:"3077",nombre:"EL MISTERIO DE LA PROFECÍA",categoria:"VALORES",contado:495,credito:550},
    {clave:"1125",nombre:"FUERZA PARA VENCER",categoria:"VALORES",contado:396,credito:440},
    {clave:"1389",nombre:"HERMOSAS ENSEÑANZAS DE LA BIBLIA TAPA DURA",categoria:"VALORES",contado:792,credito:880},

    // OFERTAS
    {clave:"2310",nombre:"COLECCIÓN AHORA SÍ QUIERO LEER 2 TOMOS",categoria:"OFERTA",contado:990,credito:1100},
    {clave:"2327",nombre:"RELACIONES HUMANAS POSITIVAS *",categoria:"OFERTA",contado:360,credito:360},
    {clave:"1632",nombre:"ENCICLOPEDIA DE LAS PLANTAS MEDICINALES",categoria:"OFERTA",contado:4950,credito:5500}
];

// DATOS GUARDADOS
const STORAGE = "colportajePRO2026";

function cargarDatos() {
    try {
        const datos = JSON.parse(localStorage.getItem(STORAGE));
        return {
            ventas: Array.isArray(datos?.ventas) ? datos.ventas : [],
            libros: Array.isArray(datos?.libros) ? datos.libros : []
        };
    } catch {
        return { ventas: [], libros: [] };
    }
}

let datosGuardados = cargarDatos();

let ventas = datosGuardados.ventas;
let librosExtra = datosGuardados.libros;

function guardar() {
    localStorage.setItem(STORAGE, JSON.stringify({
        ventas,
        libros: librosExtra
    }));
}

function todosLosLibros() {
    const claves = new Set(catalogoLibros.map(l => l.clave));
    return [
        ...catalogoLibros,
        ...librosExtra.filter(l => !claves.has(l.clave))
    ];
}

function moneda(valor) {
    return Number(valor || 0).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });
}

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function aviso(mensaje) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// NAVEGACIÓN
const titulos = {
    dashboard: "Dashboard",
    ventas: "Nueva venta",
    catalogo: "Catálogo de libros",
    historial: "Historial de ventas",
    deudas: "Créditos y deudas"
};

function cambiarSeccion(nombre) {
    document.querySelectorAll(".section").forEach(s => {
        s.classList.toggle("active", s.id === nombre);
    });

    document.querySelectorAll(".nav-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.section === nombre);
    });

    document.getElementById("page-title").textContent =
        titulos[nombre] || "Colportaje PRO";

    if (nombre === "dashboard") actualizarDashboard();
    if (nombre === "catalogo") renderCatalogo();
    if (nombre === "historial") renderHistorial();
    if (nombre === "deudas") renderDeudas();
}

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        cambiarSeccion(btn.dataset.section);
    });
});

document.querySelectorAll("[data-go]").forEach(btn => {
    btn.addEventListener("click", () => {
        cambiarSeccion(btn.dataset.go);
    });
});

// CATÁLOGO Y BUSCADOR
function prepararCatalogo() {
    const libros = todosLosLibros();
    const datalist = document.getElementById("lista-catalogo");
    const categorias = [...new Set(libros.map(l => l.categoria))];

    datalist.innerHTML = libros.map(l =>
        `<option value="${escapar(l.clave + " - " + l.nombre)}"></option>`
    ).join("");

    document.getElementById("categoria-catalogo").innerHTML =
        '<option value="TODAS">Todas las categorías</option>' +
        categorias.map(c =>
            `<option value="${escapar(c)}">${escapar(c)}</option>`
        ).join("");

    document.getElementById("total-catalogo").textContent =
        libros.length + " libros";
}

function encontrarLibro(valor) {
    const texto = valor.trim().toLowerCase();

    return todosLosLibros().find(l =>
        texto === String(l.clave).toLowerCase() ||
        texto === `${l.clave} - ${l.nombre}`.toLowerCase() ||
        texto === l.nombre.toLowerCase()
    );
}

function renderCatalogo() {
    const texto = document.getElementById("buscar-catalogo")
        .value.toLowerCase();

    const categoria = document.getElementById("categoria-catalogo").value;

    const filtrados = todosLosLibros().filter(l => {
        const coincide =
            l.nombre.toLowerCase().includes(texto) ||
            String(l.clave).includes(texto);

        return coincide &&
            (categoria === "TODAS" || l.categoria === categoria);
    });

    document.getElementById("tabla-catalogo").innerHTML =
        filtrados.map(l => `
            <tr>
                <td>${escapar(l.clave)}</td>
                <td>${escapar(l.nombre)}</td>
                <td>${escapar(l.categoria)}</td>
                <td>${moneda(l.contado)}</td>
                <td>${moneda(l.credito)}</td>
            </tr>
        `).join("") ||
        '<tr><td colspan="5">No se encontraron libros.</td></tr>';
}

document.getElementById("buscar-catalogo")
    .addEventListener("input", renderCatalogo);

document.getElementById("categoria-catalogo")
    .addEventListener("change", renderCatalogo);

// AGREGAR LIBRO
document.getElementById("form-libro").addEventListener("submit", e => {
    e.preventDefault();

    const libro = {
        clave: document.getElementById("nuevo-clave").value.trim(),
        nombre: document.getElementById("nuevo-nombre").value.trim(),
        categoria: document.getElementById("nuevo-categoria").value.trim().toUpperCase(),
        contado: Number(document.getElementById("nuevo-contado").value),
        credito: Number(document.getElementById("nuevo-credito").value)
    };

    if (!libro.clave || !libro.nombre || !libro.categoria ||
        !Number.isFinite(libro.contado) || !Number.isFinite(libro.credito) ||
        libro.contado < 0 || libro.credito < 0) {
        aviso("Revisa los datos del libro.");
        return;
    }

    if (todosLosLibros().some(l => l.clave === libro.clave)) {
        aviso("Esa clave ya existe.");
        return;
    }

    librosExtra.push(libro);
    guardar();
    e.target.reset();

    prepararCatalogo();
    renderCatalogo();
    aviso("Libro agregado correctamente.");
});

// FORMULARIO DE VENTA
const campoLibro = document.getElementById("venta-libro");
const campoCantidad = document.getElementById("cantidad");
const campoPrecio = document.getElementById("precio-unitario");
const campoTipo = document.getElementById("tipo-pago");
const campoAbono = document.getElementById("abono");

function actualizarVistaVenta() {
    const cantidad = Math.max(0, Number(campoCantidad.value) || 0);
    const precio = Math.max(0, Number(campoPrecio.value) || 0);
    const total = cantidad * precio;

    document.getElementById("vista-total").textContent = moneda(total);
    document.getElementById("vista-comision").textContent =
        moneda(total * 0.10);
}

campoLibro.addEventListener("change", () => {
    const libro = encontrarLibro(campoLibro.value);

    if (!libro) {
        aviso("Selecciona un libro válido del catálogo.");
        return;
    }

    campoTipo.dispatchEvent(new Event("change"));
});

campoTipo.addEventListener("change", () => {
    const libro = encontrarLibro(campoLibro.value);

    if (libro) {
        campoPrecio.value = campoTipo.value === "Crédito"
            ? libro.credito
            : libro.contado;
    }

    actualizarVistaVenta();
});

[campoCantidad, campoPrecio, campoAbono].forEach(campo => {
    campo.addEventListener("input", actualizarVistaVenta);
});

document.getElementById("form-venta").addEventListener("submit", e => {
    e.preventDefault();

    const libro = encontrarLibro(campoLibro.value);

    if (!libro) {
        aviso("Selecciona un libro del catálogo.");
        return;
    }

    const cantidad = Number(campoCantidad.value);
    const precio = Number(campoPrecio.value);
    const total = cantidad * precio;
    const tipo = campoTipo.value;
    let pagado = Number(campoAbono.value);

    if (!Number.isInteger(cantidad) || cantidad < 1 ||
        !Number.isFinite(precio) || precio < 0 ||
        !Number.isFinite(pagado) || pagado < 0) {
        aviso("Verifica cantidad, precio y abono.");
        return;
    }

    if (tipo === "Contado") pagado = total;

    if (pagado > total) {
        aviso("El abono no puede superar el total.");
        return;
    }

    const venta = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        fecha: new Date().toISOString(),
        clave: libro.clave,
        libro: libro.nombre,
        cliente: document.getElementById("cliente").value.trim() || "Cliente sin nombre",
        cantidad,
        precio,
        total,
        tipo,
        pagado,
        pendiente: total - pagado,
        comision: total * 0.10
    };

    ventas.unshift(venta);
    guardar();

    e.target.reset();
    campoCantidad.value = 1;
    campoAbono.value = 0;
    actualizarVistaVenta();
    actualizarDashboard();

    aviso("¡Venta registrada correctamente!");
});

// DASHBOARD
function actualizarDashboard() {
    const total = ventas.reduce((s, v) => s + v.total, 0);
    const unidades = ventas.reduce((s, v) => s + v.cantidad, 0);
    const comision = total * 0.10;
    const pagado = ventas.reduce((s, v) => s + v.pagado, 0);
    const deuda = ventas.reduce((s, v) => s + v.pendiente, 0);

    document.getElementById("stat-ventas").textContent = moneda(total);
    document.getElementById("stat-libros").textContent = unidades;
    document.getElementById("stat-comision").textContent = moneda(comision);
    document.getElementById("stat-deuda").textContent = moneda(deuda);

    document.getElementById("fin-ventas").textContent = moneda(total);
    document.getElementById("fin-pagado").textContent = moneda(pagado);
    document.getElementById("fin-pendiente").textContent = moneda(deuda);
    document.getElementById("fin-comision").textContent = moneda(comision);

    document.getElementById("ventas-recientes").innerHTML =
        ventas.slice(0, 5).map(v => `
            <div class="recent-item">
                <div>
                    <b>${escapar(v.libro)}</b>
                    <small>${escapar(v.cliente)} · ${v.cantidad} unidad(es)</small>
                </div>
                <strong>${moneda(v.total)}</strong>
            </div>
        `).join("") ||
        '<p class="empty">Todavía no hay ventas registradas.</p>';

    const ranking = {};

    ventas.forEach(v => {
        ranking[v.libro] = (ranking[v.libro] || 0) + v.cantidad;
    });

    const mejores = Object.entries(ranking)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    document.getElementById("mas-vendidos").innerHTML =
        mejores.map(([nombre, cantidad]) => `
            <div class="recent-item">
                <span>${escapar(nombre)}</span>
                <strong>${cantidad} vendidos</strong>
            </div>
        `).join("") ||
        '<p class="empty">Sin información todavía.</p>';
}

// HISTORIAL
function renderHistorial() {
    const texto = document.getElementById("buscar-historial")
        .value.toLowerCase();

    const filtradas = ventas.filter(v =>
        v.libro.toLowerCase().includes(texto) ||
        v.cliente.toLowerCase().includes(texto)
    );

    document.getElementById("tabla-historial").innerHTML =
        filtradas.map(v => `
            <tr>
                <td>${new Date(v.fecha).toLocaleDateString("es-MX")}</td>
                <td>${escapar(v.libro)}</td>
                <td>${escapar(v.cliente)}</td>
                <td>${v.cantidad}</td>
                <td>${moneda(v.total)}</td>
                <td>${moneda(v.pagado)}</td>
                <td>${moneda(v.pendiente)}</td>
                <td>${escapar(v.tipo)}</td>
            </tr>
        `).join("") ||
        '<tr><td colspan="8">No hay ventas registradas.</td></tr>';
}

document.getElementById("buscar-historial")
    .addEventListener("input", renderHistorial);

// CRÉDITOS Y ABONOS
function renderDeudas() {
    const pendientes = ventas.filter(v => v.pendiente > 0);

    const total = pendientes.reduce((s, v) => s + v.pendiente, 0);

    document.getElementById("total-pendiente").textContent = moneda(total);

    document.getElementById("lista-deudas").innerHTML =
        pendientes.map(v => `
            <div class="debt-item">
                <div>
                    <b>${escapar(v.cliente)}</b>
                    <small>${escapar(v.libro)} · Pendiente: ${moneda(v.pendiente)}</small>
                </div>
                <div>
                    <strong>${moneda(v.pendiente)}</strong>
                    <br>
                    <button class="table-action"
                        data-abonar="${escapar(v.id)}">
                        Registrar abono
                    </button>
                </div>
            </div>
        `).join("") ||
        '<p class="empty">No hay pagos pendientes.</p>';
}

document.getElementById("lista-deudas").addEventListener("click", e => {
    const boton = e.target.closest("[data-abonar]");
    if (!boton) return;

    const venta = ventas.find(v => v.id === boton.dataset.abonar);
    if (!venta) return;

    const respuesta = prompt(
        "Pendiente: " + moneda(venta.pendiente) +
        "\n¿Cuánto dinero abonó el cliente?"
    );

    if (respuesta === null || respuesta.trim() === "") return;

    const cantidad = Number(respuesta);

    if (!Number.isFinite(cantidad) || cantidad <= 0 ||
        cantidad > venta.pendiente) {
        aviso("El abono no es válido.");
        return;
    }

    venta.pagado += cantidad;
    venta.pendiente = Math.max(0, venta.total - venta.pagado);

    guardar();
    renderDeudas();
    actualizarDashboard();
    renderHistorial();

    aviso("Abono registrado correctamente.");
});

// EXPORTAR CSV
document.getElementById("exportar").addEventListener("click", () => {
    if (ventas.length === 0) {
        aviso("Todavía no tienes ventas para exportar.");
        return;
    }

    const encabezados = [
        "Fecha", "Clave", "Libro", "Cliente", "Cantidad",
        "Precio", "Total", "Pagado", "Pendiente", "Tipo de pago", "Comisión"
    ];

    const filas = ventas.map(v => [
        new Date(v.fecha).toLocaleString("es-MX"),
        v.clave,
        v.libro,
        v.cliente,
        v.cantidad,
        v.precio,
        v.total,
        v.pagado,
        v.pendiente,
        v.tipo,
        v.comision
    ]);

    const csv = [encabezados, ...filas]
        .map(fila => fila.map(valor =>
            '"' + String(valor).replace(/"/g, '""') + '"'
        ).join(";"))
        .join("\n");

    const archivo = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(archivo);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = "reporte-colportaje-2026.csv";
    enlace.click();

    URL.revokeObjectURL(url);
    aviso("Reporte exportado.");
});

// INICIO
prepararCatalogo();
renderCatalogo();
actualizarDashboard();
actualizarVistaVenta();