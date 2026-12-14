# Proyecto Integrador — Módulo 2: Motor de Datos y Decisiones
**Emprendimiento:** TechFix — Servicio Técnico Informático
**Archivo de código:** `motor_turnos.js`, se ejecuta con `node motor_turnos.js`

---

## Requisito 1: Diccionario de Datos del Sistema

| Variable | Tipo | Declaración | Descripción |
|---|---|---|---|
| `NOMBRE_NEGOCIO` | String | `const` | Nombre comercial: "TechFix — Servicio Técnico Informático". |
| `IVA_PORCENTAJE` | Number | `const` | Alícuota de IVA (0.21). |
| `CUPON_VALIDO` | String | `const` | Código de cupón que da descuento ("PROMO20"). |
| `PORCENTAJE_DESCUENTO` | Number | `const` | Descuento a aplicar (0.20). |
| `nombreCliente` | String | `let` | Nombre del usuario que solicita el turno. |
| `servicioSeleccionado` | String | `let` | Servicio elegido del catálogo. |
| `precioBaseServicio` | Number | `let` | Precio original del servicio. |
| `cuposDisponiblesDia` | Number | `let` | Lugares libres en la agenda del técnico. Baja en 1 con cada reserva. |
| `esClienteVIP` | Boolean | `let` | Indica si el cliente tiene abono de mantenimiento (categoría preferencial). |
| `codigoCuponIngresado` | String | `let` | Código escrito por el usuario (`""` si no ingresó ninguno). |
| `agendaAbierta` | Boolean | `let` | `false` si el local está cerrado o la agenda está bloqueada. |

Las constantes no cambian nunca, por eso van con `const`. Los datos de la solicitud se modifican en cada escenario de prueba, y `cuposDisponiblesDia` además se descuenta con cada reserva, por eso van con `let`.

---

## Requisito 2: Reglas de Negocio en Lenguaje Humano

**Regla 1 — Autorización de Reserva:**
SI los cupos disponibles en el día son mayores a cero Y la agenda del servicio técnico no está bloqueada, ENTONCES la reserva se autoriza y se descuenta un cupo. SINO, la reserva se rechaza por falta de disponibilidad.

**Regla 2 — Cálculo de Tarifas y Descuentos Comprobados:**
SI el cliente es VIP (posee abono de mantenimiento) O el código de cupón ingresado es igual a "PROMO20", ENTONCES se aplica un 20% de descuento sobre el precio base. SINO, el precio se mantiene sin descuento.

---

## Requisito 3: Implementación en JavaScript

El código completo está en `motor_turnos.js`:
- **Regla 1:** `if (cuposDisponiblesDia > 0 && agendaAbierta === true)`, con el operador `&&`.
- **Regla 2:** `if (esClienteVIP === true || codigoCuponIngresado === CUPON_VALIDO)`, con el operador `||`.
- **Cálculo final:** precio base − descuento + IVA 21%.
- **Salida:** un resumen de facturación con `console.log()` y Template Literals.

---

## Requisito 4: Escenarios de Prueba

| Escenario | Datos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| **A** — Cliente estándar con cupo | VIP = false, cupón = "", cupos = 2, servicio $15.000 | Se autoriza, sin descuento | ✅ Autorizada. Quedan 1 cupo. Total **$18.150,00** |
| **B** — Cliente VIP con descuento | VIP = true, cupón = "PROMO20", cupos = 5, servicio $25.000 | Se autoriza con 20% de descuento | ✅ Autorizada. Quedan 4 cupos. Descuento $5.000. Total **$24.200,00** |
| **C** — Sin disponibilidad | cupos = 0 | Se rechaza, sin cobro | ✅ Rechazada: "Proceso finalizado sin emisión de cobro" |

**Verificación de las cuentas:**
- A: 15.000 + 21% IVA (3.150) = **18.150**
- B: 25.000 − 20% (5.000) = 20.000, más 21% IVA (4.200) = **24.200**

La salida completa de la consola está en `salida_escenarios.txt`.
