# Plan de migración: Angular 11 a Angular 22

## Objetivo

Cerrar la migración de `frontend/` a Angular 22 de forma gradual y verificable. La actualización de dependencias, el Docker y el lint ya están hechos; falta que el build de producción compile con `strict` y `strictTemplates`, y reemplazar las pruebas.

No usar `--force` para ignorar conflictos de dependencias ni mezclar cambios funcionales o visuales con los arreglos de tipado.

## Estado actual

| Componente           | Estado                                                        |
| -------------------- | ------------------------------------------------------------- |
| Angular y CLI        | 22.2.x                                                        |
| TypeScript           | 6.0                                                           |
| RxJS / zone.js       | 7.8 / 0.15                                                    |
| Node para Docker web | 22 (`node:22-bookworm`)                                       |
| Lint                 | ESLint con `angular-eslint`; 0 errores y 1051 warnings        |
| TSLint, Protractor   | Eliminados                                                    |
| `toPromise()`        | Reemplazado en todo `src`                                     |
| Build de producción  | **Falla**: 124 errores de tipos (`strict` y `strictTemplates`) |
| Tests unitarios      | No hay runner ni script `test`                                |
| E2E                  | No hay                                                        |
| CI                   | No hay workflow                                               |
| Arquitectura         | 15 `NgModule`; la migración a standalone queda para después   |

El frontend se publica en `http://localhost:4007`; dentro del contenedor sigue en el puerto 4200.

## Fase 1: build de producción en verde

Corregir los 124 errores de tipos por grupos, sin cambiar comportamiento. Cada subentrega elimina los errores de sus archivos y se valida con `npm run build-prd`; el build completo recién pasa al cerrar la última.

| Paso | Alcance                                                         |
| ---- | --------------------------------------------------------------- |
| 1    | `customers/sale` (ts y html)                                    |
| 2    | `home/report` (ts y html)                                       |
| 3    | `users/list` y `providers/list`                                 |
| 4    | `customers/list` y `articles/list`                              |
| 5    | `articles/stock` y `articles/prices`                            |
| 6    | `articles/categories`, `articles/brands` y `utils/header`       |
| 7    | `license/list`, `license.service.ts` y `login`                  |

Reglas:

- Tipar con interfaces explícitas; no usar `any`, `as unknown as`, `!` ni `@ts-ignore`.
- Si un arreglo toca comportamiento (por ejemplo `Moment` pasado al pipe `date`), escribir primero un test que reproduzca el fallo.
- No desactivar `strict` ni `strictTemplates` para cerrar errores.

## Fase 2: pruebas y CI

Cada dependencia nueva se propone antes de agregarla.

1. Runner de tests unitarios, con specs para servicios, guards, interceptors y componentes con lógica.
2. E2E con Playwright para login, ventas y facturación, reemplazando los escenarios que cubría Protractor.
3. Workflow de CI que ejecute lint, build de producción y tests en cada push.

## Fase 3: calidad y limpieza

1. Reducir los 1051 warnings de lint (`prefer-inject`, `prefer-standalone`, `prefer-on-push`, `eqeqeq`) y bajar `maxWarnings` en `angular.json`.
2. Auditar dependencias de terceros (`@amcharts/amcharts4`, `moment`, exportación de archivos) y `src/polyfills.ts`.
3. Migrar los `NgModule` a standalone de forma progresiva, una pantalla o dominio por vez.

## Criterios de aceptación

La migración se considera completa cuando:

- `npm run build-prd` finaliza sin errores.
- `npm run lint` pasa sin errores.
- Los tests unitarios y E2E pasan en CI.
- Los flujos de `MANUAL_REGRESSION_TESTS.md` pasan contra el backend local Dockerizado.
- `docker compose build web` y `docker compose up -d web` funcionan, con el front en `http://localhost:4007`.
- `npm ci` es reproducible con el lockfile versionado.

## Rollback

Si una subentrega rompe el build o un flujo crítico, revertir su commit y continuar desde el último estado verde. No avanzar con fallas conocidas en autenticación, ventas, facturación o exportaciones.
