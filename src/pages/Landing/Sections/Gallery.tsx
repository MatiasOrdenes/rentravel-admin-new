import clsx from "clsx";
import Lucide from "@/components/Base/Lucide";
import {useTranslation} from "react-i18next";

function Gallery() {
    const {t} = useTranslation("external");

    const vehicleImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/external/gallery/*.{jpg,jpeg,png,svg,webp,avif}", { eager: true });

    const vehicleGallery = [
        { name: "Patagonia chilena, con montañas nevadas de fondo", image: "Carpa_techo01.png" },
        { name: "Cielo estrellado en el desierto de Atacama", image: "Carpa_Techo02.png" },
        { name: "Disfrutando la Costa Chilena", image: "Carpa_Techo03.png" },
        { name: "Playa solitaria del norte de Chile, con el océano Pacífico al atardecer", image: "Carpa_Techo04.png" },
        { name: "Carpa de Techo", image: "Carpa_Techo05.webp" },
        { name: "Casa Rodante", image: "Casa_Rodante01.avif" },
        { name: "Bosques nativos en el sur de Chile", image: "Casa_Rodante02.png" },
        { name: "Volcán Osorno y al lago Llanquihue, al amanecer", image: "Casa_Rodante03.png" },
        { name: "Mini Camper", image: "Mini_Camper01.webp" },
    ];
    return (
        <>
            <div
                className="flex flex-col items-center w-full"
                id="themes-variants"
            >
                <div
                    className={clsx([
                        "text-3xl font-medium relative",
                        "before:content-[''] before:bg-gradient-to-b before:from-transparent before:via-slate-100/80 before:to-slate-100 before:inset-0 before:absolute before:h-[360%] before:w-[150%] before:-mt-[4.5rem] before:-ml-[25%]",
                    ])}
                >
                    <div className="absolute inset-x-0 w-36 h-36 mx-auto -mt-[5.5rem] border rounded-full border-theme-1/[0.13] z-[-1] flex items-center justify-center">
                        <div className="w-16 h-16 border rounded-full border-theme-1/20"></div>
                        <div className="absolute w-10 h-10 -mt-10 border rounded-full -ml-52 bg-gradient-to-b from-transparent to-theme-1/[0.03] border-theme-1/[0.13]"></div>
                        <div className="absolute w-10 h-10 -ml-36 border rounded-full -mt-40 bg-gradient-to-b from-transparent to-theme-1/[0.03] border-theme-1/[0.13]"></div>
                        <div className="absolute w-10 h-10 border rounded-full -mt-[13rem] bg-gradient-to-b from-transparent to-theme-1/[0.03] border-theme-1/[0.13]"></div>
                        <div className="absolute w-10 h-10 -mr-36 border rounded-full -mt-40 bg-gradient-to-b from-transparent to-theme-1/[0.03] border-theme-1/[0.13]"></div>
                        <div className="absolute w-10 h-10 -mt-10 border rounded-full -mr-52 bg-gradient-to-b from-transparent to-theme-1/[0.03] border-theme-1/[0.13]"></div>
                    </div>
                    <div className="relative text-center z-5 text-theme-1">
                        {t("gallery-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("gallery-section.description")}
                </div>
                <div className="-mx-2.5 mt-10 px-10 sm:px-20">
                    <div className="flex flex-wrap justify-center w-full gap-y-9">
                        {vehicleGallery.map((vehicle, vehicleKey) => (
                            <div className="w-full lg:w-1/3 px-2.5" key={vehicleKey}>
                                <div className="box box--stacked [&_img]:lg:hover:scale-110">
                                    <a
                                        onClick={() => {/* previewTheme functionality */}}
                                        className="p-2.5 cursor-pointer block"
                                    >
                                        <div className="h-56 overflow-hidden rounded-lg box cursor-zoom-in">
                                            <img
                                                className="w-full h-full transition-all duration-300 ease-in-out object-cover"
                                                src={
                                                    vehicleImageAssets[
                                                        `/src/assets/images/external/gallery/${vehicle.image}`
                                                        ].default
                                                }
                                                alt={vehicle.name}
                                            />
                                        </div>
                                        <div className="flex items-center px-3 py-3 mt-2 font-medium transition-all duration-300 ease-in-out text-primary">
                                            <div className="flex items-center text-sm">
                                                {vehicle.name}
                                            </div>
                                            <Lucide
                                                icon="ArrowRight"
                                                className="w-5 h-5 stroke-[1] ml-auto"
                                            />
                                        </div>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
export default Gallery;