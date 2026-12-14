# 2. Diccionario de Datos y Variables del Sistema

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
|---|---|---|---|
| nombreCliente | Texto (String) | "Lucas Fernández" | Nombre y apellido que el usuario ingresa en el formulario. |
| telefonoCliente | Texto (String) | "+5491155667788" | Número de contacto para enviar la confirmación y los recordatorios del turno. |
| servicioSeleccionado | Texto (String) | "Formateo e instalación de Windows" | Servicio técnico que el cliente elige del catálogo. |
| precioBase | Número (Number) | 25000 | Precio base del servicio antes de descuentos. |
| duracionMinutos | Número (Number) | 120 | Tiempo que lleva el servicio. Sirve para bloquear la agenda del técnico. |
| fechaTurno | Fecha (Date) | "2026-12-15" | Día que el cliente pide para llevar el equipo. |
| horaTurno | Texto / Hora (String) | "10:00" | Hora exacta en que empieza el servicio. |
| codigoCupon | Texto (String) | "PROMO20" | Código de descuento que ingresa el usuario (opcional). |
| esClienteVIP | Booleano (Boolean) | true | Indica si el cliente es frecuente o tiene un abono de mantenimiento. |
| turnoConfirmado | Booleano (Boolean) | false | Estado final de la reserva: si quedó confirmada o no. |

*(El algoritmo también usa tres variables auxiliares: `cupoDisponible`, `descuento` y `precioFinal`, todas de tipo Número.)*
