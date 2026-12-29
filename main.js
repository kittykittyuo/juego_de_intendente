// ==============================================
// INTENDENTE - Simulador de carrera política
// HTML + CSS + JavaScript sin frameworks
// ==============================================

// ----------------------------------------------
// 1. ELEMENTOS DEL HTML
// ----------------------------------------------

const pantallaInicio = document.getElementById("pantallaInicio");
const bienvenida = document.querySelector(".bienvenida");
const crearPartida = document.getElementById("crearPartida");
const panelJuego = document.getElementById("panelJuego");

const btnComenzar = document.getElementById("btnComenzar");
const btnVolverInicio = document.getElementById("btnVolverInicio");
const btnCrear = document.getElementById("btnCrear");
const btnGuardar = document.getElementById("btnGuardar");
const btnSalir = document.getElementById("btnSalir");
const btnEvento = document.getElementById("btnEvento");

const campoNombre = document.getElementById("nombre");
const campoPartido = document.getElementById("partido");
const provincia = document.getElementById("provincia");
const municipio = document.getElementById("municipio");
const slotPartida = document.getElementById("slotPartida");

const botonesMenu = document.querySelectorAll(".boton-menu");
const paginas = document.querySelectorAll(".pagina");

const CLAVE_GUARDADOS = "intendente_argentina_partidas_v1";
const ACCIONES_PARA_ELECCION = 8;
const MILLON = 1000000;

let partida = null;


// ----------------------------------------------
// 2. DATOS DE LAS LOCALIDADES
// ----------------------------------------------

// Esta lista inicial es una selección de ejemplo, no un padrón completo.

const municipios = {
    "Buenos Aires": [
        "Coronel Brandsen",
        "La Plata",
        "Chascomús",
        "Tandil",
        "Mar del Plata"
    ],
    "Córdoba": [
        "Córdoba",
        "Villa Carlos Paz",
        "Río Cuarto"
    ],
    "Santa Fe": [
        "Rosario",
        "Santa Fe",
        "Rafaela"
    ],
    "Mendoza": [
        "Mendoza",
        "San Rafael",
        "Godoy Cruz"
    ],
    "Entre Ríos": [
        "Paraná",
        "Concordia",
        "Gualeguaychú"
    ]
};


// ----------------------------------------------
// 3. CONFIGURACIÓN DE ACCIONES
// ----------------------------------------------

// Los costos base se multiplican según el cargo:
// Intendente = x1, Gobernador = x10, Presidente = x100.

const ACCIONES = {
    recaudacion: {
        nombre: "Mejorar la recaudación",
        costo: 4 * MILLON,
        ingreso: 12 * MILLON,
        espera: 4,
        efectos: { economia: 2, gestion: 2, popularidad: -1 },
        detalle: "La inversión modernizó la administración tributaria y mejoró los ingresos simulados."
    },
    ahorro: {
        nombre: "Plan de ahorro administrativo",
        costo: 0,
        ingreso: 7 * MILLON,
        ahorro: 7 * MILLON,
        espera: 4,
        efectos: { economia: 2, gestion: 1, popularidad: -2 },
        detalle: "La reorganización administrativa liberó recursos, aunque generó un costo político."
    },
    credito: {
        nombre: "Solicitar crédito",
        costo: 0,
        ingreso: 25 * MILLON,
        deuda: 28 * MILLON,
        espera: 7,
        efectos: { economia: -3 },
        detalle: "El financiamiento aumentó los fondos disponibles y también los compromisos de deuda."
    },
    pavimentar: {
        nombre: "Pavimentación y bacheo",
        costo: 18 * MILLON,
        espera: 2,
        efectos: { infraestructura: 7, popularidad: 3, gestion: 2, satisfaccion: 2 },
        detalle: "Se realizaron trabajos de pavimentación y reparación vial."
    },
    iluminacion: {
        nombre: "Iluminación pública",
        costo: 9 * MILLON,
        espera: 2,
        efectos: { infraestructura: 3, seguridad: 4, satisfaccion: 2 },
        detalle: "Se renovó la iluminación de sectores del distrito."
    },
    plazas: {
        nombre: "Plazas y espacios verdes",
        costo: 12 * MILLON,
        espera: 2,
        efectos: { infraestructura: 4, popularidad: 2, satisfaccion: 3 },
        detalle: "Se mejoraron plazas y espacios de recreación."
    },
    desagues: {
        nombre: "Desagües y drenaje",
        costo: 22 * MILLON,
        espera: 3,
        efectos: { infraestructura: 8, satisfaccion: 4, gestion: 2 },
        detalle: "Se ejecutaron mejoras en desagües y drenaje urbano."
    },
    equipamientoSalud: {
        nombre: "Equipamiento sanitario",
        costo: 15 * MILLON,
        espera: 3,
        efectos: { salud: 9, satisfaccion: 2, gestion: 2 },
        detalle: "Se incorporaron equipamiento e insumos para la red sanitaria."
    },
    campanaSalud: {
        nombre: "Campaña de prevención",
        costo: 6 * MILLON,
        espera: 2,
        efectos: { salud: 4, popularidad: 2, satisfaccion: 2 },
        detalle: "Se realizó una campaña de prevención y controles sanitarios."
    },
    mantenimientoEscuelas: {
        nombre: "Mantenimiento escolar",
        costo: 13 * MILLON,
        espera: 3,
        efectos: { educacion: 8, satisfaccion: 3, gestion: 1 },
        detalle: "Se financiaron arreglos y mejoras en establecimientos educativos."
    },
    becas: {
        nombre: "Programa de becas y apoyo",
        costo: 7 * MILLON,
        espera: 2,
        efectos: { educacion: 4, popularidad: 2, satisfaccion: 2 },
        detalle: "Se puso en marcha un programa de apoyo y acompañamiento educativo."
    },
    iluminacionSeguridad: {
        nombre: "Iluminación de zonas prioritarias",
        costo: 8 * MILLON,
        espera: 2,
        efectos: { seguridad: 5, infraestructura: 2, satisfaccion: 1 },
        detalle: "Se reforzó la iluminación en zonas prioritarias."
    },
    prevencion: {
        nombre: "Prevención comunitaria",
        costo: 5 * MILLON,
        espera: 2,
        efectos: { seguridad: 4, satisfaccion: 2, popularidad: 1 },
        detalle: "Se implementaron actividades de prevención y coordinación comunitaria."
    }
};


// ----------------------------------------------
// 4. BANCO DE ACONTECIMIENTOS
// ----------------------------------------------

const EVENTOS = [
    {
        id: "lluvias",
        categoria: "Emergencia",
        titulo: "Lluvias intensas y calles anegadas",
        descripcion: "Un temporal afecta distintos barrios. Hay reclamos por calles anegadas y problemas de circulación.",
        opciones: [
            { texto: "Activar un operativo de emergencia", costo: 8 * MILLON, detalle: "Respuesta rápida y asistencia prioritaria.", efectos: { infraestructura: -1, satisfaccion: 6, popularidad: 3, gestion: 2 }, resultado: "Se desplegó un operativo de emergencia y se asistió a los sectores afectados." },
            { texto: "Realizar trabajos por etapas", costo: 3 * MILLON, detalle: "Menor gasto, pero una respuesta más lenta.", efectos: { infraestructura: 1, satisfaccion: 1, gestion: 1 }, resultado: "Se iniciaron trabajos por etapas. La respuesta fue más lenta, pero se controló el gasto." },
            { texto: "Postergar la intervención", costo: 0, detalle: "No requiere fondos ahora; aumenta el malestar.", efectos: { infraestructura: -3, satisfaccion: -6, popularidad: -4 }, resultado: "La falta de una respuesta inmediata generó críticas y deterioró la situación." }
        ]
    },
    {
        id: "centro_salud",
        categoria: "Servicios públicos",
        titulo: "Reclamo de un centro de salud",
        descripcion: "Un centro de atención informa faltantes de insumos y dificultades para sostener la atención habitual.",
        opciones: [
            { texto: "Enviar insumos y reforzar la atención", costo: 7 * MILLON, detalle: "Prioriza la respuesta sanitaria.", efectos: { salud: 6, satisfaccion: 4, gestion: 2 }, resultado: "Se enviaron insumos y se reforzó la atención del centro." },
            { texto: "Reorganizar recursos existentes", costo: 2 * MILLON, detalle: "Una solución limitada y de menor costo.", efectos: { salud: 2, gestion: 1 }, resultado: "Se reorganizaron recursos existentes para sostener parte de los servicios." },
            { texto: "Esperar al próximo período", costo: 0, detalle: "No requiere gasto inmediato.", efectos: { salud: -4, satisfaccion: -3, popularidad: -2 }, resultado: "El reclamo continúa sin una solución inmediata." }
        ]
    },
    {
        id: "comercios",
        categoria: "Economía y empleo",
        titulo: "Comercios locales piden apoyo",
        descripcion: "Representantes del sector comercial advierten una caída de actividad y solicitan medidas para sostener el empleo.",
        opciones: [
            { texto: "Crear un programa de apoyo local", costo: 8 * MILLON, detalle: "Acompaña a comercios y emprendimientos.", efectos: { economia: 5, popularidad: 3, satisfaccion: 2 }, resultado: "Se lanzó un programa de apoyo al comercio local." },
            { texto: "Convocar una mesa de diálogo", costo: 1 * MILLON, detalle: "Busca acuerdos sin grandes desembolsos.", efectos: { economia: 2, gestion: 2, satisfaccion: 1 }, resultado: "Se convocó una mesa de diálogo para coordinar medidas." },
            { texto: "No intervenir", costo: 0, detalle: "Se mantiene la situación actual.", efectos: { economia: -4, popularidad: -3, satisfaccion: -2 }, resultado: "El sector expresó su disconformidad ante la falta de medidas." }
        ]
    },
    {
        id: "escuela",
        categoria: "Educación",
        titulo: "Problemas edilicios en una escuela",
        descripcion: "Una institución educativa comunica filtraciones y problemas de mantenimiento que afectan sus actividades.",
        opciones: [
            { texto: "Financiar las reparaciones", costo: 9 * MILLON, detalle: "Permite iniciar las mejoras necesarias.", efectos: { educacion: 6, satisfaccion: 3, gestion: 2 }, resultado: "Se asignaron fondos para reparar el establecimiento." },
            { texto: "Hacer una reparación básica", costo: 3 * MILLON, detalle: "Resuelve parte de los problemas.", efectos: { educacion: 2, satisfaccion: 1 }, resultado: "Se realizaron reparaciones básicas y se programaron nuevas tareas." },
            { texto: "Postergar la decisión", costo: 0, detalle: "No requiere fondos ahora.", efectos: { educacion: -4, satisfaccion: -3, popularidad: -2 }, resultado: "La comunidad educativa cuestionó la demora." }
        ]
    },
    {
        id: "iluminacion_barrial",
        categoria: "Seguridad y convivencia",
        titulo: "Vecinos reclaman más iluminación",
        descripcion: "Vecinos de varios sectores solicitan mejoras en luminarias y mantenimiento de espacios públicos.",
        opciones: [
            { texto: "Renovar luminarias prioritarias", costo: 7 * MILLON, detalle: "Mejora iluminación y percepción de seguridad.", efectos: { seguridad: 5, infraestructura: 2, satisfaccion: 3 }, resultado: "Se renovaron luminarias en los sectores priorizados." },
            { texto: "Organizar un plan gradual", costo: 2 * MILLON, detalle: "Avance progresivo con menor inversión.", efectos: { seguridad: 2, gestion: 1 }, resultado: "Se organizó un plan gradual de mantenimiento de luminarias." },
            { texto: "No tomar medidas", costo: 0, detalle: "El reclamo permanece sin respuesta.", efectos: { seguridad: -4, satisfaccion: -3 }, resultado: "El reclamo vecinal continúa y cae la satisfacción." }
        ]
    },
    {
        id: "residuos",
        categoria: "Gestión",
        titulo: "Conflicto en el servicio de recolección",
        descripcion: "El servicio de recolección presenta demoras y se acumulan reclamos en distintos sectores.",
        opciones: [
            { texto: "Reforzar el servicio por unos días", costo: 6 * MILLON, detalle: "Prioriza normalizar la prestación.", efectos: { satisfaccion: 4, gestion: 3, popularidad: 2 }, resultado: "Se reforzó el servicio y comenzó la normalización de recorridos." },
            { texto: "Reorganizar recorridos y horarios", costo: 2 * MILLON, detalle: "Ajuste operativo de menor costo.", efectos: { gestion: 2, satisfaccion: 1 }, resultado: "Se reorganizaron recorridos y horarios de recolección." },
            { texto: "Dejar el servicio sin cambios", costo: 0, detalle: "No requiere gasto inmediato.", efectos: { satisfaccion: -5, popularidad: -3 }, resultado: "Los reclamos aumentaron por la continuidad de las demoras." }
        ]
    },
    {
        id: "turismo",
        categoria: "Oportunidad",
        titulo: "Oportunidad para impulsar el turismo local",
        descripcion: "Instituciones y emprendedores proponen organizar una actividad para atraer visitantes y fortalecer la economía local.",
        opciones: [
            { texto: "Financiar una agenda de actividades", costo: 5 * MILLON, detalle: "Promoción y organización conjunta.", efectos: { economia: 4, popularidad: 2, satisfaccion: 2 }, resultado: "Se organizó una agenda de actividades con actores locales." },
            { texto: "Coordinar con entidades locales", costo: 1 * MILLON, detalle: "Aporte público limitado.", efectos: { economia: 2, gestion: 2 }, resultado: "Se acordó una agenda conjunta con instituciones locales." },
            { texto: "No avanzar con la propuesta", costo: 0, detalle: "La oportunidad queda pendiente.", efectos: { economia: -1 }, resultado: "La propuesta quedó pendiente y no se generó actividad adicional." }
        ]
    },
    {
        id: "transporte",
        categoria: "Infraestructura",
        titulo: "Reclamos por el transporte y la conectividad",
        descripcion: "Usuarios solicitan mejorar la conectividad entre barrios y los principales servicios de la jurisdicción.",
        opciones: [
            { texto: "Financiar mejoras prioritarias", costo: 10 * MILLON, detalle: "Mejora infraestructura y satisfacción.", efectos: { infraestructura: 5, satisfaccion: 4, gestion: 2 }, resultado: "Se asignaron recursos a mejoras de conectividad." },
            { texto: "Realizar un relevamiento técnico", costo: 2 * MILLON, detalle: "Prepara una intervención futura.", efectos: { gestion: 2, infraestructura: 1 }, resultado: "Se inició un relevamiento para planificar mejoras." },
            { texto: "Postergar el análisis", costo: 0, detalle: "No requiere inversión actual.", efectos: { satisfaccion: -3, popularidad: -2 }, resultado: "Los reclamos continúan sin una respuesta concreta." }
        ]
    },
    {
        id: "agua",
        categoria: "Servicios públicos",
        titulo: "Dificultades en el suministro de agua",
        descripcion: "Se registran reclamos por problemas en el suministro de agua en algunos sectores de la jurisdicción.",
        opciones: [
            { texto: "Coordinar una respuesta urgente", costo: 11 * MILLON, detalle: "Prioriza resolver los problemas más urgentes.", efectos: { infraestructura: 3, satisfaccion: 5, gestion: 2 }, resultado: "Se coordinó una intervención prioritaria sobre el servicio." },
            { texto: "Realizar un diagnóstico técnico", costo: 3 * MILLON, detalle: "Permite identificar los puntos críticos.", efectos: { gestion: 2, satisfaccion: 1 }, resultado: "Se inició un diagnóstico técnico de la red." },
            { texto: "Esperar nuevos informes", costo: 0, detalle: "La respuesta se demora.", efectos: { satisfaccion: -4, popularidad: -2 }, resultado: "Los usuarios manifestaron su malestar por la demora." }
        ]
    },
    {
        id: "deporte",
        categoria: "Sociedad",
        titulo: "Clubes y organizaciones piden apoyo",
        descripcion: "Clubes y organizaciones comunitarias solicitan ayuda para sostener actividades deportivas y recreativas.",
        opciones: [
            { texto: "Crear un fondo de apoyo", costo: 6 * MILLON, detalle: "Ayuda a sostener actividades comunitarias.", efectos: { satisfaccion: 4, popularidad: 3, salud: 1 }, resultado: "Se creó un fondo de apoyo para organizaciones comunitarias." },
            { texto: "Prestar espacios y recursos", costo: 2 * MILLON, detalle: "Apoyo en especie y coordinación.", efectos: { satisfaccion: 2, gestion: 1 }, resultado: "Se coordinó el uso de espacios y recursos públicos." },
            { texto: "No asignar recursos", costo: 0, detalle: "La solicitud queda pendiente.", efectos: { satisfaccion: -2, popularidad: -2 }, resultado: "Las organizaciones cuestionaron la falta de apoyo." }
        ]
    }
];


// ----------------------------------------------
// 5. FUNCIONES GENERALES
// ----------------------------------------------

function limitar(valor, minimo = 0, maximo = 100) {
    return Math.max(minimo, Math.min(maximo, Number(valor) || 0));
}

function formatearDinero(cantidad) {
    return "$" + Math.round(Number(cantidad) || 0).toLocaleString("es-AR");
}

function factorCargo() {
    if (!partida) return 1;
    if (partida.cargo === "Gobernador") return 10;
    if (partida.cargo === "Presidente") return 100;
    return 1;
}

function nombreTerritorio() {
    if (!partida) return "";
    if (partida.cargo === "Gobernador") return "Provincia de " + partida.provincia;
    if (partida.cargo === "Presidente") return "República Argentina";
    return partida.municipio;
}

function hayEleccionDisponible() {
    return Boolean(partida && partida.accionesDesdeEleccion >= ACCIONES_PARA_ELECCION);
}

function mostrarMensaje(mensaje) {
    const caja = document.getElementById("mensajeGeneral");
    caja.textContent = mensaje;
    caja.classList.remove("oculto");
}

function ocultarMensaje() {
    document.getElementById("mensajeGeneral").classList.add("oculto");
}

function aplicarEfectos(efectos = {}) {
    Object.keys(efectos).forEach(function(indicador) {
        if (typeof partida[indicador] === "number") {
            partida[indicador] = limitar(partida[indicador] + efectos[indicador]);
        }
    });
}


// ----------------------------------------------
// 6. GUARDADO AUTOMÁTICO Y PARTIDAS
// ----------------------------------------------

function leerGuardados() {
    try {
        const texto = localStorage.getItem(CLAVE_GUARDADOS);
        if (!texto) return {};
        const datos = JSON.parse(texto);
        return datos && typeof datos === "object" ? datos : {};
    } catch (error) {
        console.warn("No se pudieron leer las partidas guardadas.", error);
        return {};
    }
}

function guardarPartida(mostrarConfirmacion = false) {
    if (!partida) return false;

    try {
        const guardados = leerGuardados();
        guardados[String(partida.slot)] = JSON.parse(JSON.stringify(partida));
        localStorage.setItem(CLAVE_GUARDADOS, JSON.stringify(guardados));
        renderizarPartidasGuardadas();
        if (mostrarConfirmacion) mostrarMensaje("Partida guardada correctamente en este navegador.");
        return true;
    } catch (error) {
        console.error("No se pudo guardar la partida.", error);
        if (mostrarConfirmacion) mostrarMensaje("El navegador no permitió guardar la partida. Revisá la configuración de almacenamiento.");
        return false;
    }
}

function eliminarPartida(slot) {
    const guardados = leerGuardados();
    delete guardados[String(slot)];
    try {
        localStorage.setItem(CLAVE_GUARDADOS, JSON.stringify(guardados));
        renderizarPartidasGuardadas();
    } catch (error) {
        alert("No se pudo eliminar la partida guardada.");
    }
}

function renderizarPartidasGuardadas() {
    const contenedor = document.getElementById("partidasGuardadas");
    const guardados = leerGuardados();
    contenedor.innerHTML = "";

    const slots = ["1", "2", "3"];
    let hayPartidas = false;

    slots.forEach(function(slot) {
        const guardado = guardados[slot];
        if (!guardado) return;
        hayPartidas = true;

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-guardado";

        const titulo = document.createElement("strong");
        titulo.textContent = "Partida " + slot + " · " + (guardado.jugador || "Sin nombre");

        const detalle = document.createElement("p");
        detalle.textContent = (guardado.cargo || "Intendente") + " · " + (guardado.municipio || guardado.provincia || "Argentina") + " · " + (guardado.partido || "Sin espacio político");

        const acciones = document.createElement("div");
        acciones.className = "acciones-guardado";

        const btnCargar = document.createElement("button");
        btnCargar.type = "button";
        btnCargar.textContent = "Continuar";
        btnCargar.addEventListener("click", function() {
            cargarPartida(slot);
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "eliminar-guardado";
        btnEliminar.addEventListener("click", function() {
            if (confirm("¿Querés eliminar la Partida " + slot + "? Esta acción no se puede deshacer.")) {
                eliminarPartida(slot);
            }
        });

        acciones.appendChild(btnCargar);
        acciones.appendChild(btnEliminar);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(detalle);
        tarjeta.appendChild(acciones);
        contenedor.appendChild(tarjeta);
    });

    if (!hayPartidas) {
        const vacio = document.createElement("p");
        vacio.className = "texto-vacio";
        vacio.textContent = "Todavía no hay partidas guardadas.";
        contenedor.appendChild(vacio);
    }
}

function normalizarPartida(datos) {
    const base = {
        cargo: "Intendente",
        presupuesto: 150 * MILLON,
        deuda: 0,
        ingresos: 0,
        gastos: 0,
        ahorro: 0,
        popularidad: 50,
        economia: 50,
        gestion: 50,
        infraestructura: 45,
        salud: 50,
        educacion: 50,
        seguridad: 48,
        satisfaccion: 50,
        organizacion: 45,
        acciones: 0,
        accionesDesdeEleccion: 0,
        victoriasIntendente: 0,
        victoriasGobernador: 0,
        victoriasPresidente: 0,
        eleccionesGanadas: 0,
        enGobierno: true,
        bloqueos: {},
        bloqueosActividades: {},
        eventosVistos: [],
        eventoActual: null,
        noticias: [],
        presidenciaAlcanzada: false,
        ultimoResultado: null
    };

    return Object.assign({}, base, datos, {
        enGobierno: typeof datos.enGobierno === "boolean" ? datos.enGobierno : true,
        bloqueos: datos.bloqueos || {},
        bloqueosActividades: datos.bloqueosActividades || {},
        eventosVistos: Array.isArray(datos.eventosVistos) ? datos.eventosVistos : [],
        noticias: Array.isArray(datos.noticias) ? datos.noticias : []
    });
}

function cargarPartida(slot) {
    const guardado = leerGuardados()[String(slot)];
    if (!guardado) return;

    partida = normalizarPartida(guardado);
    partida.slot = Number(slot);

    pantallaInicio.classList.add("oculto");
    crearPartida.classList.add("oculto");
    panelJuego.classList.remove("oculto");

    ocultarMensaje();
    mostrarSeccion("inicio");
    mostrarDashboard();
    guardarPartida(false);
}


// ----------------------------------------------
// 7. PANTALLA DE CREACIÓN Y MUNICIPIOS
// ----------------------------------------------

btnComenzar.addEventListener("click", function() {
    pantallaInicio.classList.add("oculto");
    crearPartida.classList.remove("oculto");
    campoNombre.focus();
});

btnVolverInicio.addEventListener("click", function() {
    crearPartida.classList.add("oculto");
    pantallaInicio.classList.remove("oculto");
});

provincia.addEventListener("change", function() {
    const elegida = provincia.value;
    municipio.innerHTML = "";

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = elegida ? "Seleccioná un municipio" : "Primero seleccioná una provincia";
    municipio.appendChild(inicial);

    if (!elegida || !municipios[elegida]) {
        municipio.disabled = true;
        return;
    }

    municipios[elegida].forEach(function(nombre) {
        const opcion = document.createElement("option");
        opcion.value = nombre;
        opcion.textContent = nombre;
        municipio.appendChild(opcion);
    });

    municipio.disabled = false;
});

btnCrear.addEventListener("click", function() {
    const nombre = campoNombre.value.trim();
    const partido = campoPartido.value.trim();
    const provinciaElegida = provincia.value;
    const municipioElegido = municipio.value;
    const slot = Number(slotPartida.value);

    if (!nombre || !partido || !provinciaElegida || !municipioElegido) {
        alert("Completá todos los campos antes de comenzar.");
        return;
    }

    if (!Number.isInteger(slot) || slot < 1 || slot > 3) {
        alert("Seleccioná un espacio de guardado válido.");
        return;
    }

    const guardados = leerGuardados();
    if (guardados[String(slot)] && !confirm("La Partida " + slot + " ya tiene datos. ¿Querés reemplazarla?")) {
        return;
    }

    partida = {
        jugador: nombre,
        partido: partido,
        provincia: provinciaElegida,
        municipio: municipioElegido,
        cargo: "Intendente",
        slot: slot,
        presupuesto: 150 * MILLON,
        deuda: 0,
        ingresos: 0,
        gastos: 0,
        ahorro: 0,
        popularidad: 50,
        economia: 50,
        gestion: 50,
        infraestructura: 45,
        salud: 50,
        educacion: 50,
        seguridad: 48,
        satisfaccion: 50,
        organizacion: 45,
        acciones: 0,
        accionesDesdeEleccion: 0,
        victoriasIntendente: 0,
        victoriasGobernador: 0,
        victoriasPresidente: 0,
        eleccionesGanadas: 0,
        enGobierno: true,
        bloqueos: {},
        bloqueosActividades: {},
        eventosVistos: [],
        eventoActual: null,
        noticias: [],
        presidenciaAlcanzada: false,
        ultimoResultado: null
    };

    pantallaInicio.classList.add("oculto");
    crearPartida.classList.add("oculto");
    panelJuego.classList.remove("oculto");

    agregarNoticia("Comienza una nueva gestión", nombre + " asumió como intendente de " + municipioElegido + ", " + provinciaElegida + ". El presupuesto inicial es de $150.000.000.");
    mostrarSeccion("inicio");
    mostrarDashboard();
    guardarPartida(false);
});


// ----------------------------------------------
// 8. NAVEGACIÓN DEL MENÚ
// ----------------------------------------------

function mostrarSeccion(seccion) {
    paginas.forEach(function(pagina) {
        pagina.classList.toggle("activa", pagina.id === "pagina-" + seccion);
    });

    botonesMenu.forEach(function(boton) {
        boton.classList.toggle("activo", boton.dataset.seccion === seccion);
    });

    if (seccion === "elecciones") renderizarElecciones();
    if (seccion === "noticias") renderizarNoticias();
}

botonesMenu.forEach(function(boton) {
    boton.addEventListener("click", function() {
        mostrarSeccion(boton.dataset.seccion);
    });
});


// ----------------------------------------------
// 9. NOTICIAS
// ----------------------------------------------

function agregarNoticia(titulo, texto) {
    if (!partida) return;

    partida.noticias.unshift({
        titulo: titulo,
        texto: texto,
        fecha: new Date().toLocaleString("es-AR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }),
        decision: partida.acciones
    });

    if (partida.noticias.length > 60) partida.noticias.length = 60;
    renderizarNoticias();
}

function renderizarNoticias() {
    const lista = document.getElementById("listaNoticias");
    lista.innerHTML = "";

    if (!partida || partida.noticias.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "texto-vacio";
        vacio.textContent = "Todavía no hay noticias.";
        lista.appendChild(vacio);
        return;
    }

    partida.noticias.forEach(function(noticia) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "noticia";

        const cabecera = document.createElement("div");
        cabecera.className = "noticia-cabecera";

        const titulo = document.createElement("h3");
        titulo.textContent = noticia.titulo;

        const fecha = document.createElement("time");
        fecha.textContent = noticia.fecha || "Registro de gestión";

        const texto = document.createElement("p");
        texto.textContent = noticia.texto;

        cabecera.appendChild(titulo);
        cabecera.appendChild(fecha);
        tarjeta.appendChild(cabecera);
        tarjeta.appendChild(texto);
        lista.appendChild(tarjeta);
    });
}


// ----------------------------------------------
// 10. ECONOMÍA Y FLUJO DE FONDOS
// ----------------------------------------------

function aplicarFlujoDeGestion() {
    const factor = factorCargo();
    const ingresosPeriodo = 18 * MILLON * factor;
    const gastosPeriodo = 16 * MILLON * factor;

    partida.presupuesto += ingresosPeriodo;
    partida.ingresos += ingresosPeriodo;

    if (partida.presupuesto >= gastosPeriodo) {
        partida.presupuesto -= gastosPeriodo;
    } else {
        const faltante = gastosPeriodo - partida.presupuesto;
        partida.presupuesto = 0;
        partida.deuda += faltante;
        partida.gestion = limitar(partida.gestion - 2);
        partida.popularidad = limitar(partida.popularidad - 1);
        agregarNoticia("Déficit operativo", "Los gastos regulares superaron los fondos disponibles. Se incorporó " + formatearDinero(faltante) + " a la deuda.");
    }

    partida.gastos += gastosPeriodo;
}

function puedeActuar() {
    if (!partida) return false;

    if (!partida.enGobierno) {
        mostrarMensaje("Estás en la oposición. Usá las actividades políticas de la sección Elecciones para preparar tu próxima candidatura.");
        mostrarSeccion("elecciones");
        return false;
    }

    if (hayEleccionDisponible()) {
        mostrarMensaje("La elección ya está disponible. Resolvé el proceso electoral antes de tomar nuevas decisiones.");
        mostrarSeccion("elecciones");
        return false;
    }

    if (partida.eventoActual) {
        mostrarMensaje("Primero tenés que resolver el acontecimiento pendiente.");
        mostrarSeccion("inicio");
        return false;
    }

    return true;
}

function registrarAccion() {
    partida.acciones += 1;
    partida.accionesDesdeEleccion += 1;

    // Cada tres decisiones se registra un período de gestión.
    if (partida.enGobierno && partida.acciones % 3 === 0) {
        aplicarFlujoDeGestion();
    }

    mostrarDashboard();
    guardarPartida(false);
}

function detalleAccion(codigo) {
    const factor = factorCargo();
    const accion = ACCIONES[codigo];
    if (!accion) return "";

    if (codigo === "recaudacion") {
        return "Inversión: " + formatearDinero(accion.costo * factor) + " · Ingreso: " + formatearDinero(accion.ingreso * factor);
    }
    if (codigo === "ahorro") {
        return "Ahorro simulado: " + formatearDinero(accion.ahorro * factor) + " · Puede tener costo político.";
    }
    if (codigo === "credito") {
        return "Recibís " + formatearDinero(accion.ingreso * factor) + " · La deuda sube " + formatearDinero(accion.deuda * factor) + ".";
    }
    return "Costo: " + formatearDinero(accion.costo * factor);
}

function actualizarBotonesAcciones() {
    if (!partida) return;
    const factor = factorCargo();
    const eleccionLista = hayEleccionDisponible();

    document.querySelectorAll("button[data-accion]").forEach(function(boton) {
        const codigo = boton.dataset.accion;
        const tarjeta = boton.closest(".tarjeta-accion");
        const detalle = tarjeta ? tarjeta.querySelector("small") : null;

        if (codigo === "pagarDeuda") {
            const disponible = Math.min(10 * MILLON * factor, partida.deuda, partida.presupuesto);
            boton.disabled = !partida.enGobierno || eleccionLista || Boolean(partida.eventoActual) || disponible <= 0;
            boton.textContent = !partida.enGobierno ? "No estás en el gobierno" : (disponible > 0 ? "Pagar " + formatearDinero(disponible) : "Sin deuda o fondos");
            if (detalle) detalle.textContent = "Pago máximo por operación: " + formatearDinero(10 * MILLON * factor) + ".";
            return;
        }

        const accion = ACCIONES[codigo];
        if (!accion) return;

        const bloqueoHasta = Number(partida.bloqueos[codigo] || 0);
        const turnosRestantes = Math.max(0, bloqueoHasta - partida.acciones);
        const costo = accion.costo * factor;
        const fondosSuficientes = partida.presupuesto >= costo;
        const bloqueada = turnosRestantes > 0;

        boton.disabled = !partida.enGobierno || eleccionLista || Boolean(partida.eventoActual) || bloqueada || !fondosSuficientes;

        if (!partida.enGobierno) boton.textContent = "No estás en el gobierno";
        else if (eleccionLista) boton.textContent = "Elección pendiente";
        else if (partida.eventoActual) boton.textContent = "Resolver acontecimiento";
        else if (bloqueada) boton.textContent = "Disponible en " + turnosRestantes + " decisiones";
        else if (!fondosSuficientes) boton.textContent = "Presupuesto insuficiente";
        else boton.textContent = accion.nombre;

        if (detalle) detalle.textContent = detalleAccion(codigo);
    });
}

function aplicarAccion(codigo) {
    if (!puedeActuar()) return;

    if (codigo === "pagarDeuda") {
        const monto = Math.min(10 * MILLON * factorCargo(), partida.deuda, partida.presupuesto);
        if (monto <= 0) {
            mostrarMensaje("No tenés deuda pendiente o fondos suficientes para realizar un pago.");
            return;
        }

        partida.presupuesto -= monto;
        partida.deuda -= monto;
        partida.gastos += monto;
        aplicarEfectos({ economia: 2, gestion: 1 });
        agregarNoticia("Pago de deuda", "Se destinaron " + formatearDinero(monto) + " a reducir la deuda del gobierno.");
        mostrarMensaje("Pagaste " + formatearDinero(monto) + " de deuda.");
        registrarAccion();
        return;
    }

    const accion = ACCIONES[codigo];
    if (!accion) return;

    const factor = factorCargo();
    const costo = accion.costo * factor;
    const ingreso = (accion.ingreso || 0) * factor;
    const deudaNueva = (accion.deuda || 0) * factor;

    if (partida.acciones < (partida.bloqueos[codigo] || 0)) {
        mostrarMensaje("Esta medida todavía está en período de espera.");
        return;
    }

    if (partida.presupuesto < costo) {
        mostrarMensaje("No hay presupuesto suficiente para realizar esta medida.");
        return;
    }

    partida.presupuesto -= costo;
    partida.gastos += costo;
    partida.presupuesto += ingreso;
    partida.ingresos += ingreso;
    partida.deuda += deudaNueva;

    if (accion.ahorro) partida.ahorro += accion.ahorro * factor;
    aplicarEfectos(accion.efectos);

    partida.bloqueos[codigo] = partida.acciones + accion.espera + 1;

    agregarNoticia(accion.nombre, accion.detalle + (costo > 0 ? " Costo: " + formatearDinero(costo) + "." : ""));
    mostrarMensaje(accion.detalle);
    registrarAccion();
}

document.querySelectorAll("button[data-accion]").forEach(function(boton) {
    boton.addEventListener("click", function() {
        aplicarAccion(boton.dataset.accion);
    });
});


// ----------------------------------------------
// 11. ACONTECIMIENTOS Y DECISIONES
// ----------------------------------------------

function generarAcontecimiento() {
    if (!partida) return;

    if (!puedeActuar()) return;

    let disponibles = EVENTOS.filter(function(evento) {
        return !partida.eventosVistos.includes(evento.id);
    });

    if (disponibles.length === 0) {
        partida.eventosVistos = [];
        disponibles = EVENTOS.slice();
    }

    const indice = Math.floor(Math.random() * disponibles.length);
    const elegido = disponibles[indice];

    // Copia del evento para poder guardarlo junto con la partida.
    partida.eventoActual = JSON.parse(JSON.stringify(elegido));
    renderizarAcontecimiento();
    guardarPartida(false);
}

function renderizarAcontecimiento() {
    const contenedor = document.getElementById("eventoActual");
    const botonNuevo = document.getElementById("btnEvento");
    contenedor.innerHTML = "";

    if (!partida || !partida.eventoActual) {
        const vacio = document.createElement("div");
        vacio.className = "evento-vacio";

        const titulo = document.createElement("strong");
        const texto = document.createElement("p");

        if (partida && !partida.enGobierno) {
            titulo.textContent = "Estás en la oposición.";
            texto.textContent = "No podés tomar decisiones de gobierno. Prepará tu próxima candidatura desde la sección Elecciones.";
            botonNuevo.disabled = true;
            botonNuevo.textContent = "Actividad política disponible";
        } else if (partida && hayEleccionDisponible()) {
            titulo.textContent = "El proceso electoral está disponible.";
            texto.textContent = "Ingresá a la sección Elecciones para elegir tu candidatura.";
            botonNuevo.disabled = true;
            botonNuevo.textContent = "Elección disponible";
        } else {
            titulo.textContent = "No hay acontecimientos pendientes.";
            texto.textContent = "Consultá la agenda para recibir una nueva situación.";
            botonNuevo.disabled = false;
            botonNuevo.textContent = "Consultar acontecimientos";
        }

        vacio.appendChild(titulo);
        vacio.appendChild(texto);
        contenedor.appendChild(vacio);
        return;
    }

    botonNuevo.disabled = true;
    botonNuevo.textContent = "Acontecimiento pendiente";

    const evento = partida.eventoActual;
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-evento";

    const categoria = document.createElement("span");
    categoria.className = "categoria-evento";
    categoria.textContent = evento.categoria;

    const titulo = document.createElement("h4");
    titulo.textContent = evento.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = evento.descripcion;

    const opciones = document.createElement("div");
    opciones.className = "opciones-evento";

    evento.opciones.forEach(function(opcion, indice) {
        const costo = (opcion.costo || 0) * factorCargo();
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "opcion-evento";
        boton.disabled = partida.presupuesto < costo || hayEleccionDisponible();

        const nombre = document.createElement("strong");
        nombre.textContent = opcion.texto;

        const detalle = document.createElement("small");
        detalle.textContent = (costo > 0 ? "Costo: " + formatearDinero(costo) + " · " : "Sin costo directo · ") + opcion.detalle;

        boton.appendChild(nombre);
        boton.appendChild(detalle);
        boton.addEventListener("click", function() {
            resolverAcontecimiento(indice);
        });

        opciones.appendChild(boton);
    });

    tarjeta.appendChild(categoria);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(opciones);
    contenedor.appendChild(tarjeta);
}

function resolverAcontecimiento(indice) {
    if (!partida || !partida.eventoActual) return;
    if (hayEleccionDisponible()) {
        mostrarMensaje("La elección está disponible. Resolvé primero el proceso electoral.");
        return;
    }

    const evento = partida.eventoActual;
    const opcion = evento.opciones[indice];
    if (!opcion) return;

    const costo = (opcion.costo || 0) * factorCargo();
    if (partida.presupuesto < costo) {
        mostrarMensaje("No hay presupuesto suficiente para esa respuesta. Elegí otra alternativa.");
        return;
    }

    partida.presupuesto -= costo;
    partida.gastos += costo;
    aplicarEfectos(opcion.efectos);
    partida.eventosVistos.push(evento.id);
    partida.eventoActual = null;

    agregarNoticia(evento.titulo, opcion.resultado + (costo > 0 ? " Costo: " + formatearDinero(costo) + "." : ""));
    mostrarMensaje(opcion.resultado);
    registrarAccion();
}

btnEvento.addEventListener("click", generarAcontecimiento);


// ----------------------------------------------
// 12. ELECCIONES Y CARRERA POLÍTICA
// ----------------------------------------------

function obtenerCandidaturasDisponibles() {
    if (!partida) return [];

    const opciones = [];

    if (partida.cargo === "Intendente") {
        opciones.push({
            tipo: "reeleccion",
            titulo: "Buscar la reelección como intendente",
            detalle: "Competís para continuar al frente del municipio."
        });

        if (partida.victoriasIntendente >= 1) {
            opciones.push({
                tipo: "gobernador",
                titulo: "Competir por la gobernación",
                detalle: "Podés postularte para gobernar la provincia."
            });
        }
    }

    if (partida.cargo === "Gobernador") {
        opciones.push({
            tipo: "reeleccion",
            titulo: "Buscar la reelección como gobernador",
            detalle: "Competís para continuar al frente de la provincia."
        });

        if (partida.victoriasGobernador >= 1) {
            opciones.push({
                tipo: "presidente",
                titulo: "Competir por la presidencia",
                detalle: "Podés presentarte a la elección nacional."
            });
        }
    }

    if (partida.cargo === "Presidente") {
        opciones.push({
            tipo: "reeleccion",
            titulo: "Buscar la reelección presidencial",
            detalle: "Competís para continuar al frente del gobierno nacional."
        });
    }

    return opciones;
}

function renderizarElecciones() {
    if (!partida) return;

    const progreso = limitar((partida.accionesDesdeEleccion / ACCIONES_PARA_ELECCION) * 100);
    const faltan = Math.max(0, ACCIONES_PARA_ELECCION - partida.accionesDesdeEleccion);
    const barra = document.getElementById("barraEleccion");
    const texto = document.getElementById("textoProgresoEleccion");
    const contador = document.getElementById("contadorEleccion");
    const elegibilidad = document.getElementById("textoElegibilidad");
    const lista = document.getElementById("opcionesEleccion");

    barra.style.width = progreso + "%";
    contador.textContent = partida.accionesDesdeEleccion + " de " + ACCIONES_PARA_ELECCION + " decisiones";

    if (faltan > 0) {
        texto.textContent = "La próxima elección se habilita después de " + faltan + " decisiones más.";
    } else {
        texto.textContent = "¡La elección está disponible! Elegí el cargo al que querés presentarte.";
    }

    const candidaturas = obtenerCandidaturasDisponibles();
    if (partida.cargo === "Intendente" && partida.victoriasIntendente < 1) {
        elegibilidad.textContent = "Primero necesitás ganar una elección municipal para poder competir por la gobernación.";
    } else if (partida.cargo === "Gobernador" && partida.victoriasGobernador < 1) {
        elegibilidad.textContent = "Necesitás ganar una elección como gobernador para habilitar tu candidatura presidencial.";
    } else {
        elegibilidad.textContent = "Podés elegir entre continuar en tu cargo o avanzar al siguiente nivel de gobierno, cuando esté habilitado.";
    }

    lista.innerHTML = "";
    candidaturas.forEach(function(candidatura) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "boton-candidatura";
        boton.disabled = !hayEleccionDisponible();
        boton.textContent = candidatura.titulo;

        const detalle = document.createElement("small");
        detalle.textContent = candidatura.detalle;
        boton.appendChild(detalle);

        boton.addEventListener("click", function() {
            realizarEleccion(candidatura.tipo);
        });

        lista.appendChild(boton);
    });

    const actividadesOposicion = document.getElementById("actividadesOposicion");
    actividadesOposicion.classList.toggle("oculto", partida.enGobierno);
    actualizarBotonesActividades();

    document.getElementById("trayectoriaElectoral").textContent =
        "Situación: " + (partida.enGobierno ? "en el gobierno" : "en la oposición") +
        ". Cargo de referencia: " + partida.cargo + ". Elecciones ganadas: " + partida.eleccionesGanadas +
        ". Victorias como intendente: " + partida.victoriasIntendente +
        ". Victorias como gobernador: " + partida.victoriasGobernador + ".";

    renderizarUltimoResultado();
}

function calcularVotoEstimado(tipo) {
    const promedioServicios = (partida.infraestructura + partida.salud + partida.educacion + partida.seguridad) / 4;
    const base =
        partida.popularidad * 0.25 +
        partida.gestion * 0.18 +
        partida.economia * 0.12 +
        partida.satisfaccion * 0.15 +
        promedioServicios * 0.18 +
        partida.organizacion * 0.12;

    let dificultad = 0;
    if (tipo === "gobernador") dificultad = 3;
    if (tipo === "presidente") dificultad = 6;

    // Un margen aleatorio representa la incertidumbre electoral.
    const variacion = Math.random() * 24 - 12;
    return Math.round(limitar(base + variacion - dificultad, 20, 80));
}

function realizarEleccion(tipo) {
    if (!partida || !hayEleccionDisponible()) {
        mostrarMensaje("Todavía no se habilitó la próxima elección.");
        return;
    }

    const candidaturas = obtenerCandidaturasDisponibles();
    const candidaturaValida = candidaturas.some(function(candidatura) {
        return candidatura.tipo === tipo;
    });

    if (!candidaturaValida) return;

    const cargoAnterior = partida.cargo;
    const votos = calcularVotoEstimado(tipo);
    const gano = votos >= 50;
    let tituloNoticia = "Resultados electorales";
    let mensaje = "";

    partida.ultimoResultado = {
        votos: votos,
        gano: gano,
        tipo: tipo,
        cargoAnterior: cargoAnterior,
        fecha: new Date().toLocaleDateString("es-AR")
    };

    partida.accionesDesdeEleccion = 0;

    if (gano) {
        partida.eleccionesGanadas += 1;
        aplicarEfectos({ popularidad: 3, gestion: 2, satisfaccion: 2, organizacion: 2 });
        tituloNoticia = "Victoria electoral";

        partida.enGobierno = true;

        if (tipo === "gobernador" && cargoAnterior === "Intendente") {
            partida.cargo = "Gobernador";
            partida.presupuesto = Math.max(partida.presupuesto, 150 * MILLON * 10);
            partida.bloqueos = {};
            partida.bloqueosActividades = {};
            mensaje = "Ganaste la elección para gobernador de " + partida.provincia + ". Tu carrera política avanzó al gobierno provincial.";
        } else if (tipo === "presidente" && cargoAnterior === "Gobernador") {
            partida.cargo = "Presidente";
            partida.presupuesto = Math.max(partida.presupuesto, 150 * MILLON * 100);
            partida.presidenciaAlcanzada = true;
            partida.bloqueos = {};
            partida.bloqueosActividades = {};
            mensaje = "Ganaste la elección presidencial. Llegaste a la presidencia de la Nación.";
        } else {
            mensaje = "Ganaste la elección y volvés al gobierno como " + partida.cargo.toLowerCase() + ".";
            if (cargoAnterior === "Intendente") partida.victoriasIntendente += 1;
            if (cargoAnterior === "Gobernador") partida.victoriasGobernador += 1;
            if (cargoAnterior === "Presidente") partida.victoriasPresidente += 1;
        }
    } else {
        aplicarEfectos({ popularidad: -5, gestion: -2, organizacion: -2 });
        tituloNoticia = "Derrota electoral";
        if (tipo === "reeleccion") {
            partida.enGobierno = false;
            mensaje = "No alcanzaste la mayoría necesaria y dejaste el cargo. Obtuviste " + votos + "% de los votos estimados. Continuás tu carrera desde la oposición y podés preparar una nueva candidatura.";
        } else {
            mensaje = "No alcanzaste la mayoría necesaria para avanzar al siguiente cargo. Obtuviste " + votos + "% de los votos estimados y continuás tu situación actual.";
        }
    }

    partida.eventoActual = null;
    agregarNoticia(tituloNoticia, mensaje + " Porcentaje estimado de votos: " + votos + "%.");
    mostrarDashboard();
    renderizarElecciones();
    guardarPartida(false);
}

function renderizarUltimoResultado() {
    const contenedor = document.getElementById("resultadoEleccion");
    contenedor.innerHTML = "";

    if (!partida.ultimoResultado) {
        contenedor.classList.add("oculto");
        return;
    }

    const resultado = partida.ultimoResultado;
    contenedor.classList.remove("oculto");
    contenedor.classList.toggle("ganada", resultado.gano);
    contenedor.classList.toggle("perdida", !resultado.gano);

    const titulo = document.createElement("h3");
    titulo.textContent = resultado.gano ? "Elección ganada" : "Elección perdida";

    const porcentaje = document.createElement("div");
    porcentaje.className = "resultado-votos";
    porcentaje.textContent = resultado.votos + "%";

    const texto = document.createElement("p");
    texto.textContent = resultado.gano
        ? "La simulación te asignó la mayoría de los votos. Tu trayectoria política continúa."
        : "La simulación no te asignó la mayoría. Revisá los indicadores de gestión y preparate para el siguiente ciclo.";

    contenedor.appendChild(titulo);
    contenedor.appendChild(porcentaje);
    contenedor.appendChild(texto);
}


// ----------------------------------------------
// 12 BIS. ACTIVIDADES POLÍTICAS EN LA OPOSICIÓN
// ----------------------------------------------

const ACTIVIDADES_OPOSICION = {
    recorridas: {
        nombre: "Recorridas territoriales",
        costo: 2 * MILLON,
        espera: 1,
        efectos: { popularidad: 3, organizacion: 2, satisfaccion: 1 },
        noticia: "Se realizaron recorridas para escuchar reclamos y propuestas de la ciudadanía."
    },
    propuestas: {
        nombre: "Presentar propuestas",
        costo: 1 * MILLON,
        espera: 1,
        efectos: { organizacion: 3, gestion: 1, popularidad: 2 },
        noticia: "El espacio político presentó propuestas para el próximo ciclo electoral."
    },
    organizacion: {
        nombre: "Fortalecer el espacio político",
        costo: 3 * MILLON,
        espera: 2,
        efectos: { organizacion: 5, popularidad: 1 },
        noticia: "Se reorganizaron equipos y acuerdos del espacio político."
    },
    debates: {
        nombre: "Debates y propuestas públicas",
        costo: 0,
        espera: 0,
        efectos: { organizacion: 1, popularidad: 1, gestion: 1 },
        noticia: "Se participó en debates públicos y se presentaron propuestas."
    }
};

function actualizarBotonesActividades() {
    if (!partida) return;
    const factor = factorCargo();

    document.querySelectorAll("button[data-actividad]").forEach(function(boton) {
        const codigo = boton.dataset.actividad;
        const actividad = ACTIVIDADES_OPOSICION[codigo];
        if (!actividad) return;

        const disponibleEn = Number(partida.bloqueosActividades[codigo] || 0) - partida.acciones;
        const bloqueada = disponibleEn > 0;
        const costo = actividad.costo * factor;
        const fondos = partida.presupuesto >= costo;
        boton.disabled = partida.enGobierno || hayEleccionDisponible() || bloqueada || !fondos;

        if (partida.enGobierno) boton.textContent = "Disponible en oposición";
        else if (hayEleccionDisponible()) boton.textContent = "Elección disponible";
        else if (bloqueada) boton.textContent = "Disponible en " + disponibleEn + " decisiones";
        else if (!fondos) boton.textContent = "Fondos insuficientes";
        else boton.textContent = actividad.nombre + " · " + formatearDinero(costo);
    });
}

function aplicarActividadOposicion(codigo) {
    if (!partida || partida.enGobierno) return;
    if (hayEleccionDisponible()) {
        mostrarMensaje("La elección está disponible. Elegí tu candidatura.");
        return;
    }

    const actividad = ACTIVIDADES_OPOSICION[codigo];
    if (!actividad) return;

    const bloqueo = Number(partida.bloqueosActividades[codigo] || 0);
    if (partida.acciones < bloqueo) return;

    const costo = actividad.costo * factorCargo();
    if (partida.presupuesto < costo) {
        mostrarMensaje("No hay fondos suficientes para esa actividad política.");
        return;
    }

    partida.presupuesto -= costo;
    partida.gastos += costo;
    aplicarEfectos(actividad.efectos);
    partida.bloqueosActividades[codigo] = partida.acciones + actividad.espera + 1;
    agregarNoticia(actividad.nombre, actividad.noticia + " Costo: " + formatearDinero(costo) + ".");
    mostrarMensaje(actividad.noticia);
    registrarAccion();
}

document.querySelectorAll("button[data-actividad]").forEach(function(boton) {
    boton.addEventListener("click", function() {
        aplicarActividadOposicion(boton.dataset.actividad);
    });
});


// ----------------------------------------------
// 13. ACTUALIZAR TODA LA INTERFAZ
// ----------------------------------------------

function actualizarIndicador(idTexto, idBarra, valor) {
    const texto = document.getElementById(idTexto);
    const barra = document.getElementById(idBarra);
    if (texto) texto.textContent = valor + "/100";
    if (barra) barra.style.width = limitar(valor) + "%";
}

function mostrarDashboard() {
    if (!partida) return;

    document.getElementById("tituloMunicipio").textContent = nombreTerritorio();
    document.getElementById("informacionJugador").textContent =
        partida.jugador + " · " + partida.partido + " · " + partida.provincia;
    document.getElementById("cargoActual").textContent = partida.enGobierno
        ? partida.cargo.toUpperCase()
        : "OPOSICIÓN · " + partida.cargo.toUpperCase();

    document.getElementById("presupuesto").textContent = formatearDinero(partida.presupuesto);
    document.getElementById("presupuestoEconomia").textContent = formatearDinero(partida.presupuesto);
    document.getElementById("ingresosEconomia").textContent = formatearDinero(partida.ingresos);
    document.getElementById("gastosEconomia").textContent = formatearDinero(partida.gastos);
    document.getElementById("deudaEconomia").textContent = formatearDinero(partida.deuda);
    document.getElementById("ahorroEconomia").textContent = formatearDinero(partida.ahorro);

    actualizarIndicador("popularidad", "barraPopularidad", partida.popularidad);
    actualizarIndicador("economia", "barraEconomia", partida.economia);
    actualizarIndicador("gestion", "barraGestion", partida.gestion);
    actualizarIndicador("infraestructura", "barraInfraestructura", partida.infraestructura);
    actualizarIndicador("saludIndicador", "barraSalud", partida.salud);
    actualizarIndicador("educacionIndicador", "barraEducacion", partida.educacion);
    actualizarIndicador("seguridadIndicador", "barraSeguridad", partida.seguridad);
    actualizarIndicador("satisfaccion", "barraSatisfaccion", partida.satisfaccion);

    document.getElementById("infraestructuraObras").textContent = partida.infraestructura + "/100";
    document.getElementById("saludSeccion").textContent = partida.salud + "/100";
    document.getElementById("educacionSeccion").textContent = partida.educacion + "/100";
    document.getElementById("seguridadSeccion").textContent = partida.seguridad + "/100";
    document.getElementById("contadorAcciones").textContent = partida.acciones + " decisiones";

    actualizarBotonesAcciones();
    renderizarAcontecimiento();
    renderizarElecciones();

    const aviso = document.getElementById("avisoVictoria");
    if (partida.presidenciaAlcanzada) {
        aviso.textContent = "¡Llegaste a la presidencia! Podés continuar gobernando y competir por la reelección.";
        aviso.classList.remove("oculto");
    } else {
        aviso.classList.add("oculto");
    }

    renderizarNoticias();
}


// ----------------------------------------------
// 14. BOTONES SUPERIORES Y GUARDADO
// ----------------------------------------------

btnGuardar.addEventListener("click", function() {
    guardarPartida(true);
});

btnSalir.addEventListener("click", function() {
    if (!partida) return;
    guardarPartida(false);
    panelJuego.classList.add("oculto");
    crearPartida.classList.add("oculto");
    pantallaInicio.classList.remove("oculto");
    renderizarPartidasGuardadas();
    partida = null;
});

window.addEventListener("pagehide", function() {
    if (partida) guardarPartida(false);
});


// ----------------------------------------------
// 15. INICIALIZACIÓN
// ----------------------------------------------

renderizarPartidasGuardadas();
