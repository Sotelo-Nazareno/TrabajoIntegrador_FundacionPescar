// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: TechFix — Servicio Técnico Informático
// Ejecutar con: node motor_turnos.js
// =========================================================================

// -------------------------------------------------------------------------
// REGLAS DE NEGOCIO (en lenguaje humano)
//
// Regla 1 (Autorización de Reserva):
//   SI los cupos disponibles en el día son mayores a cero Y la agenda del
//   servicio técnico no está bloqueada, ENTONCES la reserva se autoriza y se
//   descuenta un cupo. SINO, la reserva se rechaza por falta de disponibilidad.
//
// Regla 2 (Cálculo de Tarifas y Descuentos Comprobados):
//   SI el cliente es VIP (posee abono de mantenimiento) O el código de cupón
//   ingresado es igual a "PROMO20", ENTONCES se aplica un 20% de descuento
//   sobre el precio base. SINO, el precio se mantiene sin descuento.
// -------------------------------------------------------------------------

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "TechFix — Servicio Técnico Informático"; // String
const IVA_PORCENTAJE = 0.21;                                      // Number
const CUPON_VALIDO = "PROMO20";                                   // String
const PORCENTAJE_DESCUENTO = 0.20;                                // Number

// Datos de la solicitud de reserva actual (se modifican en cada escenario)
let nombreCliente = "";             // String: quién pide el turno
let servicioSeleccionado = "";      // String: servicio elegido del catálogo
let precioBaseServicio = 0;         // Number: precio original del servicio
let cuposDisponiblesDia = 0;        // Number: lugares libres en la agenda del técnico
let esClienteVIP = false;           // Boolean: cliente con abono de mantenimiento
let codigoCuponIngresado = "";      // String: cupón escrito por el usuario ("" si no hay)
let agendaAbierta = true;           // Boolean: false si el local está cerrado/bloqueado

// Función auxiliar para mostrar montos con formato argentino ($ 12.000,00)
function formatearPesos(monto) {
    return monto.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Motor principal: aplica las dos reglas de negocio a los datos actuales
function procesarReserva() {
    console.log(`====================================================`);
    console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
    console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
    console.log(`Servicio solicitado: ${servicioSeleccionado}`);
    console.log(`====================================================\n`);

    // 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA
    let reservaAutorizada = false;

    if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
        reservaAutorizada = true;
        cuposDisponiblesDia--; // Se descuenta el cupo tomado por esta reserva
        console.log(`[ÉXITO] Reserva pre-autorizada. Cupos restantes para el día: ${cuposDisponiblesDia}`);
    } else {
        console.log(`[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`);
    }

    // 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL
    if (reservaAutorizada === true) {
        let porcentajeDescuento = 0;

        // Evaluación con Operador Lógico OR (||)
        if (esClienteVIP === true || codigoCuponIngresado === CUPON_VALIDO) {
            porcentajeDescuento = PORCENTAJE_DESCUENTO;
            console.log(`[BENEFICIO] Se aplicó un 20% de descuento por cliente VIP o cupón válido.`);
        } else {
            console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
        }

        // Cálculos matemáticos
        const montoDescuento = precioBaseServicio * porcentajeDescuento;
        const precioConDescuento = precioBaseServicio - montoDescuento;
        const montoIVA = precioConDescuento * IVA_PORCENTAJE;
        const precioFinalTotal = precioConDescuento + montoIVA;

        // Resumen con Template Literals
        console.log(`\n----------------------------------------------------`);
        console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
        console.log(`- Cliente: ${nombreCliente} ${esClienteVIP ? "(VIP)" : ""}`);
        console.log(`- Servicio: ${servicioSeleccionado}`);
        console.log(`- Precio Base: $${formatearPesos(precioBaseServicio)}`);
        console.log(`- Descuento Aplicado: -$${formatearPesos(montoDescuento)}`);
        console.log(`- IVA (21%): +$${formatearPesos(montoIVA)}`);
        console.log(`- TOTAL FINAL A PAGAR: $${formatearPesos(precioFinalTotal)}`);
        console.log(`----------------------------------------------------`);
        console.log(`Recuerde traer su equipo con el cargador.\n`);
    } else {
        console.log(`\nProceso finalizado sin emisión de cobro.\n`);
    }
}

// =========================================================================
// 4. ESCENARIOS DE PRUEBA
// =========================================================================

// --- Escenario A: Cliente Estándar con Cupo ---
console.log(`\n>>>>>>>>>> ESCENARIO A: CLIENTE ESTÁNDAR CON CUPO <<<<<<<<<<\n`);
nombreCliente = "Lucas Fernández";
servicioSeleccionado = "Diagnóstico y limpieza de PC/Notebook";
precioBaseServicio = 15000;
cuposDisponiblesDia = 2;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;
procesarReserva();

// --- Escenario B: Cliente VIP con Descuento ---
console.log(`\n>>>>>>>>>> ESCENARIO B: CLIENTE VIP CON DESCUENTO <<<<<<<<<<\n`);
nombreCliente = "Camila Ríos";
servicioSeleccionado = "Formateo e instalación de Windows + programas";
precioBaseServicio = 25000;
cuposDisponiblesDia = 5;
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
agendaAbierta = true;
procesarReserva();

// --- Escenario C: Sin Disponibilidad ---
console.log(`\n>>>>>>>>>> ESCENARIO C: SIN DISPONIBILIDAD <<<<<<<<<<\n`);
nombreCliente = "Martín Gómez";
servicioSeleccionado = "Diagnóstico y limpieza de PC/Notebook";
precioBaseServicio = 15000;
cuposDisponiblesDia = 0;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;
procesarReserva();
