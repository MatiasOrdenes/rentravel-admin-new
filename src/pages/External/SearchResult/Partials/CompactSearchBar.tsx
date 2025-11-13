import { useState, useEffect } from 'react';
import Button from '@/components/Base/Button';
import Lucide from '@/components/Base/Lucide';
import { FormLabel, FormSelect } from '@/components/Base/Form';
import DateSelector from '@/components/Common/Form/DateSelector';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getCities } from '@/services/commonService';
import type { City } from '@/types/entities';

function CompactSearchBar() {
  const { t } = useTranslation('external');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [cities, setCities] = useState<City[]>([]);
  const [cityId, setCityId] = useState('');
  const [startDate, setStartDate] = useState<string>(
    new Date().toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  );
  const [endDate, setEndDate] = useState<string>(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  );

  useEffect(() => {
    loadCities();
    loadParamsFromUrl();
  }, []);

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

  // Convertir fecha YYYY-MM-DD a DD/MM/YYYY
  const formatDateFromApi = (dateStr: string): string => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  // Convertir fecha DD/MM/YYYY a YYYY-MM-DD
  const formatDateForApi = (dateStr: string): string => {
    const [day, month, year] = dateStr.split('/');
    return `${year}-${month}-${day}`;
  };

  const handleSearch = () => {
    if (!cityId) {
      alert('Por favor selecciona una ciudad');
      return;
    }

    const params = new URLSearchParams({
      cityId: cityId,
      startDate: formatDateForApi(startDate),
      endDate: formatDateForApi(endDate)
    });

    navigate(`/search-results?${params.toString()}`);
  };

  return (
    <div className="w-full mb-6">
      <div className="p-6 box">
        <div className="grid grid-cols-12 gap-4 items-end">
          {/* Selector de Ciudad */}
          <div className="col-span-12 md:col-span-3">
            <FormLabel htmlFor="city-select">{t("hero-section.city-label")}</FormLabel>
            <FormSelect
              id="city-select"
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              className="w-full mt-2"
            >
              <option value="">Selecciona una ciudad</option>
              {cities.map(city => (
                <option key={city.id} value={city.id.toString()}>
                  {city.name}
                </option>
              ))}
            </FormSelect>
          </div>

          <div className="col-span-12 md:col-span-3">
            <DateSelector
              label={t("hero-section.start-date-label")}
              value={startDate}
              onChange={setStartDate}
            />
          </div>
          
          <div className="col-span-12 md:col-span-3">
            <DateSelector
              label={t("hero-section.end-date-label")}
              value={endDate}
              onChange={setEndDate}
            />
          </div>
          
          <div className="col-span-12 md:col-span-3">
            <Button variant="primary" className="w-full" onClick={handleSearch}>
              <Lucide icon="Search" className="w-4 h-4 mr-2" />
              {t("hero-section.search-button")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompactSearchBar;
