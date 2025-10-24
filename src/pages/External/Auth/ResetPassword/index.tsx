import {FormInput, FormLabel} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import {useResetPasswordService} from "@/pages/External/Auth/ResetPassword/useResetPasswordService";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import SuccessAlert from "@/components/Forms/SuccessAlert";
import clsx from "clsx";
import SubmitButton from "@/components/SubmitButton";
import Lucide from "@/components/Base/Lucide";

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
        handleNavigate,
        isValidToken,
        isTokenVerified,
    } = useResetPasswordService();

    // Si todavía estamos verificando el token, mostrar un indicador de carga
    if (!isTokenVerified) {
        return (
            <div className="w-full max-w-md mx-auto px-4">
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                    <h2 className="text-xl font-medium text-slate-700">
                        {t('verifying-token')}
                    </h2>
                    <p className="text-slate-500 mt-2">
                        {t('please-wait')}
                    </p>
                </div>
            </div>
        );
    }

    // Si el token no es válido, mostrar un mensaje de error
    if (!isValidToken && isTokenVerified) {
        return (
            <div className="w-full max-w-md mx-auto px-4">
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                        <Lucide icon="TriangleAlert" className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">
                        {t('invalid-token')}
                    </h3>
                    <p className="text-sm text-slate-600 mb-6">
                        {t('invalid-or-expired-token-description')}
                    </p>
                    <Button
                        variant="primary"
                        rounded
                        onClick={handleNavigate}
                        type="button"
                        className="w-full"
                    >
                        {t('back-to-login')}
                    </Button>
                </div>
            </div>
        );
    }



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
                                {t("reset-password-description")}
                            </p>
                        </div>

                        <ErrorAlert data={errorAlert}/>
                        <SuccessAlert data={successAlert}/>

                        <form onSubmit={onSubmit} className="space-y-4">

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