import {useState, useEffect} from "react";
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


    // Detectar si es una página de auth (login, forgot-password, reset-password)
    const isAuthPage = ['/login', '/forgot-password', '/reset-password'].includes(location.pathname);
    
    // Detectar si es la página landing
    const isLandingPage = location.pathname === "/";

    const setColorSchemeClass = () => {
        const el = document.querySelectorAll("html")[0];
        el.setAttribute("class", activeColorScheme);
    };

    setColorSchemeClass();

    useEffect(() => {
        const handleScroll = () => {
            // TopBar visibility
            if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
                setTopBarActive(true);
            } else {
                setTopBarActive(false);
            }

            // Showcase visibility
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                setShowcaseActive(false);
            } else {
                setShowcaseActive(true);
            }
        };

        // Add scroll listener
        window.addEventListener('scroll', handleScroll);

        // Clean up listener on unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []); // Empty dependency array since we don't use any external values

    return (
        <div
            className={clsx([
                "landing-page relative",
                isAuthPage ? "h-screen" : "",
                "before:content-[''] before:w-screen before:h-screen before:fixed before:bg-slate-100 before:z-[-1]",
                !showcaseActive && "landing-page--scrolled",
            ])}
        >
            <div
                className={clsx([
                    "relative group background overflow-x-hidden",
                    "h-full ",
                    "before:content-[''] before:w-screen before:h-screen before:rounded-[0_0_50%] [&.background--hidden]:before:from-slate-100 [&.background--hidden]:before:to-transparent before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 before:absolute before:z-[-1] before:transition-colors before:ease-in-out before:duration-300",
                    "after:content-[''] after:z-[-1] after:h-screen after:w-screen [&.background--hidden]:after:opacity-0 after:transition-[opacity,height] after:ease-in-out after:duration-300 after:top-0 after:fixed after:bg-texture-white after:bg-contain after:bg-fixed after:bg-[center_-25rem] after:bg-no-repeat",
                    topBarActive && "background--hidden",
                ])}
            >
                {/* Usar TopBar condicional según la página */}
                 <TopBar />
                {/* h-[100vh] tener cuidado con esto, me hizo tener 2 scrolls bar en la pagina*/}
                <div className={"container relative z-10 pt-[100px] lg:pt-40 min-h-screen"}>
                    <Outlet/>
                </div>
            </div>
        </div>
    );
}


export default External;
