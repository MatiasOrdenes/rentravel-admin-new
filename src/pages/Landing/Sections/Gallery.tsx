import clsx from "clsx";
import users from "@/fakers/users";
import Tippy from "@/components/Base/Tippy";
import Lucide from "@/components/Base/Lucide";
import {themes} from "@/stores/themeSlice";
import {useTranslation} from "react-i18next";

function Gallery() {
    const {t} = useTranslation("external");

    const themesImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/themes/*.{jpg,jpeg,png,svg}", { eager: true });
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
                        {themes.map((theme, themeKey) => (
                            <div className="w-full lg:w-1/3 px-2.5" key={themeKey}>
                                <div className="box box--stacked [&_img]:lg:hover:w-[150%] [&_img]:lg:hover:h-[150%]">
                                    <a
                                        onClick={() => {/* previewTheme functionality */}}
                                        className="p-2.5 cursor-pointer block"
                                    >
                                        <div className="h-56 overflow-hidden rounded-lg box cursor-zoom-in">
                                            <img
                                                className="w-full h-full transition-all duration-300 ease-in-out max-w-none"
                                                src={
                                                    themesImageAssets[
                                                        `/src/assets/images/themes/${theme.name}.png`
                                                        ].default
                                                }
                                            />
                                        </div>
                                        <div className="flex items-center px-3 py-3 mt-2 font-medium capitalize transition-all duration-300 ease-in-out text-primary">
                                            <div className="flex items-center">
                                                Theme {themeKey + 1}{" "}
                                                <div className="w-1 h-1 mx-2 rounded-full bg-primary/40"></div>{" "}
                                                {theme.name}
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