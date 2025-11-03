
import Pucon from "@/assets/images/hero/travel/pucon.jpg";
import Chiloe from "@/assets/images/hero/travel/chiloe.jpg";
import Carretera from "@/assets/images/hero/travel/carretera-austral.jpg";
import Lago from "@/assets/images/hero/travel/lago-llanquihue.jpg";
import Atacama from "@/assets/images/hero/travel/atacama-norte-chile.jpg";
import Torres from "@/assets/images/hero/travel/torres-del-paine.jpg";
import _ from "lodash";
import {useTranslation} from "react-i18next";
import DestinationSelector from "./Sub/DestinationSelector";


function Hero() {
    const {t} = useTranslation("external");
    return (
        <>
            <div className="flex flex-col items-center">
                <div className="text-2xl mb-4 md:mb-10 md:text-5xl leading-[1.2] text-center text-white group-[.background--hidden]:text-slate-600 font-medium">
                    {t("hero-section.title")}
                </div>
                <DestinationSelector />
                
                <div className="grid gap-5 px-5 sm:px-24 lg:px-20 lg:grid-cols-3 landing-page__showcase">
                   <div className="flex flex-col gap-7 items-center">
                            <div className="box box--stacked p-2">
                                    <div className="flex flex-col items-center">
                                        <img src={Pucon} alt="Pucon" />
                                    </div>
                            </div>
                            <div className="box box--stacked p-2">
                                <div className="flex flex-col items-center">
                                        <img src={Chiloe} alt="Chiloe" />
                                </div>
                            </div>
                    </div> 
                    <div>
                        <div>
                            <div className="flex flex-col gap-7 items-center lg:-mt-10">
                                <div className="box box--stacked p-2">
                                    <div className="flex flex-col items-center">
                                        <img src={Atacama} alt="Atacama" />
                                    </div>
                                </div>
                                <div className="box box--stacked p-2">
                                    <div className="flex flex-col items-center">
                                        <img src={Torres} alt="Torres del Paine" />
                                    </div>
                                </div>
                            </div>
                        </div>
                       
                    </div>
                    <div className="flex flex-col gap-7">
                        <div className="flex flex-col gap-7 items-center">
                                <div className="box box--stacked p-2">
                                    <div className="flex flex-col items-center">
                                        <img src={Carretera} alt="Carretera Austral" />
                                    </div>
                                </div>
                                <div className="box box--stacked p-2">
                                    <div className="flex flex-col items-center">
                                        <img src={Lago} alt="Lago" />
                                    </div>
                                </div>
                        </div>                       
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;