import {createContext, ReactNode, useContext, useEffect, useState, useCallback, useRef} from "react";
import AppToast from "@/components/AppToast";
import {useLocation} from "react-router-dom";
import { useEventBus } from "@/contexts/EventBusContext";
import { NotificationPayload } from "@/hooks/useGlobalEvents";
import type {ConfirmModal as ConfirmModalType} from "@/types/components/common";
import ConfirmModal from "@/components/ConfirmModal";
import {AppContextProps, AppToast as AppToastType} from "@/types/contexts/app-context";

const AppContext = createContext<AppContextProps>({
    showToast : () => {},
    requireConfirmation : () => {},
    closeConfirmation : () => {}
});

const AppProvider = ({ children } : {children : ReactNode}) => {
    const { search } = useLocation();
    const { addEventListener, removeEventListener } = useEventBus();
    const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
    const [confirmModal, setConfirmModal] = useState<ConfirmModalType>({
        question : "",
        description : "",
        onConfirm : () => {}
    })

    const requireConfirmation = ({question, description, onConfirm}: ConfirmModalType) => {
        setConfirmModal({question, description, onConfirm});
        setShowConfirmModal(true);
    }

    const [toastData, setToastData] = useState<AppToastType>({
        type: "none",
        title: "",
        description : ""
    });

    const showToast = useCallback(({type, title, description} : AppToastType) => {
        setToastData({
            type : type,
            title : title,
            description : description,
        })
    }, []);

    // Usar refs para evitar dependencias que cambien
    const showToastRef = useRef(showToast);
    showToastRef.current = showToast;

    // Configurar listeners una sola vez
    useEffect(() => {
        const successListener = (event: string, data: NotificationPayload) => {
            showToastRef.current({
                type: "success",
                title: "Éxito",
                description: data.message
            });
        };

        const errorListener = (event: string, data: NotificationPayload) => {
            showToastRef.current({
                type: "error",
                title: "Error",
                description: data.message
            });
        };

        const infoListener = (event: string, data: NotificationPayload) => {
            showToastRef.current({
                type: "info",
                title: "Información",
                description: data.message
            });
        };

        addEventListener('notification:success', successListener);
        addEventListener('notification:error', errorListener);
        addEventListener('notification:info', infoListener);

        return () => {
            removeEventListener('notification:success', successListener);
            removeEventListener('notification:error', errorListener);
            removeEventListener('notification:info', infoListener);
        };
    }, []); // Dependencias vacías

    const closeConfirmation = () => {
        setShowConfirmModal(false);
        setConfirmModal({
            question : "",
            description : "",
            onConfirm : () => {}
        })
    }

    return  (
        <AppContext.Provider value={{
            showToast,
            requireConfirmation,
            closeConfirmation
        }}>
            <AppToast toastData={toastData} setToastData={setToastData} />
            <ConfirmModal
                show={showConfirmModal}
                setShow={setShowConfirmModal}
                data={confirmModal}
            />
            {children}
        </AppContext.Provider>
    );
}

const useApp = () => {
    return useContext(AppContext);
}

export {AppContext, AppProvider, useApp};