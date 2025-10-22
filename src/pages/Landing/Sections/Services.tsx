import clsx from "clsx";
import {useTranslation} from "react-i18next";

function Services () {
    const {t} = useTranslation("external");

    const frameworkImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/frameworks/*.{jpg,jpeg,png,svg}", { eager: true });
    return (
        <>
            <div className="flex flex-col items-center w-full" id="services">
                <div
                    className={clsx([
                        "text-3xl font-medium relative",
                        "before:content-[''] before:bg-gradient-to-b before:from-transparent before:via-slate-100/80 before:to-slate-100 before:inset-0 before:absolute before:h-[360%] before:w-[150%] before:-mt-[4.5rem] before:-ml-[25%]",
                    ])}
                >
                    <div className="absolute inset-x-0 w-48 h-48 mx-auto rounded-full -mt-36 z-[-1]">
                        <div className="absolute inset-y-0 w-1/2 my-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-1/2 rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-x-0 bottom-0 w-1/2 mx-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-1/2 rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-y-0 right-0 w-1/2 my-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-x-0 top-0 w-1/2 mx-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                    </div>
                    <div className="relative text-center z-5 text-theme-1">
                        {t("services-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("services-section.description")}
                </div>
                <div className="mt-10 px-4 sm:px-8 w-full">
                    <div className="flex flex-wrap justify-center w-full gap-4">
                        {services.map((service, index) => (
                            <div key={index} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
                                <div className="flex flex-col items-center p-5 box box--stacked hover:shadow-xl transition-shadow h-full min-h-[280px]">
                                    <div className="w-28 h-28 mb-3 overflow-hidden flex items-center justify-center">
                                        <img 
                                            src={service.icon} 
                                            alt={service.title}
                                            className={`w-full h-full object-contain ${
                                                service.title.toLowerCase().includes('gps') || 
                                                service.title.toLowerCase().includes('camper') || 
                                                service.title.toLowerCase().includes('alianza')
                                                ? 'scale-125' 
                                                : service.title.toLowerCase().includes('certificación') || 
                                                  service.title.toLowerCase().includes('certificacion') || 
                                                  service.title.toLowerCase().includes('identidad')
                                                ? 'scale-[1.15]'
                                                : ''
                                            }`}

                                        />
                                    </div>
                                    <div className="mt-2 text-base font-semibold text-center">
                                        {service.title}
                                    </div>
                                    <div className="pb-3 mt-2 leading-relaxed text-center text-slate-500">
                                        {service.description}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Services;
