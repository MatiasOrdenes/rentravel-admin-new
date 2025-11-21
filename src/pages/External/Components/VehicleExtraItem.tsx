import Lucide from "@/components/Lucide";
import { FormCheck, FormInput, FormLabel } from "@/components/Base/Form";
import { useState } from "react";

type VehicleExtraItemProps = {
  variant?: "default" | "input" | "counter";
  onQuantityChange?: (quantity: number) => void;
};

const VehicleExtraItem = ({ variant = "default", onQuantityChange }: VehicleExtraItemProps) => {
  const [quantity, setQuantity] = useState(0);

  const handleIncrease = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onQuantityChange?.(newQuantity);
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };
  return (
    <div className="">
      <div className="mb-2 md:pb-2 w-full">
        <div className="flex items-center" key="vehicle-0">
          {/* 🛻 Icono de vehículo */}
          <div className="relative w-12 h-12 ">
            <div className="flex items-center justify-center w-full h-full  border-2 rounded-full border-slate-200/40 bg-theme-1/5 ">
              <Lucide
                icon="Truck"
                className="w-4 h-4 text-theme-1 fill-theme-1/10"
              />
            </div>
          </div>

          {/* 📋 Texto descriptivo */}
          <div className="ml-3.5">
            <div className="font-medium">"Minicamper"</div>
            <div className="text-xs text-slate-500 mt-0.5">
              "20000"
            </div>
          </div>

          {/* 🎨 Área variable a la derecha */}
          <div className="relative ml-auto">
            {variant === "default" && (
              <div className="relative w-7 h-7">
                <FormCheck.Input
                  type="checkbox"
                  value="checked"
                  className="absolute z-10 w-full h-full opacity-0 peer"
                />
                <div className="absolute inset-0 flex items-center justify-center m-auto text-white transition-all border rounded-full opacity-0 w-7 h-7 bg-theme-1/80 border-theme-1 peer-checked:opacity-100">
                  <Lucide icon="Check" className="stroke-[1.5] w-3 h-3" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center m-auto transition-all border rounded-full w-7 h-7 peer-hover:rotate-180 text-gray-500 border-gray-300 bg-gray-100 peer-checked:opacity-0 peer-hover:text-primary peer-hover:bg-theme-1/10">
                  <Lucide icon="Plus" className="stroke-[1.5] w-3 h-3" />
                </div>
              </div>
            )}

            {variant === "input" && (
              <div className="w-10 mr-2">
                <FormLabel htmlFor="vehicle-input" className="sr-only">
                  Input Text
                </FormLabel>
                <FormInput className=" border-1 border-primary"
                  id="vehicle-input"
                  type="text"
                />
              </div>
            )}

            {variant === "counter" && (
              <div className="flex items-center ml-4 border rounded-full bg-gray-100 px-2">
                <button 
                  type="button"
                  className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  onClick={handleDecrease}
                  disabled={quantity === 0}
                >
                  <Lucide icon="Minus" className="w-3 h-3 text-slate-700" />
                </button>
                <span className="mx-2 text-sm font-medium text-slate-800 min-w-[20px] text-center">{quantity}</span>
                <button 
                  type="button"
                  className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  onClick={handleIncrease}
                >
                  <Lucide icon="Plus" className="w-3 h-3 text-slate-700" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleExtraItem;
