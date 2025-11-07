import { useState } from "react";
import TomSelect from "@/components/Base/TomSelect";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { FormLabel } from "@/components/Base/Form";
import DateSelector from "@/components/Common/Form/DateSelector"; // <-- Nuestro nuevo componente
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function MockDestinationSelector() {
  const { t } = useTranslation("external");
  const navigate = useNavigate();

  // Función para manejar la búsqueda
  const handleSearch = () => {
    navigate("/search-results", {
      state: { city, startDate, endDate },
    });
  };
  // Estados para controlar los valores del formulario
  const [city, setCity] = useState("");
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

  return (
    // 1. La "caja invisible" con borde rojo para ver los márgenes
    <div className="w-full pb-10">
      {/* 2. La "caja blanca" que contiene el formulario, usando clases de la plantilla */}
      <div className="p-6 box ">
        {/* 3. El grid que contiene los controles del formulario */}
        {/* Es responsive: 1 columna en móvil, 4 en desktop. `items-end` alinea el botón con los inputs */}
        <div className="grid grid-cols-12  gap-4 items-end relative">
          {/* Selector de Ciudad */}
          <div className="col-span-12 md:col-span-2">
            <FormLabel htmlFor="city-select">
              {t("hero-section.city-label")}
            </FormLabel>
            <TomSelect
              id="city-select"
              value={city}
              onChange={() => setCity}
              options={{
                placeholder: "Selecciona una ciudad",
              }}
              className="w-full mt-2"
            >
              <option value="santiago">Santiago</option>
              <option value="valparaiso">Valparaíso</option>
              <option value="concepcion">Concepción</option>
              <option value="la_serena">La Serena</option>
            </TomSelect>
          </div>
          <div className="col-span-12 md:col-span-2 ">
            {/* Fecha de Inicio (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.start-date-label")}
              value={startDate}
              onChange={setStartDate}
            />
          </div>
          <div className="col-span-12 md:col-span-2 ">
            {/* Fecha de Término (usando nuestro componente reutilizable) */}
            <DateSelector
              label={t("hero-section.end-date-label")}
              value={endDate}
              onChange={setEndDate}
            />
          </div>
          <select className="bg-[length:20px_auto] md:right-6 border-rounded  md:col-span-2 col-span-12 disabled:bg-slate-100 disabled:cursor-not-allowed disabled:dark:bg-darkmode-700/50 [&amp;[readonly]]:bg-slate-100 [&amp;[readonly]]:cursor-not-allowed [&amp;[readonly]]:dark:bg-darkmode-700/50 bg-chevron-black transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-sm py-2 px-3 pr-8 focus:ring-4 focus:ring-primary focus:ring-opacity-20 focus:border-primary focus:border-opacity-40 dark:!bg-darkmode-700 dark:focus:ring-slate-700 dark:focus:ring-opacity-50 dark:bg-chevron-white sm:w-20 rounded-[0.5rem] dark:!box">
            <option>10</option>
            <option>25</option>
            <option>35</option>
            <option>50</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default MockDestinationSelector;
