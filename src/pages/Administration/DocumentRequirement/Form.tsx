import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormCheck from "@/components/Base/Form/FormCheck";
import {UseFormReturn} from "react-hook-form";
import { DocumentRequirementFormData } from './useDocumentRequirementForm';

type FormProps = {
    methods: UseFormReturn<DocumentRequirementFormData>;
};

function Form({ methods }: FormProps) {
    const { register, formState: { errors } } = methods;

    return (
        <>
            <div>
                <FormLabel htmlFor="applicableTo">Aplicable a</FormLabel>
                <FormInput
                    {...register("applicableTo")}
                    id="applicableTo"
                    type="text"
                    placeholder="Ej: Conductor, Vehículo, Pasajero"
                    className={errors.applicableTo ? "border-red-500" : ""}
                />
                {errors.applicableTo && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.applicableTo.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="name">Nombre del Documento</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Ej: Licencia de conducir, Cédula de identidad"
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormCheck>
                    <FormCheck.Input
                        {...register("required")}
                        id="required"
                        type="checkbox"
                    />
                    <FormCheck.Label htmlFor="required">
                        Es obligatorio
                    </FormCheck.Label>
                </FormCheck>
                {errors.required && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.required.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormCheck>
                    <FormCheck.Input
                        {...register("active")}
                        id="active"
                        type="checkbox"
                    />
                    <FormCheck.Label htmlFor="active">
                        Activo
                    </FormCheck.Label>
                </FormCheck>
                {errors.active && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.active.message}
                    </div>
                )}
            </div>
        </>
    );
}

export default Form;
