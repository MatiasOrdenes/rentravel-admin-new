import {FormInput, FormLabel} from "@/components/Base/Form";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import SuccessAlert from "@/components/Forms/SuccessAlert";
import {useForgotPasswordService} from "@/pages/User/Auth/ForgotPassword/useForgotPasswordService";
import clsx from "clsx";
import SubmitButton from "@/components/SubmitButton";

function Main() {
    const {
        t,
        errorAlert,
        successAlert,
        register,
        errors,
        loading,
        onSubmit,
        handleNavigate,
        emailSent
    } = useForgotPasswordService()
    
    return (
        <div className="w-full max-w-md mx-auto px-4">
            {/* Card del formulario - estilo GitHub */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-semibold text-slate-800 mb-2">
                        {t("forgot-password")}
                    </h1>
                    <p className="text-sm text-slate-600">
                        Ingresa tu dirección de email y te enviaremos un enlace para restablecer tu contraseña.
                    </p>
                </div>

                <ErrorAlert data={errorAlert}/>
                <SuccessAlert data={successAlert}/>

                <form onSubmit={onSubmit} className="space-y-4">
                    {!emailSent && (
                        <>
                            <div>
                                <FormLabel
                                    htmlFor="email"
                                    className="block text-sm font-medium text-slate-700 mb-2"
                                >
                                    {t('email')}
                                </FormLabel>
                                <FormInput
                                    {...register('email')}
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="tu-email@ejemplo.com"
                                    autoComplete="email"
                                    className={clsx(
                                        "block w-full px-3 py-2 border rounded-md shadow-sm",
                                        "placeholder:text-slate-400",
                                        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                        {
                                            "border-slate-300": !errors.email,
                                            "border-danger focus:ring-danger": errors.email
                                        }
                                    )}
                                />
                                {errors.email && (
                                    <div className="mt-2 text-sm text-danger">
                                        {typeof errors.email.message === "string" && t(errors.email.message)}
                                    </div>
                                )}
                            </div>

                            <SubmitButton 
                                loading={loading} 
                                text={t('send-email')}
                            />
                        </>
                    )}
                </form>
            </div>

            {/* Link para volver al inicio */}
            <div className="text-center mt-6">
                <button
                    onClick={handleNavigate}
                    className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white rounded-md shadow-sm text-sm font-medium transition-colors"
                >
                    ← {t('back-to-login')}
                </button>
            </div>
        </div>
    );
}

export default Main;
