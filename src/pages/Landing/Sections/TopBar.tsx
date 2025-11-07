import clsx from "clsx";
import {useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate, useLocation} from "react-router-dom"; // 1. IMPORTAR useLocation
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import {useAuth} from "@/contexts/AuthContext";
import UserMenu from "@/components/TopBar/UserMenu";

function TopBar() {
    const {t} = useTranslation("external");
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const navigate = useNavigate();
    const location = useLocation(); // 2. OBTENER LA UBICACIÓN

    // Usar AuthContext como única fuente de verdad
    const {isAuthenticated} = useAuth();

    // 3. DETERMINAR SI ESTAMOS EN LA PÁGINA DE INICIO
    const isLandingPage = location.pathname === '/';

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
                    {/* El logo y la marca se mantienen idénticos */}
                    <a className="relative z-10 flex items-center lg:mr-14" href="/">
                        <div
                            className="flex items-center justify-center w-[34px] rounded-lg h-[34px] bg-white/10 border-white/10 border transition-transform ease-in-out group-[.side-menu--collapsed.side-menu--on-hover]:xl:-rotate-180">
                            <div
                                className="w-[16px] h-[16px] relative [&_div]:bg-white flex items-center justify-center">
                                <h1 className="text-white font-bold text-xl">R</h1>
                            </div>
                        </div>
                        <div className="font-medium text-white text-lg ml-1">
                            {t("navigation.brand-name").substring(1)}
                        </div>
                    </a>

                    {/* 4. LÓGICA CONDICIONAL PARA EL MENÚ CENTRAL */}
                    <div
                        className={clsx([
                            "flex flex-1 items-center justify-center gap-3 text-white md:gap-5 lg:gap-10",
                            "main-menu [&.main-menu--show]:flex hidden fixed inset-0 md:flex flex-col md:relative md:flex-row md:text-sm bg-gradient-to-b from-theme-1 to-theme-2/90 md:bg-none text-xl",
                            {"main-menu--show": showMobileMenu}
                        ])}
                    >
                        {isLandingPage ? (
                            <>
                                {/* Menú para la página de inicio (el que ya tenías) */}
                                <a onClick={scrollTo} data-link="#themes-variants"
                                   className="cursor-pointer">{t("navigation.gallery")}</a>
                                <a onClick={scrollTo} data-link="#about"
                                   className="cursor-pointer">{t("navigation.about")}</a>
                                <a onClick={scrollTo} data-link="#pages-layouts"
                                   className="cursor-pointer">{t("navigation.vehicles")}</a>
                                <a onClick={scrollTo} data-link="#frameworks"
                                   className="cursor-pointer">{t("navigation.services")}</a>
                                <a onClick={scrollTo} data-link="#pricing"
                                   className="cursor-pointer">{t("navigation.pricing")}</a>
                                {
                                        !isAuthenticated ? (
                                            <>
                                                <a onClick={() => navigate("/login")} className="cursor-pointer">{t("navigation.login")}</a>
                                            </>
                                        ) : (
                                            <>
                                                <UserMenu/>
                                            </>
                                        )
                                }
                            </>
                        ) : (
                            <>
                                {/* Menú para las otras páginas (solo "Home") */}
                                <a onClick={() => navigate('/')} className="cursor-pointer">{t("navigation.home")}</a>
                            </>
                        )}
                    </div>

                    {/* La sección derecha (Login/UserMenu) y el botón móvil se mantienen idénticos */}
                    <div className="flex gap-2.5 relative ml-auto md:ml-0 items-center">
                        {!isAuthenticated ? (
                            <Button
                                onClick={() => navigate("/login")}
                                rounded
                                className="hidden px-5 text-white md:block bg-white/10 border-white/10"
                            >
                                <span className="hidden lg:block">{t("navigation.login")}</span>
                                <Lucide icon="LogIn" className="w-4 h-4 lg:hidden"/>
                            </Button>
                        ) : (
                            <UserMenu/>
                        )}

                        <Button
                            rounded
                            className="px-5 text-white bg-white/10 border-white/10 md:hidden"
                            onClick={() => setShowMobileMenu(!showMobileMenu)}
                        >
                            {showMobileMenu ? (
                                <Lucide icon="X" className="w-4 h-4"/>
                            ) : (
                                <Lucide icon="AlignJustify" className="w-4 h-4"/>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TopBar;