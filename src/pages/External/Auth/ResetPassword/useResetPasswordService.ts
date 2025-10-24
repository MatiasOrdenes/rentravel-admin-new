import * as yup from "yup";
import {useTranslation} from "react-i18next";
import {useApp} from "@/contexts/AppContext";
import {useErrorAlert} from "@/components/Forms/ErrorAlert/useErrorAlert";
import {useSuccessAlert} from "@/components/Forms/SuccessAlert/useSuccessAlert";
import {ChangeEvent, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import {resetPasswordAPI, verifyResetTokenAPI} from "@/services/Auth/userAPI";
import {useLocation, useNavigate} from "react-router-dom";

export const useResetPasswordService = () => {
    const {t} = useTranslation("authentication");
    const {showToast} = useApp();
    const location = useLocation();
    const urlParams = new URLSearchParams(location.search);
    const [userEmail, setUserEmail] = useState<string>("");
    const token = urlParams.get("token") ?? '';
    const [isValidToken, setIsValidToken] = useState<boolean>(false);
    const [isTokenVerified, setIsTokenVerified] = useState<boolean>(false);

    const navigate = useNavigate();
    const [reminderStatus, setReminderStatus] = useState<boolean>(false);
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

    const schema = yup.object({
        password : yup.string().required("password-required").min(6),
        passwordConfirmation : yup.string()
            .test('passwords-match', 'passwords-must-match', function (value) {
                return this.parent.password === value;
            }),
    }).required();

    useEffect(() => {
        const verifyToken = async () => {
            if (token === '') {
                showToast({
                    type: "error",
                    title: t("missing-token")
                });
                showErrorAlert(t("missing-token-in-request"));
                setIsValidToken(false);
            } else {
                try {
                    setLoading(true);
                    const response = await verifyResetTokenAPI(token);
                    // Asumimos que la API devuelve el email asociado al token
                    if (response && response.data.email) {
                        setUserEmail(response.data.email);
                        setIsValidToken(true);
                    }
                } catch (error) {
                    showToast({
                        type: "error",
                        title: t("invalid-token")
                    });
                    showErrorAlert(t("invalid-or-expired-token"));
                    setIsValidToken(false);
                } finally {
                    setIsTokenVerified(true);
                    setLoading(false);
                }
            }
        };

        verifyToken();
    }, [token]);


    const handlePasswordReset = async (formData : ResetPasswordData) => {
        clearSuccessAlert();
        clearErrorAlert();
        if (formData.token === '') {
            showToast({
                type: "error",
                title : t("missing-token")
            })
            showErrorAlert(t("missing-token-in-request"));
        } else {
            await resetPasswordAPI(formData).then(() => {
                showToast({
                    type: "success",
                    title : t('password-reset-successful')
                })
                showSuccessAlert(userEmail + t("password-reset-successful"))
            }).catch(err => {
                showToast({
                    type: "error",
                    title : t("complete-form")
                })
                showErrorAlert(err.response?.data?.message || t("error-occurred"));
            });
        }
    }

    const onSubmit = async (event : ChangeEvent<HTMLFormElement>) => {
        event.preventDefault();
        const result = await trigger();

        if (!loading) {
            setLoading(true);
            if (!result) {
                setLoading(false);
                showToast({
                    type: "error",
                    title : t("complete-form")
                })
            } else {
                if (userEmail !== "") {
                    const formData : ResetPasswordData = {
                        email : userEmail,
                        password : event.target.password.value,
                        token : token
                    }
                    await handlePasswordReset(formData).then(() => {
                        setLoading(false);
                        setReminderStatus(true);
                    })
                }
            }
        }
    }

    //inicializar el objeto de formulario
    const {
        register,
        trigger,
        formState : {errors},
    } = useForm({
        mode : "onChange",
        resolver : yupResolver(schema),
    });

    const handleNavigate = () => {
        navigate("/login", {replace : true});
    }

    return {
        t,
        errorAlert,
        successAlert,
        register,
        errors,
        loading,
        onSubmit,
        reminderStatus,
        handleNavigate,
        token,
        isValidToken,
        isTokenVerified
    };
}
