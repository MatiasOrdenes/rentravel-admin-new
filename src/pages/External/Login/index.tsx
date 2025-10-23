import { FormCheck, FormInput, FormLabel } from "@/components/Base/Form";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import SuccessAlert from "@/components/Forms/SuccessAlert";
import {useLoginService} from "@/pages/External/Login/useLoginService";
import clsx from "clsx";
import SubmitButton from "@/components/SubmitButton";

function Main() {
    const {
        t,
        errorAlert,
        successAlert,
        onSubmit,
        register,
        errors,
        loading
    } = useLoginService();

    return (
        <div className="w-full max-w-md mx-auto px-4">
            {/* Card del formulario */}
            <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 shadow-lg p-6">
                <div className="text-center mb-4">
                    <h1 className="text-xl font-semibold text-slate-800 mb-2">
                        {t("login")}
                    </h1>
                    <p className="text-xs text-slate-600">
                        Ingresa tus credenciales para acceder
                    </p>
                </div>

                <ErrorAlert data={errorAlert}/>
                <SuccessAlert data={successAlert}/>

                <form onSubmit={onSubmit} className="space-y-3">
                    <div>
                        <FormLabel
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-700 mb-1"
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
                                "block w-full px-3 py-2 border rounded-md shadow-sm text-sm",
                                "placeholder:text-slate-400",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                {
                                    "border-slate-300": !errors.email,
                                    "border-danger focus:ring-danger": errors.email
                                }
                            )}
                        />
                        {errors.email && (
                            <div className="mt-1 text-xs text-danger">
                                {typeof errors.email.message === "string" && t(errors.email.message)}
                            </div>
                        )}
                    </div>

                    <div>
                        <FormLabel
                            htmlFor="password"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            {t('password')}
                        </FormLabel>
                        <FormInput
                            {...register("password")}
                            type="password"
                            name="password"
                            id="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className={clsx(
                                "block w-full px-3 py-2 border rounded-md shadow-sm text-sm",
                                "placeholder:text-slate-400",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                {
                                    "border-slate-300": !errors.password,
                                    "border-danger focus:ring-danger": errors.password
                                }
                            )}
                        />
                        {errors.password && (
                            <div className="mt-1 text-xs text-danger">
                                {typeof errors.password.message === "string" && t(errors.password.message)}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center">
                            <FormCheck.Input
                                {...register('rememberMe')}
                                id="remember-me"
                                type="checkbox"
                                className="mr-2 border"
                            />
                            <label
                                className="cursor-pointer select-none text-slate-600"
                                htmlFor="remember-me"
                            >
                                {t('remember-me')}
                            </label>
                        </div>
                        <a href="/forgot-password" className="text-primary hover:underline">
                            {t('forgot-password')}
                        </a>
                    </div>

                    <SubmitButton 
                        loading={loading} 
                        text={t('login')}
                    />
                </form>
            </div>

            {/* Link para registrarse */}
            <div className="text-center mt-4">
                <a
                    href="/register"
                    className="inline-block px-4 py-1.5 bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white rounded-md shadow-sm text-xs font-medium transition-colors"
                >
                    {t('no-account')} {t('register')}
                </a>
            </div>
        </div>
    );
}

export default Main;
