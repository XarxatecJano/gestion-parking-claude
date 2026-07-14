/**
 * Clase base ABSTRACTA de la que heredan todos los tipos de vehículo.
 *
 * Aquí vive todo lo COMÚN a cualquier vehículo:
 *   - tiene una matrícula que lo identifica,
 *   - puede estar dentro o fuera del aparcamiento,
 *   - se le registra una entrada y, más tarde, una salida.
 *
 * Lo DIFERENTE (qué hace cada tipo al salir) se resuelve con polimorfismo:
 * el método `gestionarSalida` es abstracto y cada subclase lo implementa
 * a su manera. Gracias a esto, el resto del programa nunca necesita
 * preguntar "¿de qué tipo eres?": simplemente registra la salida y cada
 * vehículo sabe comportarse.
 */
export abstract class Vehiculo {
  private matricula: string;
  // Hora a la que el vehículo entró. Vale null cuando el vehículo está fuera.
  private horaEntrada: Date | null;

  constructor(matricula: string) {
    this.matricula = matricula;
    this.horaEntrada = null;
  }

  public getMatricula(): string {
    return this.matricula;
  }

  /** Indica si el vehículo está actualmente dentro del aparcamiento. */
  public estaDentro(): boolean {
    return this.horaEntrada !== null;
  }

  /** Registra la entrada del vehículo apuntando su hora de entrada. */
  public registrarEntrada(horaEntrada: Date): void {
    this.horaEntrada = horaEntrada;
  }

  /**
   * Registra la salida del vehículo.
   *
   * Es un método plantilla: se encarga de lo común (calcular duración,
   * marcar el vehículo como fuera) y delega en `gestionarSalida` la parte
   * que cambia según el tipo de vehículo. Devuelve un mensaje explicativo
   * para que el programa de menú lo muestre al empleado.
   */
  public registrarSalida(horaSalida: Date): string {
    // Cuando este método se llama, el vehículo siempre está dentro
    // (el Aparcamiento lo comprueba antes), así que horaEntrada no es null.
    const horaEntrada: Date = this.horaEntrada as Date;
    const mensaje: string = this.gestionarSalida(horaEntrada, horaSalida);
    this.horaEntrada = null;
    return mensaje;
  }

  /** Minutos transcurridos entre dos instantes. */
  protected calcularMinutos(horaEntrada: Date, horaSalida: Date): number {
    return (horaSalida.getTime() - horaEntrada.getTime()) / 60000;
  }

  /**
   * Acción propia de cada tipo de vehículo al salir del aparcamiento.
   * Cada subclase decide qué hacer (archivar la estancia, acumular
   * minutos o cobrar) y devuelve un mensaje para el empleado.
   */
  protected abstract gestionarSalida(horaEntrada: Date, horaSalida: Date): string;

  /** Nombre legible del tipo de vehículo (para mensajes por consola). */
  public abstract getTipo(): string;
}
