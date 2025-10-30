import Slideover from "@/components/Base/Headless/Slideover";
import Lucide from "@/components/Base/Lucide";
import {useTranslation} from "react-i18next";
import {ReactNode, useEffect} from "react";
import Button from "@/components/Base/Button";
import {useForm, UseFormReturn, FieldValues, UseFormProps} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";

type SlideOverFormProps<T extends FieldValues> = {
    show: boolean;
    setShow: (val: boolean) => void;
    entity: T | null;
    formType: "create" | "edit";
    children: (methods: UseFormReturn<T>) => ReactNode;
    validationSchema?: yup.ObjectSchema<any>;
    onSubmit: (data: T) => Promise<void>;
    isLoading?: boolean;
    formOptions?: UseFormProps<T>;
}

function SlideOverForm<T extends FieldValues>({
                                                  show,
                                                  setShow,
                                                  entity = null,
                                                  formType = "create",
                                                  children,
                                                  validationSchema,
                                                  onSubmit,
                                                  isLoading = false,
                                                  formOptions = {}
                                              }: SlideOverFormProps<T>) {
    const {t} = useTranslation();

    const defaultFormOptions: UseFormProps<T> = {
        mode: "onSubmit",
        reValidateMode: "onChange",
        resolver: validationSchema ? yupResolver(validationSchema) : undefined,
        ...formOptions
    };

    const methods = useForm<T>(defaultFormOptions);
    const { handleSubmit, reset, formState: { isValid, errors } } = methods;

    // Reset form when entity changes or modal opens
    useEffect(() => {
        if (show) {
            if (formType === "edit" && entity) {
                // Ensure password is empty when opening edit form to avoid autofill/placeholder dots
                // Cast to any to allow adding password property safely
                reset({ ...(entity as any), password: '' } as T);
            } else {
                reset(undefined as any);
            }
        }
    }, [show, entity, formType, reset]);

    const handleFormSubmit = async (data: T) => {
        try {
            await onSubmit(data);
            setShow(false);
        } catch (error) {
            // Error handling is delegated to the parent component
            console.error('Form submission error:', error);
        }
    };

    const handleCancel = () => {
        setShow(false);
        reset(undefined as any);
    };

    return (
        <>
            <Slideover size="md" open={show} onClose={handleCancel}>
                <Slideover.Panel className="flex flex-col h-full">
                    <Slideover.Title className="p-5 flex-shrink-0">
                        <h2 className="mr-auto text-base font-medium flex">
                            <Lucide icon="Columns3Cog" className="w-5 h-5 mr-2" />
                            {(formType === "create" ? t("create") : t("edit"))}
                        </h2>
                    </Slideover.Title>

                    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col flex-1">
                        <Slideover.Description className="flex-1 overflow-y-auto p-5">
                            {children(methods)}
                        </Slideover.Description>

                        <Slideover.Footer className="p-5 flex justify-end flex-shrink-0 border-t">
                            <Button
                                variant="outline-secondary"
                                type="button"
                                onClick={handleCancel}
                                className="w-20 mr-1"
                                disabled={isLoading}
                            >
                                {t("cancel")}
                            </Button>
                            <Button
                                variant="primary"
                                type="submit"
                                className="w-20"
                                disabled={isLoading}
                            >
                                {t("save")}
                            </Button>
                        </Slideover.Footer>
                    </form>
                </Slideover.Panel>
            </Slideover>
        </>
    );
}

export default SlideOverForm;