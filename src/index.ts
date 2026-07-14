import { Aparcamiento } from "./Aparcamiento.js";

/**
 * Programa principal: el menú con el que el empleado maneja el aparcamiento.
 *
 * Su ÚNICA responsabilidad es hablar con el usuario: mostrar el menú,
 * leer lo que teclea (con prompt) y delegar todo el trabajo en el
 * Aparcamiento y sus vehículos. Aquí no se calculan importes ni se
 * recorren estancias: eso vive en las clases del dominio.
 *
 * Toda la comunicación es por navegador: la entrada con prompt() y la
 * salida con console.log().
 */

/** Muestra el menú de opciones por consola. */
function mostrarMenu(): void {
  console.log("");
  console.log("===== APARCAMIENTO =====");
  console.log("1. Registrar entrada");
  console.log("2. Registrar salida");
  console.log("3. Dar de alta vehículo oficial");
  console.log("4. Dar de alta vehículo de residente");
  console.log("5. Comienza mes");
  console.log("6. Generar informe de pagos de residentes");
  console.log("0. Salir");
}

/**
 * Pide una matrícula por prompt. Devuelve null si el empleado cancela.
 * La matrícula se normaliza a mayúsculas y sin espacios sobrantes.
 */
function pedirMatricula(): string | null {
  const entrada: string | null = prompt("Introduce la matrícula:");
  if (entrada === null) {
    return null;
  }
  const matricula: string = entrada.trim().toUpperCase();
  if (matricula === "") {
    console.log("La matrícula no puede estar vacía.");
    return null;
  }
  return matricula;
}

/**
 * Pide una hora en formato HH:MM y la convierte en un objeto Date.
 *
 * Simulamos las horas por teclado (tal y como recomienda el enunciado)
 * para poder probar duraciones sin esperar horas reales. Todas las horas
 * se colocan en un mismo día de referencia, así que la diferencia entre
 * dos de ellas es directamente la duración de la estancia.
 * Devuelve null si el formato no es válido o el empleado cancela.
 */
function pedirHora(texto: string): Date | null {
  const entrada: string | null = prompt(texto + " (formato HH:MM, por ejemplo 09:30):");
  if (entrada === null) {
    return null;
  }

  const partes: string[] = entrada.trim().split(":");
  if (partes.length !== 2) {
    console.log("Formato de hora no válido. Usa HH:MM.");
    return null;
  }

  const horas: number = Number(partes[0]);
  const minutos: number = Number(partes[1]);

  if (isNaN(horas) || isNaN(minutos) || horas < 0 || horas > 23 || minutos < 0 || minutos > 59) {
    console.log("Hora no válida. Las horas van de 0 a 23 y los minutos de 0 a 59.");
    return null;
  }

  // Día de referencia fijo; solo nos importa la hora dentro del día.
  return new Date(2026, 0, 1, horas, minutos, 0, 0);
}

// ---- Acciones del menú -------------------------------------------------

function opcionRegistrarEntrada(aparcamiento: Aparcamiento): void {
  const matricula: string | null = pedirMatricula();
  if (matricula === null) {
    return;
  }
  const hora: Date | null = pedirHora("Hora de entrada");
  if (hora === null) {
    return;
  }
  console.log(aparcamiento.registrarEntrada(matricula, hora));
}

function opcionRegistrarSalida(aparcamiento: Aparcamiento): void {
  const matricula: string | null = pedirMatricula();
  if (matricula === null) {
    return;
  }
  const hora: Date | null = pedirHora("Hora de salida");
  if (hora === null) {
    return;
  }
  console.log(aparcamiento.registrarSalida(matricula, hora));
}

function opcionAltaOficial(aparcamiento: Aparcamiento): void {
  const matricula: string | null = pedirMatricula();
  if (matricula === null) {
    return;
  }
  console.log(aparcamiento.darAltaOficial(matricula));
}

function opcionAltaResidente(aparcamiento: Aparcamiento): void {
  const matricula: string | null = pedirMatricula();
  if (matricula === null) {
    return;
  }
  console.log(aparcamiento.darAltaResidente(matricula));
}

function opcionComenzarMes(aparcamiento: Aparcamiento): void {
  console.log(aparcamiento.comenzarMes());
}

function opcionInforme(aparcamiento: Aparcamiento): void {
  // El empleado indica el nombre del fichero (como pide el enunciado).
  // En el navegador no escribimos a disco: mostramos el contenido por
  // consola para que se pueda guardar en ese fichero.
  const nombreFichero: string | null = prompt("Nombre del fichero para el informe:");
  const nombre: string = nombreFichero === null || nombreFichero.trim() === ""
    ? "informe-residentes.txt"
    : nombreFichero.trim();

  console.log("");
  console.log("----- INFORME '" + nombre + "' -----");
  console.log(aparcamiento.generarInformeResidentes());
  console.log("----- fin del informe -----");
}

// ---- Bucle principal ---------------------------------------------------

function main(): void {
  const aparcamiento: Aparcamiento = new Aparcamiento();
  let salir: boolean = false;

  console.log("Bienvenido a la gestión del aparcamiento.");
  console.log("Las opciones se piden con ventanas emergentes (prompt) y los");
  console.log("resultados se muestran aquí, en la consola del navegador.");

  while (!salir) {
    mostrarMenu();
    const opcion: string | null = prompt("Elige una opción:");

    // El empleado cerró el prompt (Cancelar): terminamos.
    if (opcion === null) {
      salir = true;
      continue;
    }

    switch (opcion.trim()) {
      case "1":
        opcionRegistrarEntrada(aparcamiento);
        break;
      case "2":
        opcionRegistrarSalida(aparcamiento);
        break;
      case "3":
        opcionAltaOficial(aparcamiento);
        break;
      case "4":
        opcionAltaResidente(aparcamiento);
        break;
      case "5":
        opcionComenzarMes(aparcamiento);
        break;
      case "6":
        opcionInforme(aparcamiento);
        break;
      case "0":
        salir = true;
        break;
      default:
        console.log("Opción no válida. Elige un número del menú.");
        break;
    }
  }

  console.log("");
  console.log("Aplicación finalizada. ¡Hasta la próxima!");
}

main();
