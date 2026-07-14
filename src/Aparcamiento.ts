import { Vehiculo } from "./Vehiculo.js";
import { VehiculoOficial } from "./VehiculoOficial.js";
import { VehiculoResidente } from "./VehiculoResidente.js";
import { VehiculoNoResidente } from "./VehiculoNoResidente.js";

/**
 * El aparcamiento. Centraliza toda la gestión:
 *   - mantiene la lista de vehículos oficiales y de residentes dados de alta,
 *   - sabe qué vehículos están dentro ahora mismo,
 *   - busca vehículos por matrícula, registra entradas y salidas,
 *   - comienza mes y genera el informe de pagos.
 *
 * Fíjate en que NINGÚN método pregunta "¿de qué tipo es el vehículo?" para
 * cobrar: eso lo resuelve cada vehículo por sí mismo (polimorfismo).
 */
export class Aparcamiento {
  // Vehículos dados de alta (persisten mes a mes).
  private oficiales: VehiculoOficial[];
  private residentes: VehiculoResidente[];
  // Vehículos no residentes que están dentro ahora mismo. No se dan de alta:
  // se crean al entrar y se descartan al salir.
  private noResidentesDentro: VehiculoNoResidente[];

  constructor() {
    this.oficiales = [];
    this.residentes = [];
    this.noResidentesDentro = [];
  }

  /**
   * Busca un vehículo por matrícula entre los oficiales, los residentes y
   * los no residentes que están dentro. Devuelve null si no lo encuentra.
   */
  private buscarVehiculo(matricula: string): Vehiculo | null {
    for (let i = 0; i < this.oficiales.length; i++) {
      if (this.oficiales[i].getMatricula() === matricula) {
        return this.oficiales[i];
      }
    }
    for (let i = 0; i < this.residentes.length; i++) {
      if (this.residentes[i].getMatricula() === matricula) {
        return this.residentes[i];
      }
    }
    for (let i = 0; i < this.noResidentesDentro.length; i++) {
      if (this.noResidentesDentro[i].getMatricula() === matricula) {
        return this.noResidentesDentro[i];
      }
    }
    return null;
  }

  /** Indica si ya existe un vehículo dado de alta (oficial o residente). */
  private estaDadoDeAlta(matricula: string): boolean {
    for (let i = 0; i < this.oficiales.length; i++) {
      if (this.oficiales[i].getMatricula() === matricula) {
        return true;
      }
    }
    for (let i = 0; i < this.residentes.length; i++) {
      if (this.residentes[i].getMatricula() === matricula) {
        return true;
      }
    }
    return false;
  }

  // ---- Caso de uso 4.1: registrar entrada ------------------------------
  public registrarEntrada(matricula: string, horaEntrada: Date): string {
    let vehiculo: Vehiculo | null = this.buscarVehiculo(matricula);

    if (vehiculo !== null && vehiculo.estaDentro()) {
      return "ERROR: el vehículo " + matricula + " ya está dentro del aparcamiento.";
    }

    if (vehiculo === null) {
      // Matrícula desconocida: es un no residente que entra por primera vez.
      const noResidente: VehiculoNoResidente = new VehiculoNoResidente(matricula);
      this.noResidentesDentro.push(noResidente);
      vehiculo = noResidente;
    }

    vehiculo.registrarEntrada(horaEntrada);
    return "Entrada registrada para " + matricula + " (" + vehiculo.getTipo() + ").";
  }

  // ---- Caso de uso 4.2: registrar salida -------------------------------
  public registrarSalida(matricula: string, horaSalida: Date): string {
    const vehiculo: Vehiculo | null = this.buscarVehiculo(matricula);

    if (vehiculo === null || !vehiculo.estaDentro()) {
      return "ERROR: no consta ningún vehículo con matrícula " + matricula + " dentro del aparcamiento.";
    }

    // El aparcamiento no sabe (ni le importa) qué tipo de vehículo es:
    // le pide que gestione su salida y cada uno hace lo suyo. Polimorfismo.
    const mensaje: string = vehiculo.registrarSalida(horaSalida);

    // Un no residente, una vez ha salido y pagado, deja de interesarnos.
    // Solo tiene efecto si la matrícula estaba en la lista de no residentes;
    // para oficiales y residentes no cambia nada. Así evitamos preguntar
    // por el tipo del vehículo.
    this.eliminarNoResidente(matricula);

    return mensaje;
  }

  private eliminarNoResidente(matricula: string): void {
    const restantes: VehiculoNoResidente[] = [];
    for (let i = 0; i < this.noResidentesDentro.length; i++) {
      if (this.noResidentesDentro[i].getMatricula() !== matricula) {
        restantes.push(this.noResidentesDentro[i]);
      }
    }
    this.noResidentesDentro = restantes;
  }

  // ---- Caso de uso 4.3: dar de alta vehículo oficial -------------------
  public darAltaOficial(matricula: string): string {
    if (this.estaDadoDeAlta(matricula)) {
      return "ERROR: la matrícula " + matricula + " ya está dada de alta.";
    }
    this.oficiales.push(new VehiculoOficial(matricula));
    return "Vehículo oficial " + matricula + " dado de alta.";
  }

  // ---- Caso de uso 4.4: dar de alta vehículo de residente --------------
  public darAltaResidente(matricula: string): string {
    if (this.estaDadoDeAlta(matricula)) {
      return "ERROR: la matrícula " + matricula + " ya está dada de alta.";
    }
    this.residentes.push(new VehiculoResidente(matricula));
    return "Vehículo de residente " + matricula + " dado de alta.";
  }

  // ---- Caso de uso 4.5: comenzar mes -----------------------------------
  public comenzarMes(): string {
    for (let i = 0; i < this.oficiales.length; i++) {
      this.oficiales[i].reiniciarMes();
    }
    for (let i = 0; i < this.residentes.length; i++) {
      this.residentes[i].reiniciarMes();
    }
    return "Nuevo mes iniciado: estancias de oficiales y tiempos de residentes puestos a cero.";
  }

  // ---- Caso de uso 4.6: informe de pagos de residentes -----------------
  /**
   * Genera el contenido del informe de pagos de residentes con el formato
   * pedido: una cabecera y una línea por vehículo residente.
   *
   * En un entorno de navegador no podemos escribir en el disco, así que
   * el programa principal mostrará este texto por consola (y así se puede
   * copiar al fichero indicado por el empleado).
   */
  public generarInformeResidentes(): string {
    const COL1: number = 13; // ancho de la columna "Matrícula"
    const COL2: number = 29; // ancho de la columna "Tiempo estacionado (min.)"

    let informe: string = "";
    informe += this.rellenar("Matrícula", COL1);
    informe += this.rellenar("Tiempo estacionado (min.)", COL2);
    informe += "Cantidad a pagar\n";

    for (let i = 0; i < this.residentes.length; i++) {
      const residente: VehiculoResidente = this.residentes[i];
      informe += this.rellenar(residente.getMatricula(), COL1);
      informe += this.rellenar("" + residente.getTiempoAcumulado(), COL2);
      informe += residente.getImporte().toFixed(2) + "\n";
    }

    return informe;
  }

  /** Añade espacios a la derecha del texto hasta alcanzar el ancho dado. */
  private rellenar(texto: string, ancho: number): string {
    let resultado: string = texto;
    while (resultado.length < ancho) {
      resultado += " ";
    }
    return resultado;
  }
}
