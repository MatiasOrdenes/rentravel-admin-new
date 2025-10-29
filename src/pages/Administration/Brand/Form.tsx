import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormTextarea from "@/components/Base/Form/FormTextarea";
import {UseFormReturn} from "react-hook-form";
import { BrandFormData } from '@/pages/Administration/Brand/useBrandForm';

type FormProps = {
    methods: UseFormReturn<BrandFormData>;
};

function Form({ methods }: FormProps) {
    const { register, formState: { errors } } = methods;

    return (
        <>
            <div>
                <FormLabel htmlFor="name">Nombre</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Nombre de la marca"
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="description">Descripción</FormLabel>
                <FormTextarea
                    {...register("description")}
                    id="description"
                    placeholder="Descripción de la marca (opcional)"
                    rows={3}
                    className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.description.message}
                    </div>
                )}
            </div>
        </>
    );
}

export default Form;
