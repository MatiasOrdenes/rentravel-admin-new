import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import {UseFormReturn} from "react-hook-form";
import { VehicleTypeFormData } from './useVehicleTypeForm';

type FormProps = {
    methods: UseFormReturn<VehicleTypeFormData>;
};

const VEHICLE_TYPES = [
    "MINICAMPERS",
    "CARPA DE TECHO",
    "CASA RODANTE",
    "MOTORHOME"
];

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
                    placeholder="Ej: Camper Confort, Rodante Lujo"
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel>Tipo de Vehículo</FormLabel>
                <div className="space-y-2 mt-2">
                    {VEHICLE_TYPES.map((type) => (
                        <div key={type} className="flex items-center">
                            <input
                                {...register("vehicleType")}
                                type="radio"
                                id={type}
                                value={type}
                                className="w-4 h-4 text-primary border-gray-300 focus:ring-primary focus:ring-2 cursor-pointer"
                            />
                            <label 
                                htmlFor={type} 
                                className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                            >
                                {type}
                            </label>
                        </div>
                    ))}
                </div>
                {errors.vehicleType && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.vehicleType.message}
                    </div>
                )}
            </div>
        </>
    );
}

export default Form;
