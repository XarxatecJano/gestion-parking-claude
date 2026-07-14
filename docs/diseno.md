# Documento de diseño · Gestión de un aparcamiento

## Clases creadas y su responsabilidad

| Clase | Responsabilidad |
|-------|-----------------|
| **`Vehiculo`** (abstracta) | Modela lo común a todo vehículo: matrícula, si está dentro, registrar entrada y registrar salida. Define el método abstracto `gestionarSalida`, que cada subclase implementa a su manera (polimorfismo). |
| **`VehiculoOficial`** | Vehículo que no paga. Al salir archiva la estancia (entrada + salida) en su lista de estancias. Puede reiniciar sus estancias al comenzar mes. |
| **`VehiculoResidente`** | Vehículo que paga a fin de mes (0.002 €/min). No guarda estancias: acumula el total de minutos del mes. Sabe calcular su importe y reiniciarse al comenzar mes. |
| **`VehiculoNoResidente`** | Vehículo que paga al salir (0.02 €/min). No se da de alta ni guarda nada: al salir calcula el importe a cobrar. |
| **`Estancia`** | Par (hora de entrada, hora de salida). Sabe calcular su duración en minutos. La usan los vehículos oficiales para su histórico. |
| **`Aparcamiento`** | Centraliza la gestión: listas de oficiales y residentes dados de alta, no residentes que están dentro, búsqueda por matrícula y los seis casos de uso (entrada, salida, altas, comenzar mes, informe). |
| **`index.ts`** | Programa principal. Solo habla con el usuario: muestra el menú, lee con `prompt`, muestra resultados con `console.log` y delega todo el trabajo en el `Aparcamiento`. No contiene lógica de negocio. |

## Jerarquía de herencia

```
                 Vehiculo  (abstracta)
                 · matricula
                 · horaEntrada
                 · registrarEntrada()
                 · registrarSalida()  ── plantilla que llama a ↓
                 · gestionarSalida()  (abstracto)
                        ▲
        ┌───────────────┼────────────────┐
        │               │                │
 VehiculoOficial  VehiculoResidente  VehiculoNoResidente
 · estancias[]    · tiempoAcumulado   · (sin datos extra)
 archiva la       suma minutos al     calcula el importe
 estancia         acumulado del mes   a cobrar al salir

 Estancia  (usada por VehiculoOficial)
 · horaEntrada, horaSalida → getDuracionMinutos()
```

## Por qué el menú no necesita saber cuántos tipos de vehículo existen

Cuando el empleado registra una salida, `Aparcamiento` solo hace
`vehiculo.registrarSalida(hora)`. Cada vehículo, según su clase, sabe qué
debe hacer (archivar, acumular o cobrar) gracias al método polimórfico
`gestionarSalida`. Por eso, **añadir un nuevo tipo de vehículo solo exige
crear una subclase de `Vehiculo` y darla de alta desde el menú**: ni el
código de "registrar salida" ni el resto del programa cambian.

## Decisiones y notas

- **Solo `Array`** para las colecciones (no `Map`), acorde con lo visto en clase.
- **Encapsulación**: todos los atributos son `private`; se accede a ellos con métodos.
- **Entrada/salida por navegador**: `prompt` para pedir datos y `console.log`
  para mostrar resultados. No se usa el DOM.
- **Horas simuladas** en formato `HH:MM` para poder probar duraciones sin
  esperar tiempo real, tal y como sugiere el enunciado.
- **Informe (caso 4.6)**: en el navegador no se puede escribir en disco, así
  que el informe se muestra por consola con el formato exacto pedido; en
  `informe-ejemplo.txt` se incluye un ejemplo generado por la aplicación.
```
