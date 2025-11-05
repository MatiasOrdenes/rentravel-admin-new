import { useState } from 'react';
import TomSelect from '@/components/Base/TomSelect';
import Button from '@/components/Base/Button';
import Lucide from '@/components/Base/Lucide';
import { FormLabel } from '@/components/Base/Form';
import DateSelector from '@/components/Common/Form/DateSelector'; // <-- Nuestro nuevo componente
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

function DestinationSelector() {
  const { t } = useTranslation('external');
  const navigate = useNavigate();

  // Función para manejar la búsqueda
  const handleSearch = () => {
    navigate('/search-results', {
      state: { city, startDate, endDate }
    });
  };
  // Estados para controlar los valores del formulario
  const [city, setCity] = useState('');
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


  return (
    // 1. La "caja invisible" con borde rojo para ver los márgenes
    <div className="w-full px-3">
      {/* 2. La "caja blanca" que contiene el formulario, usando clases de la plantilla */}
      <div className="p-6 box box--stacked">
        {/* 3. El grid que contiene los controles del formulario */}
        {/* Es responsive: 1 columna en móvil, 4 en desktop. `items-end` alinea el botón con los inputs */}
        <div className="grid grid-cols-12 gap-4 items-end">
          {/* Selector de Ciudad */}
          <div className="col-span-12 md:col-span-3">
            <FormLabel htmlFor="city-select">{t("hero-section.city-label")}</FormLabel>
            <TomSelect
              id="city-select"
              value={city}
              onChange={() => setCity}
              options={{
                placeholder: 'Selecciona una ciudad',
              }}
              className="w-full mt-2"
            >
              <option value="santiago">Santiago</option>
              <option value="valparaiso">Valparaíso</option>
              <option value="concepcion">Concepción</option>
              <option value="la_serena">La Serena</option>
            </TomSelect>
          </div>
          <div className="col-span-12 md:col-span-3 ">
            {/* Fecha de Inicio (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.start-date-label")}
              value={startDate}
              onChange={setStartDate}
            />
          </div>
          <div className="col-span-12 md:col-span-3 ">
            {/* Fecha de Término (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.end-date-label")}
              value={endDate}
              onChange={setEndDate}
            />
          </div>
          <div className="col-span-12 md:col-span-3 ">
            {/* Botón de Búsqueda */}
            <Button variant="primary" className="w-full" onClick={handleSearch}>
              <Lucide icon="Search" className="w-4 h-4 mr-2" />
              {t("hero-section.search-button")}
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-6 text-lg leading-[1.75] text-center text-white/70 group-[.background--hidden]:text-slate-600/70 px-10 md:px-0">
        {t("hero-section.description")}
      </div>
    </div>
  );
}

export default DestinationSelector;