import {useTranslation} from "react-i18next";
import {useAuth} from "@/contexts/AuthContext";
import {useApp} from "@/contexts/AppContext";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {useState} from "react";
import {useErrorAlert} from "@/components/Forms/ErrorAlert/useErrorAlert";
import {useSuccessAlert} from "@/components/Forms/SuccessAlert/useSuccessAlert";
import {useNavigate} from "react-router-dom";

export const useLoginService = () => {
    const {t} = useTranslation("authentication");
    const {login} = useAuth();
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
            email: yup.string().required("email-required").email("email-valid"),
            password: yup.string().required("password-required").min(6),
            rememberMe : yup.boolean(),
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
            email: '',
            password: ''
        }
    });

    const handleLogin = async (credentials : UserCredentials) => {
        await login(credentials).then((response) => {
            clearErrorAlert();
            showSuccessAlert(t("login-successfully"));
            showToast({
                type : "success",
                title : t("login-successfully")
            });
            // Redirigir a la home page después del login exitoso (login externo)
            setTimeout(() => {
                navigate('/');
            }, 500);
        }).catch(err => {
            clearSuccessAlert();
            showToast({
                type : "error",
                title : t("complete-form")
            })
            showErrorAlert(err.response?.data?.message || t("error-occurred"));
        })
    }

    const onSubmit = async (event : React.ChangeEvent<HTMLFormElement>) => {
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
                const credentials : UserCredentials ={
                    email : event.target.email.value,
                    password : event.target.password.value,
                    rememberMe : event.target.rememberMe.checked
                }
                await handleLogin(credentials).then(() => {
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
        handleLogin,
        register,
        errors,
        loading
    };
}
