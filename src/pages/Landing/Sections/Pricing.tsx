import clsx from "clsx";
import Tippy from "@/components/Base/Tippy";
import Lucide from "@/components/Base/Lucide";
import Button from "@/components/Base/Button";
import {useTranslation} from "react-i18next";

function Pricing() {
    const {t} = useTranslation("external");
    return (
        <>
            <div className="flex flex-col items-center w-full" id="pricing">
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
                        {t("pricing-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("pricing-section.description")}
                </div>
                <div className="flex w-full px-10 mt-10 md:px-24 gap-7">
                    <div className="flex flex-col w-full lg:flex-row box box--stacked">
                        <div className="w-full pt-5 lg:pt-[137px]">
                            <div className="px-5 py-5">
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start bg-slate-100/60">
                                    Number of end products
                                </div>
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start">
                                    Use in a single end product
                                </div>
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start bg-slate-100/60">
                                    Use in a free end product
                                    <Tippy as="a" content="More than one end user allowed">
                                        <Lucide
                                            className="w-4 h-4 ml-2 stroke-[1.3] text-slate-500"
                                            icon="Info"
                                        />
                                    </Tippy>
                                </div>
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start">
                                    Use in an end product that's sold
                                </div>
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start bg-slate-100/60">
                                    On-demand products/services
                                    <Tippy
                                        as="a"
                                        content="E.g. 'made to order' or 'create your own' apps and sites"
                                    >
                                        <Lucide
                                            className="w-4 h-4 ml-2 stroke-[1.3] text-slate-500"
                                            icon="Info"
                                        />
                                    </Tippy>
                                </div>
                                <div className="flex items-center justify-center px-5 py-4 font-medium rounded-md lg:justify-start">
                                    Use in stock items/templates
                                </div>
                            </div>
                        </div>
                        <div className="border-l border-dashed"></div>
                        <div className="flex flex-col flex-none p-5 lg:w-72">
                            <div className="flex flex-col items-center gap-4 pt-3 pb-6 border-b border-dashed">
                                <div className="flex items-center justify-center w-10 h-10 border rounded-full border-primary/10 bg-primary/10">
                                    <Lucide
                                        icon="Zap"
                                        className="w-4 h-4 text-primary fill-primary/10"
                                    />
                                </div>
                                <div className="text-base font-medium">
                                    Regular License
                                </div>
                            </div>
                            <div className="flex flex-col items-center py-5 mb-5 border-b border-dashed">
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center h-6 px-10 text-xs font-medium text-center">
                                        <div className="-mt-0.5">1</div>
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-primary/80 border-primary">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-primary/80 border-primary">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-danger/80 border-danger">
                                        <Lucide
                                            icon="X"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center h-6 px-10 text-xs font-medium text-center">
                                        <div className="-mt-0.5">
                                            One license per each customized end product
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-danger/80 border-danger">
                                        <Lucide
                                            icon="X"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="text-2xl font-medium text-center">$25</div>
                            <Button
                                as="a"
                                target="_blank"
                                href="https://themeforest.net/item/tailwise-intuitive-tailwind-dashboard-kit/48659596"
                                rounded
                                variant="primary"
                                className="mt-5"
                            >
                                Choose
                            </Button>
                        </div>
                        <div className="border-l border-dashed"></div>
                        <div className="flex flex-col flex-none p-5 lg:w-72">
                            <div className="flex flex-col items-center gap-4 pt-3 pb-6 border-b border-dashed">
                                <div className="flex items-center justify-center w-10 h-10 border rounded-full border-primary/10 bg-primary/10">
                                    <Lucide
                                        icon="ShieldCheck"
                                        className="w-4 h-4 text-primary fill-primary/10"
                                    />
                                </div>
                                <div className="text-base font-medium">
                                    Extended License
                                </div>
                            </div>
                            <div className="flex flex-col items-center py-5 mb-5 border-b border-dashed">
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center h-6 px-10 text-xs font-medium text-center">
                                        <div className="-mt-0.5">1</div>
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-primary/80 border-primary">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-primary/80 border-primary">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-primary/80 border-primary">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md bg-slate-100/60">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-danger/80 border-danger">
                                        <Lucide
                                            icon="X"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-full py-3.5 rounded-md">
                                    <div className="flex items-center justify-center w-6 h-6 border rounded-full bg-danger/80 border-danger">
                                        <Lucide
                                            icon="X"
                                            className="stroke-[2] text-white w-3.5 h-3.5"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="text-2xl font-medium text-center">$799</div>
                            <Button
                                as="a"
                                target="_blank"
                                href="https://themeforest.net/item/tailwise-intuitive-tailwind-dashboard-kit/48659596"
                                rounded
                                variant="primary"
                                className="mt-5"
                            >
                                Choose
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Pricing;