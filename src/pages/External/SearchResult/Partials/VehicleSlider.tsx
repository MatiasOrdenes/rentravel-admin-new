import "tiny-slider/dist/tiny-slider.css";
import TinySlider from "@/components/Base/TinySlider";
import { Vehicle } from "@/types/entities";

interface VehicleSliderProps {
  vehicle?: Vehicle | null;
}

const VehicleSlider = ({ vehicle }: VehicleSliderProps) => {
  // Si no hay vehículo o no tiene imágenes, mostrar placeholder
  const hasImages = vehicle?.images && vehicle.images.length > 0;

  if (!hasImages) {
    return (
      <div className="m-4">
        <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-700 rounded-md flex items-center justify-center">
          <span className="text-slate-400 dark:text-slate-500">Sin imágenes disponibles</span>
        </div>
      </div>
    );
  }

  return (
    <div className="m-4">
      <TinySlider options={{
        mode: 'gallery',
        controls: true,
        nav: false,
        speed: 500,
      }}>
        {vehicle.images.map((image) => (
          <div key={image.id} className="aspect-[4/3] px-2 pt-6">
            <div className="h-full w-full overflow-hidden rounded-md image-fit">
              <img alt={vehicle.nombre || 'Vehículo'} src={image.image} />
            </div>
          </div>
        ))}
      </TinySlider>
    </div>
  );
};

export default VehicleSlider;