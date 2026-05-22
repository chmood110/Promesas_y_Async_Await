const mesasDisponibles = 5;

function verificarDisponibilidad(mesasSolicitadas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mesasSolicitadas <= mesasDisponibles) {
        resolve(`Disponibilidad confirmada para ${mesasSolicitadas} mesas.`);
      } else {
        reject(`Error: Solo tenemos ${mesasDisponibles} mesas disponibles en este momento.`);
      }
    }, 2000);
  });
}

function confirmarReserva(nombreCliente, mesasSolicitadas) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Reserva confirmada para ${nombreCliente} con ${mesasSolicitadas} mesas.`);
    }, 1000);
  });
}

function enviarConfirmacionReserva(nombreCliente) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = Math.random() > 0.3;

      if (exito) {
        resolve(`Exito: Correo de confirmación enviado a ${nombreCliente}.`);
      } else {
        reject(`Error: Fallo al enviar el correo de confirmación a ${nombreCliente}. Intenta nuevamente.`);
      }
    }, 1500);
  });
}

async function hacerReserva(nombreCliente, mesasSolicitadas) {
  try {
    console.log(`\n--- Iniciando proceso de reserva para ${nombreCliente} ---`);
    console.log(`Verificando disponibilidad para ${mesasSolicitadas} mesas...`);

    const mensajeDisponibilidad = await verificarDisponibilidad(mesasSolicitadas);
    console.log(mensajeDisponibilidad);

    const mensajeConfirmacion = await confirmarReserva(
      nombreCliente,
      mesasSolicitadas
    );
    console.log(mensajeConfirmacion);

    console.log("Enviando correo de confirmación...");
    const mensajeCorreo = await enviarConfirmacionReserva(nombreCliente);
    console.log(mensajeCorreo);

    console.log(`Reserva finalizada con exito para ${nombreCliente}.`);
  } catch (error) {
    console.log("Detalle del problema:", error);
  }
}

hacerReserva("Juan Perez", 3);
hacerReserva("Ana Gomez", 7);
hacerReserva("Carlos Lopez", 5);