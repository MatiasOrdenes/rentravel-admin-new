import { useState, useEffect } from "react";
import FormLabel from "@/components/Base/Form/FormLabel";
import FormCheck from "@/components/Base/Form/FormCheck";
import Lucide from "@/components/Base/Lucide";
import { getVehicleTypes } from "@/services/vehicleService";
import type { VehicleType } from "@/types/entities";

interface FilterState {
  priceRanges: string[];
  vehicleTypes: string[];
}

interface SearchFiltersProps {
  onFiltersChange?: (filters: FilterState) => void;
  className?: string;
}

function SearchFilters({ onFiltersChange, className = "" }: SearchFiltersProps) {
  
  const [filters, setFilters] = useState<FilterState>({
    priceRanges: [],
    vehicleTypes: [],
  });

  const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVehicleTypes = async () => {
      try {
        const types = await getVehicleTypes();
        setVehicleTypes(types);
      } catch (error) {
        console.error('Error al cargar tipos de vehículos:', error);
      } finally {
        setLoading(false);
      }
    };
    loadVehicleTypes();
  }, []);

  const priceOptions = [
    { id: "10k-20k", label: "$10,000 - $20,000" },
    { id: "20k-30k", label: "$20,000 - $30,000" },
    { id: "30k-40k", label: "$30,000 - $40,000" },
    { id: "40k+", label: "$40,000+" },
  ];

  // Mapeo de iconos según el nombre del tipo
  const getIconForType = (name: string): "Truck" | "Mountain" | "Car" | "Caravan" => {
    if (name.includes("Motorhome")) return "Truck";
    if (name.includes("Carpa")) return "Mountain";
    if (name.includes("Casa")) return "Caravan";
    return "Car";
  };

  const handlePriceChange = (priceId: string, checked: boolean) => {
    const newPriceRanges = checked
      ? [...filters.priceRanges, priceId]
      : filters.priceRanges.filter(id => id !== priceId);
    
    const newFilters = { ...filters, priceRanges: newPriceRanges };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleVehicleTypeChange = (typeId: string, checked: boolean) => {
    const newVehicleTypes = checked
      ? [...filters.vehicleTypes, typeId]
      : filters.vehicleTypes.filter(id => id !== typeId);
    
    const newFilters = { ...filters, vehicleTypes: newVehicleTypes };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = { priceRanges: [], vehicleTypes: [] };
    setFilters(clearedFilters);
    onFiltersChange?.(clearedFilters);
  };

  const hasActiveFilters = filters.priceRanges.length > 0 || filters.vehicleTypes.length > 0;

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-slate-200 p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-700 flex items-center">
          <Lucide icon="SlidersHorizontal" className="w-5 h-5 mr-2" />
          Filtros
        </h3>
        {hasActiveFilters && (
          <button onClick={clearAllFilters} className="text-sm text-primary hover:text-primary/80 flex items-center">
            <Lucide icon="X" className="w-4 h-4 mr-1" />
            Limpiar
          </button>
        )}
      </div>

      {/* Filtros de Precio */}
      <div className="mb-8">
        <FormLabel className="text-base font-medium text-slate-600 mb-4 block">
          Rango de Precio
        </FormLabel>
        <div className="space-y-3">
          {priceOptions.map((option) => (
            <FormCheck key={option.id}>
              <FormCheck.Input
                id={`price-${option.id}`}
                type="checkbox"
                checked={filters.priceRanges.includes(option.id)}
                onChange={(e) => handlePriceChange(option.id, e.target.checked)}
              />
              <FormCheck.Label htmlFor={`price-${option.id}`} className="text-slate-700">
                {option.label}
              </FormCheck.Label>
            </FormCheck>
          ))}
        </div>
      </div>

      {/* Filtros de Tipo de Vehículo */}
      <div>
        <FormLabel className="text-base font-medium text-slate-600 mb-4 block">
          Tipo de Vehículo
        </FormLabel>
        {loading ? (
          <div className="text-sm text-slate-400">Cargando tipos...</div>
        ) : (
          <div className="space-y-3">
            {vehicleTypes.map((type) => (
              <FormCheck key={type.id}>
                <FormCheck.Input
                  id={`vehicle-${type.id}`}
                  type="checkbox"
                  checked={filters.vehicleTypes.includes(type.id.toString())}
                  onChange={(e) => handleVehicleTypeChange(type.id.toString(), e.target.checked)}
                />
                <FormCheck.Label htmlFor={`vehicle-${type.id}`} className="text-slate-700 flex items-center">
                  <Lucide icon={getIconForType(type.name)} className="w-4 h-4 mr-2" />
                  {type.name}
                </FormCheck.Label>
              </FormCheck>
            ))}
          </div>
        )}
      </div>

      {/* Indicador de filtros activos */}
      {hasActiveFilters && (
        <div className="mt-6 pt-4 border-t border-slate-200">
          <div className="text-sm text-slate-500 flex items-center">
            <Lucide icon="CircleCheck" className="w-4 h-4 mr-2 text-green-500" />
            {filters.priceRanges.length + filters.vehicleTypes.length} filtro(s) activo(s)
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchFilters;