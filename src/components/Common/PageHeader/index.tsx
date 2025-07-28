import {PageTitle} from "@/types/components/common";
import Lucide from "@/components/Base/Lucide";

function Main ({title, description, icon}: PageTitle) {
    return (
        <>
            <div className="flex flex-col mt-4 md:mt-0 md:h-10 gap-y-3 md:items-center md:flex-row">
                <div className="text-base font-medium group-[.mode--light]:text-white flex">
                    {
                        icon &&
                        <Lucide icon={icon as keyof typeof import("@/components/Base/Lucide").icons
                        } className="w-7 h-7 mr-2 -mt-1" />
                    }
                    {title}
                </div>
                {
                    description &&
                    <>
                        <div className="group-[.mode--light]:text-white/80 mx-3 hidden lg:block">
                            •
                        </div>
                        <div className="group-[.mode--light]:text-white/80 text-slate-500 leading-relaxed hidden lg:block">
                            {description}
                        </div>
                    </>
                }
            </div>
        </>
    );
}

export default Main;
