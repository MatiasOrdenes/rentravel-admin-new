# Vista de Administración de Solicitudes de Vehículos

## Descripción

Vista de administración para gestionar las solicitudes de vehículos recibidas. Permite a los administradores aprobar o rechazar solicitudes de manera individual.

## Ubicación

- **Ruta**: `/admin/vehicle-requests`
- **Componente**: `src/pages/Administration/VehicleRequest/`

## Funcionalidades Implementadas

### 1. Listado de Solicitudes
- Muestra todas las solicitudes de vehículos en formato tabla
- Columnas visibles:
  - ID de solicitud
  - Usuario solicitante (o "Anónimo" si no hay usuario)
  - Vehículo solicitado (nombre y patente)
  - Fecha de inicio
  - Fecha de fin
  - Estado de garantía (Aceptada/No Aceptada)
  - Estado de aprobación (Pendiente/Aprobada/Rechazada)
  - Fecha de solicitud

### 2. Acciones Disponibles

#### Aprobar Solicitud
- Botón con icono de check verde
- Solo disponible para solicitudes en estado "Pendiente"
- Muestra confirmación antes de ejecutar
- **Nota**: Solo implementado en frontend, no funcional

#### Rechazar Solicitud
- Botón con icono de X rojo
- Solo disponible para solicitudes en estado "Pendiente"
- Abre modal de confirmación con opción de agregar motivo de rechazo
- **Nota**: Solo implementado en frontend, no funcional

### 3. Modal de Rechazo
Características del modal:
- Muestra información de la solicitud
- Campo de texto opcional para ingresar motivo del rechazo
- Botones de Cancelar y Rechazar

## Archivos Creados

```
src/pages/Administration/VehicleRequest/
├── index.tsx                         # Componente principal
├── useVehicleRequestService.tsx      # Hook con lógica de servicio
└── RejectModal.tsx                   # Modal de confirmación de rechazo
```

## Tipos TypeScript

Se agregó la interfaz `VehicleRequest` en `src/types/entities.d.ts`:

```typescript
export interface VehicleRequest {
    id: number;
    userId: number | null;
    vehicleId: number;
    startDate: string;
    endDate: string;
    acceptWarranty: boolean;
    approved: boolean | null; // null = pendiente, true = aprobada, false = rechazada
    approvedAt: string | null;
    approvedBy: number | null;
    createdAt: string;
    updatedAt: string;
    // Relations
    user?: User | null;
    vehicle?: Vehicle;
    approver?: User | null;
}
```

## Traducciones

Se agregaron traducciones en `src/locales/es/entities.json`:
- Título de la entidad
- Nombres de columnas
- Labels de estados

## Rutas

- Ruta agregada en `src/router/index.tsx`
- Menú agregado en `src/pages/Administration/index.tsx`

## Endpoints del Backend (esperados)

```
GET    /admin/vehicle-requests           # Listar todas las solicitudes
GET    /admin/vehicle-requests/:id       # Obtener una solicitud
POST   /admin/vehicle-requests/:id/approve   # Aprobar solicitud
POST   /admin/vehicle-requests/:id/reject    # Rechazar solicitud
```

## Importante

⚠️ **Esta implementación es solo frontend y NO ES FUNCIONAL**

Los botones de aprobar y rechazar están implementados pero no están conectados al backend. Las llamadas a la API están preparadas pero necesitan que el backend esté implementado para funcionar correctamente.

## Próximos Pasos

Para hacer esta funcionalidad completamente operativa:

1. Implementar endpoints en el backend API
2. Verificar permisos y autenticación
3. Implementar lógica de negocio para aprobación/rechazo
4. Agregar validaciones adicionales según reglas de negocio
5. Implementar notificaciones al usuario cuando su solicitud sea aprobada/rechazada
