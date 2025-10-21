import clsx from "clsx";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import {useState} from "react";
import {useTranslation} from "react-i18next";


function TopBar () {
    const {t} = useTranslation("external");
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const scrollTo = (e: React.MouseEvent) => {
        e.preventDefault();

        const targetId = (e.target as HTMLElement).getAttribute("data-link");
        const el = document.getElementById(
            targetId !== null ? targetId.slice(1) : ""
        );

        if (el !== null) {
            window.scroll({
                behavior: "smooth",
                left: 0,
                top: el.offsetTop - 140,
            });
        }
    };


    return (
        <>
            <div className="container fixed inset-x-0 z-50 px-5 mx-auto xl:px-0">
                <div
                    className={clsx([
                        "relative flex items-center h-16 w-full mt-5 px-5",
                        "before:content-[''] before:inset-0 before:box before:absolute before:opacity-0 before:border-0 before:bg-gradient-to-r before:from-theme-1 before:to-theme-2 before:rounded-xl",
                        "group-[.background--hidden]:before:opacity-100",
                        "after:content-[''] after:z-[-1] after:inset-x-4 after:shadow-sm after:opacity-0 after:h-full after:bg-primary/5 after:border after:border-primary/10 after:absolute after:rounded-lg after:mx-auto after:top-0 after:mt-3 after:dark:bg-darkmode-600/70 after:dark:border-darkmode-500/60",
                        "group-[.background--hidden]:after:opacity-100",
                    ])}
                >
                    <a className="relative z-10 flex items-center lg:mr-14" href="">
                        <div className="flex items-center justify-center w-[34px] rounded-lg h-[34px] bg-white/10 border-white/10 border transition-transform ease-in-out group-[.side-menu--collapsed.side-menu--on-hover]:xl:-rotate-180">
                            <div className="w-[16px] h-[16px] relative [&_div]:bg-white flex items-center justify-center">
                                <h1 className="text-white font-bold text-xl">R</h1>
                            </div>

                        </div>
                        <div className="font-medium text-white text-lg ml-1">
                            {t("navigation.brand-name").substring(1)}
                        </div>
                    </a>
                    <div
                        className={clsx([
                            "main-menu [&.main-menu--show]:flex hidden fixed inset-0 md:flex flex-col items-center justify-center flex-1 gap-5 text-xl text-white md:text-sm md:relative md:flex-row lg:gap-10 bg-gradient-to-b from-theme-1 to-theme-2/90 md:bg-none",
                            { "main-menu--show": showMobileMenu },
                        ])}
                    >
                        <a
                            onClick={(e) => {
                                scrollTo(e);
                                setShowMobileMenu(!showMobileMenu);
                            }}
                            data-link="#themes-variants"
                            className="cursor-pointer"
                        >
                            {t("navigation.gallery")}
                        </a>
                        <a
                            onClick={(e) => {
                                scrollTo(e);
                                setShowMobileMenu(!showMobileMenu);
                            }}
                            data-link="#about"
                            className="cursor-pointer"
                        >
                            {t("navigation.about")}
                        </a>
                        <a
                            onClick={(e) => {
                                scrollTo(e);
                                setShowMobileMenu(!showMobileMenu);
                            }}
                            data-link="#pages-layouts"
                            className="cursor-pointer"
                        >
                            {t("navigation.vehicles")}
                        </a>
                        <a
                            onClick={(e) => {
                                scrollTo(e);
                                setShowMobileMenu(!showMobileMenu);
                            }}
                            data-link="#frameworks"
                            className="cursor-pointer"
                        >
                            {t("navigation.services")}
                        </a>
                        <a
                            onClick={(e) => {
                                scrollTo(e);
                                setShowMobileMenu(!showMobileMenu);
                            }}
                            data-link="#pricing"
                            className="cursor-pointer"
                        >
                            {t("navigation.pricing")}
                        </a>
                    </div>
                    <div className="flex gap-2.5 relative ml-auto md:ml-0">

                        <Button
                            as="a"
                            href="https://themeforest.net/item/tailwise-intuitive-tailwind-dashboard-kit/48659596"
                            target="_blank"
                            rounded
                            className="hidden px-5 text-white md:block bg-white/10 border-white/10"
                        >
                            <span className="hidden lg:block">{t("navigation.login")}</span>
                            <Lucide icon="Download" className="w-4 h-4 lg:hidden" />
                        </Button>
                        <Button
                            rounded
                            className="px-5 text-white bg-white/10 border-white/10 md:hidden"
                            onClick={() => setShowMobileMenu(!showMobileMenu)}
                        >
                            {showMobileMenu ? (
                                <Lucide icon="X" className="w-4 h-4" />
                            ) : (
                                <Lucide icon="AlignJustify" className="w-4 h-4" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TopBar;