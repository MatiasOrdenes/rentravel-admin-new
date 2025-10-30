import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import {UseFormReturn} from "react-hook-form";
import { CountryFormData } from './useCountryForm';

type FormProps = {
    methods: UseFormReturn<CountryFormData>;
};

function Form({ methods }: FormProps) {
    const { register, formState: { errors } } = methods;

    return (
        <>
            <div>
                <FormLabel htmlFor="name">Nombre del País</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Ej: Chile, Argentina, Perú"
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </div>
                )}
            </div>
        </>
    );
}

export default Form;
