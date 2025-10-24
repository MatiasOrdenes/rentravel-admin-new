import {FormInput, FormLabel} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import {useResetPasswordService} from "@/pages/User/Auth/ResetPassword/useResetPasswordService";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import SuccessAlert from "@/components/Forms/SuccessAlert";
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
        reminderStatus,
        handleNavigate
    } = useResetPasswordService();
    
    return (
        <div className="w-full max-w-md mx-auto px-4">
            {/* Card del formulario - estilo GitHub */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8">
                {!reminderStatus ? (
                    <>
                        <div className="text-center mb-6">
                            <h1 className="text-2xl font-semibold text-slate-800 mb-2">
                                {t("reset-password")}
                            </h1>
                            <p className="text-sm text-slate-600">
                                Ingresa tu nueva contraseña
                            </p>
                        </div>

                        <ErrorAlert data={errorAlert}/>
                        <SuccessAlert data={successAlert}/>

                        <form onSubmit={onSubmit} className="space-y-4">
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

                            <div>
                                <FormLabel
                                    htmlFor="password"
                                    className="block text-sm font-medium text-slate-700 mb-2"
                                >
                                    {t('password')}
                                </FormLabel>
                                <FormInput
                                    {...register('password')}
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="••••••••"
                                    autoComplete="new-password"
                                    className={clsx(
                                        "block w-full px-3 py-2 border rounded-md shadow-sm",
                                        "placeholder:text-slate-400",
                                        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                        {
                                            "border-slate-300": !errors.password,
                                            "border-danger focus:ring-danger": errors.password
                                        }
                                    )}
                                />
                                {errors.password && (
                                    <div className="mt-2 text-sm text-danger">
                                        {typeof errors.password.message === "string" && t(errors.password.message)}
                                    </div>
                                )}
                            </div>

                            <div>
                                <FormLabel
                                    htmlFor="passwordConfirmation"
                                    className="block text-sm font-medium text-slate-700 mb-2"
                                >
                                    {t('password-confirmation')}
                                </FormLabel>
                                <FormInput
                                    {...register('passwordConfirmation')}
                                    type="password"
                                    name="passwordConfirmation"
                                    id="passwordConfirmation"
                                    placeholder="••••••••"
                                    autoComplete="new-password"
                                    className={clsx(
                                        "block w-full px-3 py-2 border rounded-md shadow-sm",
                                        "placeholder:text-slate-400",
                                        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                        {
                                            "border-slate-300": !errors.passwordConfirmation,
                                            "border-danger focus:ring-danger": errors.passwordConfirmation
                                        }
                                    )}
                                />
                                {errors.passwordConfirmation && (
                                    <div className="mt-2 text-sm text-danger">
                                        {typeof errors.passwordConfirmation.message === "string" && t(errors.passwordConfirmation.message)}
                                    </div>
                                )}
                            </div>

                            <SubmitButton 
                                loading={loading} 
                                text={t('reset-my-password')}
                            />
                        </form>
                    </>
                ) : (
                    <>
                        <div className="text-center mb-6">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-2">
                                ¡Contraseña actualizada!
                            </h3>
                            <p className="text-sm text-slate-600 mb-6">
                                Tu contraseña ha sido actualizada correctamente
                            </p>
                        </div>
                        <Button
                            variant="primary"
                            rounded
                            onClick={handleNavigate}
                            type="button"
                            className="w-full"
                        >
                            {t('back-to-login')}
                        </Button>
                    </>
                )}
            </div>

            {/* Link para volver al login */}
            {!reminderStatus && (
                <div className="text-center mt-6">
                    <button
                        onClick={handleNavigate}
                        className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white rounded-md shadow-sm text-sm font-medium transition-colors"
                    >
                        ← {t('back-to-login')}
                    </button>
                </div>
            )}
        </div>
    );
}

export default Main;