import React, { createContext, useContext, useRef, ReactNode } from 'react';

// Tipos para el EventBus - más flexibles
export type EventListener<T = any> = (event: string, entity: T) => void;

export type EventBusContextProps = {
    addEventListener: <T = any>(event: string, listener: EventListener<T>) => () => void; // Retornar función de cleanup
    removeEventListener: <T = any>(event: string, listener: EventListener<T>) => void;
    dispatchEvent: <T = any>(event: string, entity: T) => void;
    dispatchEventWithoutEntity: (event: string) => void;
};

const EventBusContext = createContext<EventBusContextProps>({
    addEventListener: () => () => {}, // Retornar función vacía por defecto
    removeEventListener: () => {},
    dispatchEvent: () => {},
    dispatchEventWithoutEntity: () => {},
});

const EventBusProvider = ({ children }: { children: ReactNode }) => {
    const listenersRef = useRef<Map<string, EventListener[]>>(new Map());

    const addEventListener = <T = any>(
        event: string,
        listener: EventListener<T>
    ): (() => void) => { // Especificar tipo de retorno explícitamente
        const listeners = listenersRef.current;
        if (!listeners.has(event)) {
            listeners.set(event, []);
        }
        listeners.get(event)!.push(listener as EventListener);

        // Retornar función de cleanup
        return () => {
            removeEventListener(event, listener);
        };
    };

    const removeEventListener = <T = any>(
        event: string,
        listener: EventListener<T>
    ) => {
        const listeners = listenersRef.current;
        const eventListeners = listeners.get(event);
        if (eventListeners) {
            const index = eventListeners.indexOf(listener as EventListener);
            if (index > -1) {
                eventListeners.splice(index, 1);
            }
        }
    };

    const dispatchEvent = <T = any>(event: string, entity: T) => {
        const listeners = listenersRef.current;
        const eventListeners = listeners.get(event);
        if (eventListeners) {
            eventListeners.forEach(listener => {
                try {
                    listener(event, entity);
                } catch (error) {
                    console.error(`Error en event listener para ${event}:`, error);
                }
            });
        }
    };

    const dispatchEventWithoutEntity = (event: string) => {
        const listeners = listenersRef.current;
        const eventListeners = listeners.get(event);
        if (eventListeners) {
            eventListeners.forEach(listener => {
                try {
                    listener(event, {});
                } catch (error) {
                    console.error(`Error en event listener para ${event}:`, error);
                }
            });
        }
    };

    return (
        <EventBusContext.Provider value={{
            addEventListener,
            removeEventListener,
            dispatchEvent,
            dispatchEventWithoutEntity
        }}>
            {children}
        </EventBusContext.Provider>
    );
};

const useEventBus = () => {
    return useContext(EventBusContext);
};

export { EventBusContext, EventBusProvider, useEventBus };