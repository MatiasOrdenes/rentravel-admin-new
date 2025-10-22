
import Pucon from "@/assets/images/hero/travel/pucon.jpg";
import Chiloe from "@/assets/images/hero/travel/chiloe.jpg";
import Carretera from "@/assets/images/hero/travel/carretera-austral.jpg";
import Lago from "@/assets/images/hero/travel/lago-llanquihue.jpg";
import Atacama from "@/assets/images/hero/travel/atacama-norte-chile.jpg";
import Torres from "@/assets/images/hero/travel/torres-del-paine.jpg";
import _ from "lodash";
import Button from "@/components/Base/Button";
import {Link} from "react-router-dom";
import { Menu } from "@/components/Base/Headless";
import { FormInput } from "@/components/Base/Form";
import {useTranslation} from "react-i18next";
function Hero() {
    const {t} = useTranslation("external");
    return (
        <>
            <div className="flex flex-col items-center">
                <div className="text-5xl leading-[1.2] text-center text-white group-[.background--hidden]:text-slate-600 font-medium">
                    {t("hero-section.title")}
                    <div>{t("hero-section.subtitle")}</div>
                </div>
                <div className="mt-4 text-lg leading-[1.75] text-center text-white/70 group-[.background--hidden]:text-slate-600/70 px-10 md:px-0">
                    {t("hero-section.description")}
                </div>
                <Link to="/">
                    <Button
                        rounded
                        className="zoom-in px-7 py-3 mt-8 text-white bg-white/10 border-white/10 group-[.background--hidden]:bg-primary group-[.background--hidden]:border-primary text-[0.94rem]"
                    >
                        {t("hero-section.view-demo")}
                    </Button>
                </Link>
                <div className="grid w-full gap-5 px-5 sm:px-24 lg:px-20 lg:grid-cols-3 landing-page__showcase">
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