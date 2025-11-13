import "tiny-slider/dist/tiny-slider.css";
import TinySlider from "@/components/Base/TinySlider";;
import vehicles from "@/fakers/vehicles";


const VehicleSlider = () => {

  return (
    <div className="m-4">
      <TinySlider options={{
        mode: 'gallery',
        controls: true,
        nav: false,
        speed: 500,
      }}>
        {vehicles.fakeVehicles().map((vehicle) => (
          <div key={vehicle.id} className="aspect-[4/3] px-2 pt-6">
            <div className="h-full w-full overflow-hidden rounded-md image-fit">
              <img alt={vehicle.name} src={vehicle.image} />
            </div>
          </div>
        ))}
      </TinySlider>
    </div>
  );
};

export default VehicleSlider;