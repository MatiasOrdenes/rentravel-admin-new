import Litepicker from '@/components/Base/Litepicker';
import { ILPConfiguration } from 'litepicker/dist/types/interfaces';
import Lucide from '@/components/Base/Lucide';
import { FormLabel } from '@/components/Base/Form';

// Definimos las propiedades que nuestro componente recibirá
interface DateSelectorProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  options?: Omit<Partial<ILPConfiguration>, 'format'> & { format?: string };
  className?: string;
}

function DateSelector({
  label,
  value,
  onChange,
  options,
  className = '',
}: DateSelectorProps) {
  // 1. Opciones por defecto, incluyendo el formato DD/MM/YYYY
  const defaultOptions = {
    autoApply: false,
    showWeekNumbers: true,
    format: 'DD/MM/YYYY' as string, // <-- Explícitamente como string
    dropdowns: {
      minYear: new Date().getFullYear(),
      maxYear: null,
      months: true,
      years: true,
    },
  };

  // 2. Combinamos las opciones por defecto con cualquier opción personalizada que se pase
  const finalOptions = { ...defaultOptions, ...options };

  // 3. Handler para convertir el evento del Litepicker al formato esperado
  const handleDateChange = (e: { target: { value: string } }) => {
    onChange(e.target.value);
  };

  return (
    <div className={className}>
      <FormLabel htmlFor={label}>{label}</FormLabel>
      <div className="relative mt-2">
        <div className="absolute flex items-center justify-center w-10 h-full border rounded-l bg-slate-100 text-slate-500 dark:bg-darkmode-700 dark:border-darkmode-800 dark:text-slate-400">
          <Lucide icon="Calendar" className="w-4 h-4" />
        </div>
        <Litepicker
          id={label}
          value={value}
          onChange={handleDateChange}
          options={finalOptions}
          className="pl-12" // Padding a la izquierda para que no se solape con el ícono
        />
      </div>
    </div>
  );
}

export default DateSelector;