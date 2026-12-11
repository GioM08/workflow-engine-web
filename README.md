# Workflow Engine Web

Interfaz en React para [Workflow Engine](https://github.com/SnakeGuitar/workflow-engine): inicio de sesión, lista de flujos, editor visual de nodos, historial de ejecuciones, eventos de prueba y servicios conectados. Incluye los campos de las acciones Check zone y Create order.

## Requisitos

- Node.js 24
- SDK de .NET 10 y Docker Desktop, para ejecutar el backend
- El repositorio `workflow-engine` clonado junto a esta carpeta, en la rama `main`

## Ejecutar

1. Abre Docker Desktop.
2. En una terminal, inicia la base de datos, el simulador y la API:

   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts/start-backend.ps1
   ```

3. En otra terminal, inicia la interfaz:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

4. Abre http://localhost:5173.

| Usuario | Contraseña | Rol |
|---|---|---|
| `editor` | `Editor-2026!` | Crea, edita y activa flujos |
| `reader` | `Reader-2026!` | Solo consulta |

Estas cuentas son solo para desarrollo local.

## Estructura

| Archivo | Qué hace |
|---|---|
| `src/App.tsx` | Decide qué pantalla mostrar según la sesión y la ruta |
| `src/api.ts` | Todas las llamadas al backend |
| `src/diagram.ts` | Convierte entre el diagrama del backend y el lienzo |
| `src/pages/` | Una pantalla por archivo |
| `src/components/` | Piezas que usan las pantallas |
| `src/styles/` | Colores y estilos |

## Despliegue

El backend incluye una copia de esta interfaz en `src/web` y la sirve desde la misma dirección. Está publicada en https://workflowengine.dev (máquina virtual de Azure con un túnel de Cloudflare); para desplegarla en Azure o en una Raspberry Pi, sigue `docs/es/deployment.md` de ese repositorio.
