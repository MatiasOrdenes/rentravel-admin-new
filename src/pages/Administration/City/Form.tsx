import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormSelect from "@/components/Base/Form/FormSelect";
import {UseFormReturn} from "react-hook-form";
import { CityFormData } from './useCityForm';
import { useEffect, useState } from "react";
import api from "@/utils/axios";

type FormProps = {
    methods: UseFormReturn<CityFormData>;
    regionId?: number; // ID de la región cuando viene desde navegación anidada
};

type Country = {
    id: number;
    name: string;
    isActive: boolean;
};

type Region = {
    id: number;
    name: string;
    countryId: number;
    isActive: boolean;
};

function Form({ methods, regionId }: FormProps) {
    const { register, watch, formState: { errors }, setValue, getValues } = methods;
    const [countries, setCountries] = useState<Country[]>([]);
    const [regions, setRegions] = useState<Region[]>([]);
    const [loadingCountries, setLoadingCountries] = useState(true);
    const [loadingRegions, setLoadingRegions] = useState(false);
    const [contextCountryId, setContextCountryId] = useState<number | undefined>();

    const selectedCountryId = watch('countryId');

    // Cargar países al montar
    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await api.get('/admin/countries?perPage=1000');
                const countries = response.data.items || [];
                setCountries(countries.filter((c: Country) => c.isActive));
            } catch (error) {
                console.error('Error al cargar países:', error);
            } finally {
                setLoadingCountries(false);
            }
        };
        fetchCountries();
    }, []);

    // Si viene regionId de contexto, cargar la región para obtener el countryId
    useEffect(() => {
        if (!regionId) return;

        const fetchRegion = async () => {
            try {
                const response = await api.get(`/admin/regions/${regionId}`);
                const region = response.data;
                setContextCountryId(region.countryId);
                // Pre-seleccionar país y región
                if (!getValues('countryId')) {
                    setValue('countryId', region.countryId);
                }
                if (!getValues('regionId')) {
                    setValue('regionId', regionId);
                }
            } catch (error) {
                console.error('Error al cargar región:', error);
            }
        };
        fetchRegion();
    }, [regionId, setValue, getValues]);

    // Cargar regiones cuando cambia el país
    useEffect(() => {
        if (!selectedCountryId) {
            setRegions([]);
            setValue('regionId', '' as any);
            return;
        }

        const fetchRegions = async () => {
            setLoadingRegions(true);
            try {
                const response = await api.get(`/admin/regions?countryId=${selectedCountryId}&perPage=1000`);
                const regions = response.data.items || [];
                const activeRegions = regions.filter((r: Region) => r.isActive);
                setRegions(activeRegions);
                
                // Si hay regionId pero no está en las regiones del país seleccionado, limpiarlo
                const currentRegionId = getValues('regionId');
                if (currentRegionId && !activeRegions.find((r: Region) => r.id === Number(currentRegionId))) {
                    setValue('regionId', '' as any);
                }
            } catch (error) {
                console.error('Error al cargar regiones:', error);
            } finally {
                setLoadingRegions(false);
            }
        };
        fetchRegions();
    }, [selectedCountryId, setValue, getValues]);

    return (
        <>
            <div>
                <FormLabel htmlFor="countryId">País</FormLabel>
                <FormSelect
                    {...register("countryId", { valueAsNumber: true })}
                    id="countryId"
                    className={errors.countryId ? "border-red-500" : ""}
                    disabled={loadingCountries || !!regionId}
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
                <FormLabel htmlFor="regionId">Región</FormLabel>
                <FormSelect
                    {...register("regionId", { valueAsNumber: true })}
                    id="regionId"
                    className={errors.regionId ? "border-red-500" : ""}
                    disabled={!selectedCountryId || loadingRegions || !!regionId}
                >
                    <option value="">Seleccionar región</option>
                    {regions.map((region) => (
                        <option key={region.id} value={region.id}>
                            {region.name}
                        </option>
                    ))}
                </FormSelect>
                {errors.regionId && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.regionId.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="name">Nombre de la Ciudad</FormLabel>
                <FormInput
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="Ej: Santiago, Buenos Aires, Lima"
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
