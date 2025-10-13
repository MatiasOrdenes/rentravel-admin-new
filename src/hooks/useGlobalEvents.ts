
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useEventBus, EventListener } from '@/contexts/EventBusContext';

export type CrudEventTypes =
    | 'crud:created'
    | 'crud:updated'
    | 'crud:deleted'
    | 'crud:selected'
    | 'crud:form:open'
    | 'crud:form:close'
    | 'crud:refresh'
    | 'notification:success'
    | 'notification:error'
    | 'notification:info';

// Tipo específico para eventos de notificación
export type NotificationPayload = {
    message: string;
};

interface UseGlobalEventsOptions {
    eventPrefix?: string;
}

export const useGlobalEvents = <T extends Record<string, any>>(
    options: UseGlobalEventsOptions = {}
) => {
    const { addEventListener, removeEventListener, dispatchEvent, dispatchEventWithoutEntity } = useEventBus();
    const { eventPrefix = '' } = options;

    // Usar ref para mantener referencias estables
    const listenersRef = useRef<Map<string, EventListener<any>>>(new Map());

    // Crear nombres de eventos de forma estable
    const createEventName = useCallback((event: string) => {
        return eventPrefix ? `${eventPrefix}:${event}` : event;
    }, [eventPrefix]);

    // Función optimizada para subscribirse a eventos
    const on = useCallback((
        event: string,
        listener: EventListener<any> // Cambiar a any para mayor flexibilidad
    ) => {
        const stableListener = listenersRef.current.get(event) || listener;

        // Solo agregar si no existe ya
        if (!listenersRef.current.has(event)) {
            listenersRef.current.set(event, stableListener);
            addEventListener(event, stableListener);
        }

        return () => {
            const storedListener = listenersRef.current.get(event);
            if (storedListener) {
                removeEventListener(event, storedListener);
                listenersRef.current.delete(event);
            }
        };
    }, [addEventListener, removeEventListener]);

    // Funciones de emit estables - versión genérica
    const emit = useCallback(<E extends Record<string, any>>(event: string, entity: E) => {
        dispatchEvent(event, entity);
    }, [dispatchEvent]);

    // Función específica para emitir eventos de entidades CRUD
    const emitEntity = useCallback((event: string, entity: T) => {
        dispatchEvent(event, entity);
    }, [dispatchEvent]);

    // Función específica para emitir notificaciones
    const emitNotification = useCallback((event: string, payload: NotificationPayload) => {
        dispatchEvent(event, payload);
    }, [dispatchEvent]);

    const emitSimple = useCallback((event: string) => {
        dispatchEventWithoutEntity(event);
    }, [dispatchEventWithoutEntity]);

    // Métodos específicos para CRUD memoizados
    const crud = useMemo(() => ({
        created: (entity: T) => emitEntity('crud:created', entity),
        updated: (entity: T) => emitEntity('crud:updated', entity),
        deleted: (entity: T) => emitEntity('crud:deleted', entity),
        selected: (entity: T) => emitEntity('crud:selected', entity),
        formOpen: (entity?: T) => entity ? emitEntity('crud:form:open', entity) : emitSimple('crud:form:open'),
        formClose: () => emitSimple('crud:form:close'),
        refresh: () => emitSimple('crud:refresh'),
    }), [emitEntity, emitSimple]);

    // Métodos para notificaciones que usan el tipo específico
    const notify = useMemo(() => ({
        success: (message: string) => emitNotification('notification:success', { message }),
        error: (message: string) => emitNotification('notification:error', { message }),
        info: (message: string) => emitNotification('notification:info', { message }),
    }), [emitNotification]);

    return {
        on,
        emit,
        emitEntity,
        emitNotification,
        emitSimple,
        crud,
        notify
    };
};