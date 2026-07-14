import { Vehiculo } from "./Vehiculo.js";

/**
 * Vehículo de residente.
 *
 * No paga al salir: paga todo junto a fin de mes, a 0.002 €/min.
 * Por eso no necesita guardar cada estancia completa: le basta con ir
 * acumulando el total de minutos estacionados durante el mes.
 */
export class VehiculoResidente extends Vehiculo {
  private static readonly TARIFA_POR_MINUTO: number = 0.002;

  private tiempoAcumulado: number;

  constructor(matricula: string) {
    super(matricula);
    this.tiempoAcumulado = 0;
  }

  public getTipo(): string {
    return "residente";
  }

  /** Al salir, suma la duración de esta estancia al acumulado del mes. */
  protected gestionarSalida(horaEntrada: Date, horaSalida: Date): string {
    const minutos: number = this.calcularMinutos(horaEntrada, horaSalida);
    this.tiempoAcumulado = this.tiempoAcumulado + minutos;
    return "Vehículo de residente: " + minutos + " min acumulados (paga a fin de mes).";
  }

  public getTiempoAcumulado(): number {
    return this.tiempoAcumulado;
  }

  /** Importe a pagar a fin de mes según los minutos acumulados. */
  public getImporte(): number {
    return this.tiempoAcumulado * VehiculoResidente.TARIFA_POR_MINUTO;
  }

  /** Comenzar mes: pone a cero el tiempo acumulado. */
  public reiniciarMes(): void {
    this.tiempoAcumulado = 0;
  }
}
