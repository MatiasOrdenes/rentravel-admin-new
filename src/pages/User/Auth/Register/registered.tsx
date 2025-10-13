import { Check, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Registered() {
    const { t } = useTranslation("authentication");

    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] text-center px-4">
            {/* Icono animado de check verde */}
            <div className="mb-8 animate-pulse">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                    <Check className="w-12 h-12 text-white stroke-2" />
                </div>
            </div>

            {/* Título principal */}
            <div className="text-3xl font-bold text-gray-900 mb-4">
                ¡{t("registered")}!
            </div>

            {/* Subtítulo */}
            <div className="text-xl text-gray-700 mb-6">
                Registro completado exitosamente
            </div>

            {/* Mensaje descriptivo */}
            <div className="text-gray-600 mb-8 max-w-lg leading-relaxed">
                {t("registration-success-message") ||
                    "Tu cuenta ha sido creada correctamente. Ahora puedes iniciar sesión con las credenciales que acabas de registrar y comenzar a usar la plataforma."}
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    to="/login"
                    className="inline-flex items-center px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    {t("back-to-login") || "Iniciar Sesión"}
                </Link>
            </div>
        </div>
    );
}

export default Registered;