import {useTranslation} from "react-i18next";
import {useApp} from "@/contexts/AppContext";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {useState} from "react";
import {useErrorAlert} from "@/components/Forms/ErrorAlert/useErrorAlert";
import {useSuccessAlert} from "@/components/Forms/SuccessAlert/useSuccessAlert";
import {registerAPI} from "@/services/Auth/userAPI";
import {useNavigate} from "react-router-dom";

export const useRegisterService = () => {
    const {t} = useTranslation("authentication");
    const {showToast} = useApp();
    const navigate = useNavigate();

    const {
        errorAlert,
        clearErrorAlert,
        showErrorAlert
    } = useErrorAlert();

    const {
        successAlert,
        clearSuccessAlert,
        showSuccessAlert
    } = useSuccessAlert();

    const [loading, setLoading] = useState<boolean>(false);

    const schema = yup
        .object({
            firstName: yup.string().required("first-name-required"),
            lastName: yup.string().required("last-name-required"),
            email: yup.string().required("email-required").email("email-valid"),
            password: yup
                .string()
                .required("password-required")
                .min(8, "password must be longer than or equal to 8 characters")
                .matches(/(?=.*[a-z])/, "La contraseña debe contener al menos una minúscula")
                .matches(/(?=.*[A-Z])/, "La contraseña debe contener al menos una mayúscula")
                .matches(/(?=.*\d)/, "La contraseña debe contener al menos un número"),
            confirmPassword: yup
                .string()
                .required("confirm-password-required")
                .test('passwords-match', 'passwords-must-match', function(value) {
                    return this.parent.password === value;
                }),
        })
        .required();

    const {
        register,
        trigger,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            firstName : '',
            lastName : '',
            email: '',
            password: '',
            confirmPassword: '',
        }
    });

    const handleRegister = async (userData : RegisterUser) => {
        await registerAPI(userData).then((_response) => {
            clearErrorAlert();
            showSuccessAlert(t("registered"));
            showToast({
                type : "success",
                title : t("registered")
            });
            // Redirigir a la página de registro exitoso (external)
            setTimeout(() => {
                navigate('/registered');
            }, 1000);
        }).catch(err => {
            clearSuccessAlert();
            showToast({
                type : "error",
                title : t("complete-form")
            })
            setLoading(false);
            showErrorAlert(err.response?.data?.message || t("error-occurred"));
        })
    }

    const onSubmit = async (event : React.ChangeEvent<HTMLFormElement>, type : UserType) => {
        event.preventDefault();
        const result = await trigger();

        if (! loading) {
            setLoading(true);
            if (!result) {
                showToast({
                    type: "error",
                    title : t('complete-form')
                })
                setLoading(false);
            } else {
                const userData : RegisterUser ={
                    firstName : event.target.firstName.value,
                    lastName : event.target.lastName.value,
                    email : event.target.email.value,
                    password : event.target.password.value,
                    type : type,
                }
                await handleRegister(userData).then(() => {
                    setLoading(false)
                });
            }
        }
    }

    return {
        t,
        onSubmit,
        errorAlert,
        successAlert,
        handleRegister,
        register,
        errors,
        loading
    };
}
