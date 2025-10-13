import { FormCheck, FormInput, FormLabel } from "@/components/Base/Form";
import ErrorAlert from "@/components/Forms/ErrorAlert";
import {useRegisterService} from "@/pages/User/Auth/Register/useRegisterService";
import clsx from "clsx";
import SubmitButton from "@/components/SubmitButton";
import {useState} from "react";


function Main() {
    const {
        t,
        errorAlert,
        onSubmit,
        register,
        errors,
        loading
    } = useRegisterService();

    const [selectedUserType, setSelectedUserType] = useState<UserType>(null);
    const [userTypeError, setUserTypeError] = useState<string>("");

    const handleUserTypeSelection = (type: "associate" | "client") => {
        setSelectedUserType(type);
        setUserTypeError(""); // Limpiar error al seleccionar
    };

    const handleFormSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
        // Validar que se haya seleccionado un tipo de usuario
        if (!selectedUserType) {
            setUserTypeError("Debe seleccionar un tipo de usuario");
            e.preventDefault();
            return;
        }

        // Continuar con el submit original
        onSubmit(e, selectedUserType);
    };


    return (
        <>
            <div className="text-2xl font-medium">{t("register")}</div>

            <ErrorAlert data={errorAlert}/>
            <form className="validate-form" onSubmit={handleFormSubmit
            }>
                <div className={"w-full grid grid-cols-2 gap-4 mt-2"}>
                    <div
                        className={clsx(
                            "w-full border-2 rounded-md text-center py-5 cursor-pointer transition-all duration-200",
                            {
                                "bg-primary text-white border-primary": selectedUserType === "associate",
                                "border-gray-300 hover:border-orange-700": selectedUserType !== "associate"
                            }
                        )}
                        onClick={() => handleUserTypeSelection("associate")}
                    >
                        Asociado
                    </div>
                    <div
                        className={clsx(
                            "w-full border-2 rounded-md text-center py-5 cursor-pointer transition-all duration-200",
                            {
                                "bg-primary text-white border-primary": selectedUserType === "client",
                                "border-gray-300 hover:border-orange-700": selectedUserType !== "client"
                            }
                        )}
                        onClick={() => handleUserTypeSelection("client")}
                    >
                        Cliente
                    </div>
                </div>
                {userTypeError && (
                    <div className="mt-2 text-danger text-sm">
                        {userTypeError}
                    </div>
                )}

                <div className="mt-6">
                    <FormLabel
                        htmlFor="firstName"
                    >{t('first-name')}*</FormLabel>

                    <FormInput
                        {...register('firstName')}
                        type="text"
                        name={'firstName'}
                        id={'firstName'}
                        placeholder="tu nombre"
                        className={clsx({
                            "block px-4 py-3.5 rounded-[0.6rem] border-slate-300/80" : true,
                            "border-danger" : errors.firstName
                        })}
                    />
                    {errors.firstName && (
                        <div className="mt-2 text-danger">
                            {
                                typeof errors.firstName.message === "string" &&
                                t(errors.firstName.message)
                            }
                        </div>
                    )}
                    <FormLabel
                        htmlFor="lastName" className={"mt-4"}
                    >{t('last-name')}*</FormLabel>

                    <FormInput
                        {...register('lastName')}
                        type="text"
                        name={'lastName'}
                        id={'lastName'}
                        placeholder="tu apellido"
                        className={clsx({
                            "block px-4 py-3.5 rounded-[0.6rem] border-slate-300/80" : true,
                            "border-danger" : errors.lastName
                        })}
                    />
                    {errors.lastName && (
                        <div className="mt-2 text-danger">
                            {
                                typeof errors.lastName.message === "string" &&
                                t(errors.lastName.message)
                            }
                        </div>
                    )}
                    <FormLabel
                        className={"mt-4"}
                        htmlFor="email"
                    >{t('email')}*</FormLabel>
                    <FormInput
                        {...register('email')}
                        type="text"
                        name={'email'}
                        id={'email'}
                        placeholder="your-email@email.com"
                        autoComplete={"email"}
                        className={clsx({
                            "block px-4 py-3.5 rounded-[0.6rem] border-slate-300/80" : true,
                            "border-danger" : errors.email
                        })}
                    />
                    {errors.email && (
                        <div className="mt-2 text-danger">
                            {
                                typeof errors.email.message === "string" &&
                                t(errors.email.message)
                            }
                        </div>
                    )}
                    <FormLabel
                        className="mt-4"
                        htmlFor={"password"}
                    >{t("password")}*</FormLabel>
                    <FormInput
                        {...register("password")}
                        type="password"
                        name={'password'}
                        id={'password'}
                        autoComplete={"current-password"}
                        className={clsx({
                            "block px-4 py-3.5 rounded-[0.6rem] border-slate-300/80" : true,
                            "border-danger" : errors.password
                        })}
                        placeholder="************"
                    />
                    {errors.password && (
                        <div className="mt-2 text-danger">
                            {
                                typeof errors.password.message === "string" &&
                                t(errors.password.message)
                            }
                        </div>
                    )}
                    <FormLabel
                        className="mt-4"
                        htmlFor={"confirmPassword"}
                    >{t("confirmPassword")}*</FormLabel>
                    <FormInput
                        {...register("confirmPassword")}
                        type="password"
                        name={'confirmPassword'}
                        id={'confirmPassword'}
                        className={clsx({
                            "block px-4 py-3.5 rounded-[0.6rem] border-slate-300/80" : true,
                            "border-danger" : errors.confirmPassword
                        })}
                        placeholder="************"
                    />
                    {errors.confirmPassword && (
                        <div className="mt-2 text-danger">
                            {
                                typeof errors.confirmPassword.message === "string" &&
                                t(errors.confirmPassword.message)
                            }
                        </div>
                    )}
                    <div className="mt-5 text-center xl:mt-8 xl:text-left">
                        <SubmitButton loading={loading} text={t('register')} />
                    </div>
                </div>
            </form>
        </>
    );
}

export default Main;
