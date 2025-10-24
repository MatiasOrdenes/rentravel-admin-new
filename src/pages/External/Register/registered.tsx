import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function Registered() {
    const { t } = useTranslation("authentication");
    const navigate = useNavigate();

    return (
        <div className="w-full max-w-md mx-auto px-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 shadow-lg p-8 text-center">
                <div className="mb-6">
                    <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                        <svg 
                            className="w-8 h-8 text-success" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M5 13l4 4L19 7" 
                            />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-semibold text-slate-800 mb-2">
                        {t("registered")}
                    </h1>
                    <p className="text-sm text-slate-600">
                        Tu cuenta ha sido creada exitosamente
                    </p>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                    Ya puedes iniciar sesión con tu email y contraseña
                </p>

                <button
                    onClick={() => navigate('/login')}
                    className="w-full bg-primary text-white py-2.5 px-4 rounded-md hover:bg-primary/90 transition-colors font-medium text-sm"
                >
                    {t("login")}
                </button>
            </div>
        </div>
    );
}

export default Registered;
