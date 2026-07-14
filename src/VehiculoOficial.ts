import { Vehiculo } from "./Vehiculo.js";
import { Estancia } from "./Estancia.js";

/**
 * Vehículo oficial (policía, servicios municipales...).
 *
 * No paga nada, pero sí guardamos un histórico de todas sus estancias
 * durante el mes. Al salir, archiva la estancia (entrada + salida).
 */
export class VehiculoOficial extends Vehiculo {
  private estancias: Estancia[];

  constructor(matricula: string) {
    super(matricula);
    this.estancias = [];
  }

  public getTipo(): string {
    return "oficial";
  }

  /** Al salir, guarda la estancia completa en su histórico. No paga. */
  protected gestionarSalida(horaEntrada: Date, horaSalida: Date): string {
    const estancia: Estancia = new Estancia(horaEntrada, horaSalida);
    this.estancias.push(estancia);
    return "Vehículo oficial: estancia registrada. No paga.";
  }

  public getNumeroEstancias(): number {
    return this.estancias.length;
  }

  /** Comenzar mes: elimina todas las estancias registradas. */
  public reiniciarMes(): void {
    this.estancias = [];
  }
}
