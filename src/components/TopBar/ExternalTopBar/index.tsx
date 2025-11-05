import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useAuth } from "@/contexts/AuthContext";
import UserMenu from "@/components/TopBar/UserMenu";

function ExternalTopBar() {
    const { t } = useTranslation("external");
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Usar AuthContext como única fuente de verdad
    const { isAuthenticated } = useAuth();

    // Determinar si estamos en la página landing
    const isLandingPage = location.pathname === "/";
    console.log("Current path:", location.pathname, "isLandingPage:", isLandingPage);

    return (
        <>
              <div
                    className={clsx([
                        "relative flex items-center justify-between h-16 w-full mt-5 px-5",
                        "before:content-[''] before:inset-0 before:box before:absolute before:opacity-100 before:border-0 before:bg-gradient-to-r before:from-theme-1 before:to-theme-2 before:rounded-xl",
                        "after:content-[''] after:z-[-1] after:inset-x-4 after:shadow-sm after:opacity-100 after:h-full after:bg-primary/5 after:border after:border-primary/10 after:absolute after:rounded-lg after:mx-auto after:top-0 after:mt-3 after:dark:bg-darkmode-600/70 after:dark:border-darkmode-500/60",
                    ])}
                >
                    {/* Logo y marca - IZQUIERDA */}
                    <div className="flex items-center">
                        <a className="relative z-10 flex items-center cursor-pointer" onClick={() => navigate("/")}>
                            <div className="flex items-center justify-center w-[34px] rounded-lg h-[34px] bg-white/10 border-white/10 border transition-transform ease-in-out group-[.side-menu--collapsed.side-menu--on-hover]:xl:-rotate-180">
                                <div className="w-[16px] h-[16px] relative [&_div]:bg-white flex items-center justify-center">
                                    <h1 className="text-white font-bold text-xl">R</h1>
                                </div>
                            </div>
                            <div className="font-medium text-white text-lg ml-1">
                                {t("navigation.brand-name").substring(1)}
                            </div>
                        </a>
                    </div>

                    {/* Botón Home - CENTRO */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center z-20">
                        <a
                            onClick={() => navigate("/")}
                            className="cursor-pointer text-white hover:text-white/80 transition-colors duration-200 font-medium text-lg px-4 py-2"
                        >
                            Home
                        </a>
                    </div>

                    {/* Login/UserMenu y menú móvil - DERECHA */}
                    <div className="flex gap-2.5 items-center">
                        {!isAuthenticated ? (
                            <Button
                                onClick={() => navigate("/login")}
                                rounded
                                className="hidden px-5 text-white md:block bg-white/10 border-white/10 hover:bg-white/20 transition-all duration-200"
                            >
                                <span className="hidden lg:block">{t("navigation.login")}</span>
                                <Lucide icon="LogIn" className="w-4 h-4 lg:hidden" />
                            </Button>
                        ) : (
                            <UserMenu />
                        )}

                        <Button
                            rounded
                            className="px-5 text-white bg-white/10 border-white/10 md:hidden hover:bg-white/20 transition-all duration-200"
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

                {/* Menú móvil desplegable */}
                {showMobileMenu && (
                    <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-gradient-to-b from-theme-1 to-theme-2 rounded-lg shadow-lg border border-white/10 mx-5">
                        <div className="flex flex-col p-4 space-y-3">
                            {/* Botón Home móvil - solo cuando NO esté en landing */}
                            {!isLandingPage && (
                                <Button
                                    onClick={() => {
                                        navigate("/");
                                        setShowMobileMenu(false);
                                    }}
                                    className="w-full justify-start text-white bg-white/10 border-white/10 hover:bg-white/20"
                                >
                                    <Lucide icon="House" className="w-4 h-4 mr-2" />
                                    {t("navigation.home")}
                                </Button>
                            )}

                            {/* Login móvil - solo para usuarios no autenticados */}
                            {!isAuthenticated && (
                                <Button
                                    onClick={() => {
                                        navigate("/login");
                                        setShowMobileMenu(false);
                                    }}
                                    className="w-full justify-start text-white bg-white/10 border-white/10 hover:bg-white/20"
                                >
                                    <Lucide icon="LogIn" className="w-4 h-4 mr-2" />
                                    {t("navigation.login")}
                                </Button>
                            )}
                        </div>
                    </div>
                )}
        </>
    );
}

export default ExternalTopBar;