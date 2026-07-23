/**
 * ENTRGABLE 1 - JAVASCRIPT
 * Simulador de Presupuesto de Viaje
 * Alumno: Andres
 */

// --- 1. Declaración de Constantes y Variables Globales ---

// Constante: Array de destinos disponibles (objetos) con sus costos diarios base aproximados en pesos argentinos
const DESTINOS = [
    { id: 1, nombre: "Bariloche", costoDiario: 18000 },
    { id: 2, nombre: "Mendoza", costoDiario: 14000 },
    { id: 3, nombre: "Iguazú", costoDiario: 13000 },
    { id: 4, nombre: "Mar del Plata", costoDiario: 10000 }
];

// --- 2. Definición de Funciones (Algoritmo: Entrada -> Procesamiento -> Salida) ---

/**
 * Función 1 (Entrada): Obtener y validar el destino seleccionado por el usuario.
 * Utiliza un ciclo 'while' para asegurar que el usuario ingrese una opción válida.
 */
function obtenerDestinoValido() {
    let mensajePrompt = "Selecciona tu destino ingresando el número correspondiente:\n\n";
    
    // Concatenamos el listado de destinos con sus costos diarios para mostrar en el prompt
    for (let i = 0; i < DESTINOS.length; i++) {
        mensajePrompt += `${DESTINOS[i].id} - ${DESTINOS[i].nombre} ($${DESTINOS[i].costoDiario} / día)\n`;
    }
    
    let seleccion = parseInt(prompt(mensajePrompt));
    
    // Bucle de validación: Se repite si no se ingresa un número válido o si está fuera de rango
    while (isNaN(seleccion) || seleccion < 1 || seleccion > DESTINOS.length) {
        alert("⚠️ Selección inválida. Por favor, ingresa un número del 1 al " + DESTINOS.length);
        seleccion = parseInt(prompt(mensajePrompt));
    }
    
    // Retornamos el objeto del destino seleccionado
    return DESTINOS.find(destino => destino.id === seleccion);
}

/**
 * Función 2 (Entrada): Obtener un número válido mediante prompt.
 * Valida que la entrada sea un número positivo.
 */
function solicitarNumero(mensaje, valorMinimo = 1) {
    let valor = parseInt(prompt(mensaje));
    
    while (isNaN(valor) || valor < valorMinimo) {
        alert(`⚠️ Entrada inválida. Debe ser un número mayor o igual a ${valorMinimo}.`);
        valor = parseInt(prompt(mensaje));
    }
    
    return valor;
}

/**
 * Función 3 (Entrada/Procesamiento): Recolectar actividades extras mediante un ciclo interactivo.
 * Utiliza arrays para almacenar los datos ingresados y 'confirm' para controlar la iteración del ciclo.
 */
function solicitarActividades() {
    const actividades = [];
    let agregarMas = confirm("¿Deseas agregar actividades adicionales a tu viaje?\n(Ej: Excursiones, cenas especiales, pases turísticos)");
    
    // Ciclo de iteración: mientras el usuario confirme que quiere agregar más actividades
    while (agregarMas) {
        let nombreActividad = prompt("Ingresa el nombre de la actividad:\n(Ejemplo: Excursión al Cerro Tronador, Visita a Bodega)");
        
        // Evitamos nombres vacíos
        while (!nombreActividad || nombreActividad.trim() === "") {
            alert("⚠️ El nombre de la actividad no puede estar vacío.");
            nombreActividad = prompt("Ingresa el nombre de la actividad:");
        }
        
        let costoActividad = solicitarNumero(`Ingresa el costo estimado para la actividad "${nombreActividad}":`, 0);
        
        // Guardamos la actividad en nuestro array de actividades
        actividades.push({
            nombre: nombreActividad,
            costo: costoActividad
        });
        
        // Preguntamos si desea continuar agregando más actividades
        agregarMas = confirm("¿Querés agregar otra actividad adicional?");
    }
    
    return actividades;
}

/**
 * Función 4 (Procesamiento): Calcular costo base del hospedaje y comida.
 */
function calcularCostoBase(dias, costoDiario) {
    return dias * costoDiario;
}

/**
 * Función 5 (Procesamiento): Calcular el costo total sumando costo base y actividades.
 */
function calcularCostoTotal(costoBase, actividades) {
    let totalActividades = 0;
    
    // Recorremos el array de actividades para sumar sus costos
    for (let i = 0; i < actividades.length; i++) {
        totalActividades += actividades[i].costo;
    }
    
    return costoBase + totalActividades;
}

/**
 * Función 6 (Salida): Mostrar los resultados procesados en Consola, Alertas y actualizar el DOM.
 * Utiliza condicionales complejos para evaluar el estado del presupuesto.
 */
function mostrarResultados(destino, dias, costoBase, actividades, costoTotal, presupuestoMax) {
    // 1. Mensaje de Alerta final interactivo
    let mensajeAlerta = `✈️ ¡Simulación de Viaje a ${destino.nombre} Completada! ✈️\n\n`;
    mensajeAlerta += `• Duración: ${dias} días.\n`;
    mensajeAlerta += `• Costo base (Hospedaje + Comida): $${costoBase}\n`;
    mensajeAlerta += `• Cantidad de actividades extra: ${actividades.length}\n`;
    mensajeAlerta += `• Costo Total Estimado: $${costoTotal}\n`;
    mensajeAlerta += `• Tu presupuesto límite: $${presupuestoMax}\n\n`;
    
    let estado = "";
    let consejo = "";
    
    // Condicionales para evaluar si se excede el presupuesto límite
    if (costoTotal <= presupuestoMax) {
        // Caso de éxito: dentro del presupuesto
        estado = "SUCCESS";
        consejo = "🎉 ¡Excelente noticia! Tu presupuesto estimado está dentro del límite planeado. Puedes emprender tu viaje con tranquilidad y disfrutar de tus actividades programadas.";
        mensajeAlerta += `¡Felicidades! Estás dentro de tu presupuesto. Te sobran $${presupuestoMax - costoTotal}.`;
    } else if (costoTotal <= presupuestoMax * 1.15) {
        // Caso de advertencia: excede por poco (hasta un 15% de margen)
        estado = "WARNING";
        consejo = "⚠️ Tu presupuesto estimado supera por poco (menos del 15%) tu presupuesto límite. Te sugerimos buscar descuentos en alojamiento o prescindir de alguna actividad no prioritaria para evitar desajustes financieros.";
        mensajeAlerta += `Ojo: Excedes tu presupuesto por $${costoTotal - presupuestoMax} (un margen menor al 15%). Considera ajustar algunos gastos menores.`;
    } else {
        // Caso crítico: supera significativamente el presupuesto
        estado = "DANGER";
        consejo = "❌ Alerta: El costo total excede considerablemente tu presupuesto disponible. Te aconsejamos reducir la cantidad de días del viaje, cambiar a un destino más económico, o recortar las actividades adicionales.";
        mensajeAlerta += `¡Alerta! Excedes tu presupuesto por $${costoTotal - presupuestoMax}. Te recomendamos reajustar los días o las actividades de tu viaje.`;
    }
    
    alert(mensajeAlerta);
    
    // 2. Registro y salida en Consola (Consola JS requerida por consigna)
    console.clear();
    console.log("%c=== SIMULACIÓN DE PRESUPUESTO DE VIAJE ===", "color: #6366f1; font-weight: bold; font-size: 14px;");
    console.log(`Destino: ${destino.nombre}`);
    console.log(`Días de viaje: ${dias}`);
    console.log(`Costo Diario Base: $${destino.costoDiario}`);
    console.log(`Costo Base Total: $${costoBase}`);
    console.log(`Presupuesto Límite del Usuario: $${presupuestoMax}`);
    console.log(`Costo Total Calculado: $${costoTotal}`);
    console.log(`Estado Presupuestario: ${estado}`);
    
    if (actividades.length > 0) {
        console.log("%cListado de Actividades Adicionales:", "color: #06b6d4; font-weight: bold;");
        console.table(actividades);
    } else {
        console.log("No se registraron actividades adicionales.");
    }
    console.log("%c========================================", "color: #6366f1; font-weight: bold;");
    
    // 3. Renderizado y actualización en el DOM para la interfaz de usuario interactiva
    document.getElementById("res-destino").innerText = destino.nombre;
    document.getElementById("res-dias").innerText = `${dias} días`;
    document.getElementById("res-costo-base").innerText = `$${costoBase}`;
    document.getElementById("res-presupuesto-max").innerText = `$${presupuestoMax}`;
    document.getElementById("res-total").innerText = `$${costoTotal}`;
    
    // Cargamos la lista de actividades en el DOM
    const listaActividades = document.getElementById("res-lista-actividades");
    listaActividades.innerHTML = ""; // Limpiar
    
    if (actividades.length === 0) {
        listaActividades.innerHTML = `<li><span class="act-name">Ninguna actividad cargada</span><span class="act-cost">$0</span></li>`;
    } else {
        actividades.forEach(act => {
            const li = document.createElement("li");
            li.innerHTML = `<span class="act-name">${act.nombre}</span><span class="act-cost">+$${act.costo}</span>`;
            listaActividades.appendChild(li);
        });
    }
    
    // Ajustamos la caja de consejos e indicaciones según el estado del presupuesto
    const consejoBox = document.getElementById("res-consejo-box");
    const consejoTexto = document.getElementById("res-consejo-texto");
    const badgeEstado = document.getElementById("budget-status");
    
    // Removemos clases anteriores
    consejoBox.className = "advice-box";
    badgeEstado.className = "status-badge";
    
    if (estado === "SUCCESS") {
        consejoBox.classList.add("success");
        badgeEstado.classList.add("success");
        badgeEstado.innerText = "Aprobado";
    } else if (estado === "WARNING") {
        consejoBox.classList.add("warning");
        badgeEstado.classList.add("warning");
        badgeEstado.innerText = "Ajustado";
    } else {
        consejoBox.classList.add("danger");
        badgeEstado.classList.add("danger");
        badgeEstado.innerText = "Excedido";
    }
    
    consejoTexto.innerText = consejo;
    
    // Quitamos la clase 'hidden' para mostrar la sección de resultados en la web
    document.getElementById("result-section").classList.remove("hidden");
}

// --- 3. Ejecución del Programa (Flujo Principal) ---

function ejecutarSimulador() {
    console.log("Iniciando simulación interactiva...");
    
    // Paso 1: Saludo inicial
    alert("🌟 ¡Bienvenido/a al Planificador e Simulador de Presupuesto de Viaje! 🌟\n\nTe ayudaremos a calcular cuánto dinero necesitarás y si está dentro de tu presupuesto planeado.");
    
    // Paso 2: Selección y validación del destino (Entrada de datos)
    const destinoSeleccionado = obtenerDestinoValido();
    
    // Paso 3: Entrada del resto de los datos cuantitativos
    const dias = solicitarNumero(`¿Cuántos días planeas quedarte en ${destinoSeleccionado.nombre}?`, 1);
    const presupuestoMaximo = solicitarNumero(`¿Cuál es tu presupuesto límite o máximo en pesos para este viaje?\n(Ejemplo: 200000)`, 1);
    
    // Paso 4: Carga interactiva de actividades adicionales (Bucle)
    const actividadesCargadas = solicitarActividades();
    
    // Paso 5: Procesamiento de la información
    const costoBase = calcularCostoBase(dias, destinoSeleccionado.costoDiario);
    const costoTotal = calcularCostoTotal(costoBase, actividadesCargadas);
    
    // Paso 6: Mostrar Salida y Resultados
    mostrarResultados(destinoSeleccionado, dias, costoBase, actividadesCargadas, costoTotal, presupuestoMaximo);
}

// --- 4. Inicialización de eventos en el DOM ---
document.addEventListener("DOMContentLoaded", () => {
    const btnIniciar = document.getElementById("btn-iniciar");
    if (btnIniciar) {
        btnIniciar.addEventListener("click", ejecutarSimulador);
    }
});
