import {useState} from "react";
import {useAppSelector} from "@/stores/hooks";
import {selectColorScheme} from "@/stores/colorSchemeSlice";
import clsx from "clsx";
import TopBar from "@/pages/Landing/Sections/TopBar";
import {Outlet, useLocation} from "react-router-dom";

function External() {
    const [topBarActive, setTopBarActive] = useState(false);
    const [showcaseActive, setShowcaseActive] = useState(true);
    const activeColorScheme = useAppSelector(selectColorScheme);
    const location = useLocation();

    // Detectar si es una página de auth (login, register, forgot-password, reset-password, registered)
    const isAuthPage = ['/login', '/register', '/registered', '/forgot-password', '/reset-password'].includes(location.pathname);

    const setColorSchemeClass = () => {
        const el = document.querySelectorAll("html")[0];
        el.setAttribute("class", activeColorScheme);
    };



    setColorSchemeClass();

    window.onscroll = () => {
        if (
            document.body.scrollTop > 50 ||
            document.documentElement.scrollTop > 50
        ) {
            setTopBarActive(true);
        } else {
            setTopBarActive(false);
        }

        if (
            document.body.scrollTop > 100 ||
            document.documentElement.scrollTop > 100
        ) {
            setShowcaseActive(false);
        } else {
            setShowcaseActive(true);
        }
    };

    return (
        <div
            className={clsx([
                "landing-page relative min-h-screen",
                !showcaseActive && "landing-page--scrolled",
            ])}
        >
            <div
                className={clsx([
                    "relative group background overflow-x-hidden scroll-smooth min-h-screen",
                    "before:content-[''] before:w-screen before:min-h-screen before:rounded-[0_0_50%] [&.background--hidden]:before:from-slate-100 [&.background--hidden]:before:to-transparent before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 before:absolute before:z-[-1] before:transition-colors before:ease-in-out before:duration-300",
                    "after:content-[''] after:z-[-1] after:min-h-screen after:w-screen [&.background--hidden]:after:opacity-0 after:transition-[opacity,height] after:ease-in-out after:duration-300 after:top-0 after:fixed after:bg-texture-white after:bg-contain after:bg-fixed after:bg-[center_-25rem] after:bg-no-repeat",
                    topBarActive && "background--hidden",
                ])}
            >
                <TopBar />
                <div className="container relative z-10 pt-32 pb-16">
                    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
                        <Outlet />
                    ) : (
                        <div className="flex flex-col items-center gap-56">
                            <Outlet />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default External;