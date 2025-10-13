import {ConfirmModal} from "@/types/components/common";

interface AppContextProps {
    showToast : (toast : AppToast) => void;
    requireConfirmation: (confirmation : ConfirmModal) => void;
    closeConfirmation: () => void;
}

type ToastType = 'success' | 'error' | 'info' | 'warning' | 'none';

type AppToast = {
    type : ToastType,
    title : string,
    description? : string
}
