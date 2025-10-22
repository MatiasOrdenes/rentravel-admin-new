import clsx from "clsx";
import {Link} from "react-router-dom";
import Button from "@/components/Base/Button";
import {themes} from "@/stores/themeSlice";
import _ from "lodash";
import {useTranslation} from "react-i18next";

function Company() {
    const {t} = useTranslation("external");

    const themesImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/themes/*.{jpg,jpeg,png,svg}", { eager: true });

    return (
        <>
            <div className="w-full px-10 -mt-24 sm:px-20">
                <div className="p-1 box box--stacked">
                    <div
                        className={clsx([
                            "relative px-10 sm:px-20 py-20 overflow-hidden bg-gradient-to-b from-theme-1 to-theme-2 rounded-[0.6rem]",
                            "after:content-[''] after:h-full after:w-full after:ease-in-out after:duration-300 after:top-0 after:absolute after:left-0 after:bg-texture-white after:bg-contain after:bg-[center_-5rem] after:bg-no-repeat",
                        ])}
                    >
                        <div className="relative z-10 text-center lg:w-96">
                            <div className="text-xl font-medium text-white">
                                {t("company-section.title")}
                            </div>
                            <div className="mt-4 text-base leading-relaxed text-white/70">
                                {t("company-section.description")}
                            </div>
                            <Link to="/">
                                <Button
                                    variant="primary"
                                    rounded
                                    className="px-8 py-2.5 mt-7 bg-white/5 border-white/[0.15]"
                                >
                                    {t("hero-section.view-demo")}
                                </Button>
                            </Link>
                        </div>
                        <div className="hidden lg:block absolute top-0 right-0 w-3/4 h-[120%] -rotate-[9deg] -mt-10 rounded-[0.6rem] overflow-hidden box p-1 -mr-[23%]">
                            <img
                                className="w-full h-full rounded-[0.6rem]"
                                src={
                                    themesImageAssets[
                                        `/src/assets/images/themes/${
                                            themes[_.random(0, themes.length - 1)].name
                                        }.png`
                                        ].default
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Company;