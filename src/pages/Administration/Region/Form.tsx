import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormSelect from "@/components/Base/Form/FormSelect";
import {UseFormReturn} from "react-hook-form";
import { RegionFormData } from './useRegionForm';
import { useEffect, useState } from "react";
import api from "@/utils/axios";

type FormProps = {
    methods: UseFormReturn<RegionFormData>;
    countryId?: number; // ID del país cuando viene desde navegación anidada
};

type Country = {
    id: number;
    name: string;
    isActive: boolean;
};

function Form({ methods, countryId }: FormProps) {
    const { register, formState: { errors }, watch, setValue } = methods;
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState(true);

    const countryValue = watch('countryId');
    const nameValue = watch('name');
    
    console.log('Region Form - errors:', errors);
    console.log('Region Form - countryId value:', countryValue, 'type:', typeof countryValue);
    console.log('Region Form - name value:', nameValue);
    console.log('Region Form - countryId from context:', countryId);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await api.get('/admin/countries?perPage=1000');
                const countries = response.data.items || [];
                setCountries(countries.filter((c: Country) => c.isActive));
            } catch (error) {
                console.error('Error al cargar países:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCountries();
    }, []);

    // Pre-seleccionar país si viene de navegación anidada
    useEffect(() => {
        if (countryId && !countryValue) {
            setValue('countryId', countryId);
        }
    }, [countryId, countryValue, setValue]);

    return (
        <>
            <div>
                <FormLabel htmlFor="countryId">País</FormLabel>
                <FormSelect
                    {...register("countryId", { valueAsNumber: true })}
                    id="countryId"
                    className={errors.countryId ? "border-red-500" : ""}
                    disabled={loading || !!countryId}
                >
                    <option value="">Seleccionar país</option>
                    {countries.map((country) => (
                        <option key={country.id} value={country.id}>
                            {country.name}
                        </option>
                    ))}
                </FormSelect>
                {errors.countryId && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.countryId.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="name">Nombre de la Región</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Ej: Región Metropolitana, Buenos Aires"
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