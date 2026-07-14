import { Vehiculo } from "./Vehiculo.js";

/**
 * Vehículo no residente.
 *
 * Paga en el momento de salir, a 0.02 €/min (diez veces la tarifa de
 * residente). No se da de alta: cualquier matrícula desconocida que entra
 * se trata como no residente. Una vez cobrado, deja de interesarnos.
 */
export class VehiculoNoResidente extends Vehiculo {
  private static readonly TARIFA_POR_MINUTO: number = 0.02;

  constructor(matricula: string) {
    super(matricula);
  }

  public getTipo(): string {
    return "no residente";
  }

  /** Al salir, calcula el importe a pagar y lo indica al empleado. */
  protected gestionarSalida(horaEntrada: Date, horaSalida: Date): string {
    const minutos: number = this.calcularMinutos(horaEntrada, horaSalida);
    const importe: number = minutos * VehiculoNoResidente.TARIFA_POR_MINUTO;
    return "Vehículo no residente: " + minutos + " min. A COBRAR: " + importe.toFixed(2) + " €.";
  }
}
