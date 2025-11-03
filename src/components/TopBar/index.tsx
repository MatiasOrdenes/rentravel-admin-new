import Lucide from "@/components/Base/Lucide";
import Breadcrumb from "@/components/TopBar/Breadcrumb";
import QuickSearch from "@/components/TopBar/QuickSearch";
import UserMenu from "@/components/TopBar/UserMenu"
import React, {useState} from "react";

type TopBarProps = {
    setActiveMobileMenu: (val: boolean) => void;
    requestFullscreen : () => void
};

function Main({
    setActiveMobileMenu,
    requestFullscreen
} : TopBarProps) {
    const [quickSearch, setQuickSearch] = useState(false);


    return (
        <>
            <div
                className="
              absolute inset-x-0 h-full mx-5 box
              before:content-[''] before:z-[-1] before:inset-x-4 before:shadow-sm before:h-full before:bg-slate-50 before:border before:border-slate-200 before:absolute before:rounded-lg before:mx-auto before:top-0 before:mt-3 before:dark:bg-darkmode-600/70 before:dark:border-darkmode-500/60
            "
            >
                <div className="flex items-center w-full h-full px-5">
                    <div className="flex items-center gap-1 xl:hidden">
                        <a
                            href=""
                            onClick={(event) => {
                                event.preventDefault();
                                setActiveMobileMenu(true);
                            }}
                            className="p-2 rounded-full hover:bg-slate-100"
                        >
                            <Lucide icon="AlignJustify" className="w-[18px] h-[18px]" />
                        </a>
                        <a
                            href=""
                            className="p-2 rounded-full hover:bg-slate-100"
                            onClick={(e) => {
                                e.preventDefault();
                                setQuickSearch(true);
                            }}
                        >
                            <Lucide icon="Search" className="w-[18px] h-[18px]" />
                        </a>
                    </div>
                    {/* BEGIN: Breadcrumb */}
                    <Breadcrumb />
                    {/* END: Breadcrumb */}
                    {/* BEGIN: Search */}
                    <QuickSearch quickSearch={quickSearch} setQuickSearch={setQuickSearch} />
                    {/* END: Search */}
                    {/* BEGIN: Notification & User Menu */}
                    <div className="flex items-center flex-1">
                        <div className="flex items-center gap-1 ml-auto">
                        {/* Botón pantalla completa */}
                            <a
                                href="#"
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-darkmode-400"
                                onClick={(e) => {
                                    e.preventDefault();
                                    requestFullscreen();
                                }}
                            >
                                <Lucide icon="Expand" className="w-[18px] h-[18px]" />
                            </a>
                            <UserMenu/>
                        </div>
                    </div>
                    {/* END: Notification & User Menu */}
                </div>
            </div>
        </>
    );
}

export default Main;