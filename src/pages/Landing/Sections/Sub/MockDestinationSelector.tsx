import { useState, useEffect } from "react";
import TomSelect from "@/components/Base/TomSelect";
import { FormLabel } from "@/components/Base/Form";
import DateSelector from "@/components/Common/Form/DateSelector";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getCities } from '@/services/commonService';
import type { City } from '@/types/entities';

function MockDestinationSelector() {
  const { t } = useTranslation("external");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [cities, setCities] = useState<City[]>([]);
  const [cityId, setCityId] = useState("");
  const [startDate, setStartDate] = useState<string>(
    new Date().toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  );
  const [endDate, setEndDate] = useState<string>(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  );

  useEffect(() => {
    loadCities();
  }, []);

  useEffect(() => {
    loadParamsFromUrl();
  }, [searchParams]); // Re-cargar cuando cambien los parámetros de URL

  const loadCities = async () => {
    try {
      const citiesData = await getCities();
      setCities(Array.isArray(citiesData) ? citiesData : []);
    } catch (error) {
      console.error('Error al cargar ciudades:', error);
    }
  };

  const loadParamsFromUrl = () => {
    const cityParam = searchParams.get('cityId');
    const startParam = searchParams.get('startDate');
    const endParam = searchParams.get('endDate');

    if (cityParam) setCityId(cityParam);
    if (startParam) setStartDate(formatDateFromApi(startParam));
    if (endParam) setEndDate(formatDateFromApi(endParam));
  };

  const formatDateFromApi = (dateStr: string): string => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const formatDateForApi = (dateStr: string): string => {
    const [day, month, year] = dateStr.split('/');
    return `${year}-${month}-${day}`;
  };

  const handleCityChange = (e: { target: { value: string } }) => {
    const value = e.target.value;
    setCityId(value);
    if (value) {
      performSearch(value, startDate, endDate);
    }
  };

  const handleStartDateChange = (value: string) => {
    setStartDate(value);
    const currentCityId = searchParams.get('cityId') || cityId;
    if (currentCityId) performSearch(currentCityId, value, endDate);
  };

  const handleEndDateChange = (value: string) => {
    setEndDate(value);
    const currentCityId = searchParams.get('cityId') || cityId;
    const currentStartDate = searchParams.get('startDate') ? formatDateFromApi(searchParams.get('startDate')!) : startDate;
    if (currentCityId) performSearch(currentCityId, currentStartDate, value);
  };

  const performSearch = (city: string, start: string, end: string) => {
    if (!city) return;
    
    const params = new URLSearchParams({
      cityId: city,
      startDate: formatDateForApi(start),
      endDate: formatDateForApi(end)
    });

    navigate(`/search-results?${params.toString()}`);
  };

  return (
    // 1. La "caja invisible" con borde rojo para ver los márgenes
    <div className="w-full mb-6">
      {/* 2. La "caja blanca" que contiene el formulario, usando clases de la plantilla */}
      <div className="p-6 box ">
        {/* 3. El grid que contiene los controles del formulario */}
        {/* Es responsive: 1 columna en móvil, 6 en desktop. `items-end` alinea el botón con los inputs */}
        <div className="grid grid-cols-12 gap-4 items-end relative">
          {/* Selector de Ciudad */}
          <div className="col-span-12 md:col-span-2">
            <FormLabel htmlFor="city-select">
              {t("hero-section.city-label")}
            </FormLabel>
            <TomSelect
              id="city-select"
              value={cityId}
              onChange={handleCityChange}
              options={{
                placeholder: "Selecciona una ciudad",
              }}
              className="w-full mt-2"
            >
              <option value="">Selecciona una ciudad</option>
              {cities.map(city => (
                <option key={city.id} value={city.id.toString()}>
                  {city.name}
                </option>
              ))}
            </TomSelect>
          </div>
          <div className="col-span-12 md:col-span-2">
            {/* Fecha de Inicio (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.start-date-label")}
              value={startDate}
              onChange={handleStartDateChange}
            />
          </div>
          <div className="col-span-12 md:col-span-2">
            {/* Fecha de Término (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.end-date-label")}
              value={endDate}
              onChange={handleEndDateChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MockDestinationSelector;
