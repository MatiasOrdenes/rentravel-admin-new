import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import {UseFormReturn} from "react-hook-form";
import { VehicleTypeFormData } from './useVehicleTypeForm';

type FormProps = {
    methods: UseFormReturn<VehicleTypeFormData>;
};

function Form({ methods }: FormProps) {
    const { register, formState: { errors } } = methods;

    return (
        <>
            <div>
                <FormLabel htmlFor="name">Nombre del Tipo de Vehículo</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Ej: Minicampers, Carpa de Techo, Casa Rodante"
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
