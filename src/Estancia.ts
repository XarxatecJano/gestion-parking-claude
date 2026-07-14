/**
 * Representa una estancia completa de un vehículo en el aparcamiento:
 * el par formado por una hora de entrada y una hora de salida.
 *
 * La usan sobre todo los vehículos oficiales, que guardan un histórico
 * de todas sus estancias durante el mes.
 */
export class Estancia {
  private horaEntrada: Date;
  private horaSalida: Date;

  constructor(horaEntrada: Date, horaSalida: Date) {
    this.horaEntrada = horaEntrada;
    this.horaSalida = horaSalida;
  }

  public getHoraEntrada(): Date {
    return this.horaEntrada;
  }

  public getHoraSalida(): Date {
    return this.horaSalida;
  }

  /**
   * Duración de la estancia en minutos.
   * Se calcula como la diferencia en milisegundos dividida entre 60000.
   */
  public getDuracionMinutos(): number {
    return (this.horaSalida.getTime() - this.horaEntrada.getTime()) / 60000;
  }
}
