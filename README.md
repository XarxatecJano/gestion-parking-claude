# Gestión de un aparcamiento de pago

Práctica de Programación Orientada a Objetos en TypeScript.

La aplicación gestiona el acceso de vehículos (oficiales, residentes y no
residentes) a un aparcamiento de pago mediante un menú de texto. Está pensada
para ejecutarse **en el navegador**: la entrada de datos se pide con `prompt`
y los resultados se muestran en la **consola del navegador**.

## Cómo ejecutarla

1. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

2. Compila el proyecto TypeScript a JavaScript (carpeta `dist/`):

   ```bash
   npm run build
   ```

3. Abre `index.html` en un navegador.

4. Abre la consola del navegador (tecla **F12** → pestaña **Consola**).

5. Responde a los `prompt` que van apareciendo y observa los resultados en la
   consola.

> Las horas de entrada y salida se piden en formato `HH:MM` (por ejemplo
> `09:30`) para poder simular estancias sin esperar tiempo real.

## Estructura

- `src/` — código fuente TypeScript (una clase por fichero).
- `dist/` — JavaScript compilado (se genera con `npm run build`).
- `index.html` — página que arranca el programa en el navegador.
- `docs/diseno.md` — documento de diseño (clases y jerarquía de herencia).
- `informe-ejemplo.txt` — ejemplo de informe de pagos de residentes.

## Casos de uso implementados

1. Registrar entrada
2. Registrar salida
3. Dar de alta vehículo oficial
4. Dar de alta vehículo de residente
5. Comenzar mes
6. Generar informe de pagos de residentes
