import { FormInput, FormLabel } from "@/components/Base/Form";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import SuccessAlert from "@/components/Forms/SuccessAlert";
import {useRegisterService} from "./useRegisterService";
import clsx from "clsx";
import SubmitButton from "@/components/SubmitButton";
import {useState} from "react";

function Main() {
    const {
        t,
        errorAlert,
        successAlert,
        onSubmit,
        register,
        errors,
        loading
    } = useRegisterService();

    const [selectedUserType, setSelectedUserType] = useState<UserType>(null);
    const [userTypeError, setUserTypeError] = useState<string>("");

    const handleUserTypeSelection = (type: "associate" | "client") => {
        setSelectedUserType(type);
        setUserTypeError("");
    };

    const handleFormSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
        if (!selectedUserType) {
            setUserTypeError("Debe seleccionar un tipo de usuario");
            e.preventDefault();
            return;
        }
        onSubmit(e, selectedUserType);
    };

    return (
        <div className="w-full max-w-md mx-auto px-4">
            {/* Card del formulario */}
            <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 shadow-lg p-6">
                <div className="text-center mb-4">
                    <h1 className="text-xl font-semibold text-slate-800 mb-2">
                        {t("register")}
                    </h1>
                    <p className="text-xs text-slate-600">
                        Crea tu cuenta para empezar
                    </p>
                </div>

                <ErrorAlert data={errorAlert}/>
                <SuccessAlert data={successAlert}/>

                <form onSubmit={handleFormSubmit} className="space-y-3">
                    {/* Selector de tipo de usuario */}
                    <div className="grid grid-cols-2 gap-3">
                        <div
                            className={clsx(
                                "border-2 rounded-md text-center py-3 cursor-pointer transition-all duration-200 text-sm",
                                {
                                    "bg-primary text-white border-primary": selectedUserType === "associate",
                                    "border-slate-300 hover:border-primary": selectedUserType !== "associate"
                                }
                            )}
                            onClick={() => handleUserTypeSelection("associate")}
                        >
                            Asociado
                        </div>
                        <div
                            className={clsx(
                                "border-2 rounded-md text-center py-3 cursor-pointer transition-all duration-200 text-sm",
                                {
                                    "bg-primary text-white border-primary": selectedUserType === "client",
                                    "border-slate-300 hover:border-primary": selectedUserType !== "client"
                                }
                            )}
                            onClick={() => handleUserTypeSelection("client")}
                        >
                            Cliente
                        </div>
                    </div>
                    {userTypeError && (
                        <div className="text-xs text-danger">
                            {userTypeError}
                        </div>
                    )}

                    {/* Nombre */}
                    <div>
                        <FormLabel
                            htmlFor="firstName"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            {t('first-name')}
                        </FormLabel>
                        <FormInput
                            {...register('firstName')}
                            type="text"
                            name="firstName"
                            id="firstName"
                            placeholder="Tu nombre"
                            className={clsx(
                                "block w-full px-3 py-2 border rounded-md shadow-sm text-sm",
                                "placeholder:text-slate-400",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                {
                                    "border-slate-300": !errors.firstName,
                                    "border-danger focus:ring-danger": errors.firstName
                                }
                            )}
                        />
                        {errors.firstName && (
                            <div className="mt-1 text-xs text-danger">
                                {typeof errors.firstName.message === "string" && t(errors.firstName.message)}
                            </div>
                        )}
                    </div>

                    {/* Apellido */}
                    <div>
                        <FormLabel
                            htmlFor="lastName"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            {t('last-name')}
                        </FormLabel>
                        <FormInput
                            {...register('lastName')}
                            type="text"
                            name="lastName"
                            id="lastName"
                            placeholder="Tu apellido"
                            className={clsx(
                                "block w-full px-3 py-2 border rounded-md shadow-sm text-sm",
                                "placeholder:text-slate-400",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                {
                                    "border-slate-300": !errors.lastName,
                                    "border-danger focus:ring-danger": errors.lastName
                                }
                            )}
                        />
                        {errors.lastName && (
                            <div className="mt-1 text-xs text-danger">
                                {typeof errors.lastName.message === "string" && t(errors.lastName.message)}
                            </div>
                        )}
                    </div>

                    {/* Email */}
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

                    {/* Password */}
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
                            autoComplete="new-password"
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

                    {/* Confirm Password */}
                    <div>
                        <FormLabel
                            htmlFor="confirmPassword"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            {t('confirmPassword')}
                        </FormLabel>
                        <FormInput
                            {...register("confirmPassword")}
                            type="password"
                            name="confirmPassword"
                            id="confirmPassword"
                            placeholder="••••••••"
                            className={clsx(
                                "block w-full px-3 py-2 border rounded-md shadow-sm text-sm",
                                "placeholder:text-slate-400",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                                {
                                    "border-slate-300": !errors.confirmPassword,
                                    "border-danger focus:ring-danger": errors.confirmPassword
                                }
                            )}
                        />
                        {errors.confirmPassword && (
                            <div className="mt-1 text-xs text-danger">
                                {typeof errors.confirmPassword.message === "string" && t(errors.confirmPassword.message)}
                            </div>
                        )}
                    </div>

                    <SubmitButton 
                        loading={loading} 
                        text={t('register')}
                    />
                </form>
            </div>

            {/* Link para login */}
            <div className="text-center mt-4">
                <a
                    href="/login"
                    className="inline-block px-4 py-1.5 bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white rounded-md shadow-sm text-xs font-medium transition-colors"
                >
                    {t('already-have-account')} {t('login')}
                </a>
            </div>
        </div>
    );
}

export default Main;
