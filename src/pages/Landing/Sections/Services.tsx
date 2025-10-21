import clsx from "clsx";
import {useTranslation} from "react-i18next";

function Services () {
    const {t} = useTranslation("external");

    const frameworkImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/frameworks/*.{jpg,jpeg,png,svg}", { eager: true });
    return (
        <>
            <div className="flex flex-col items-center w-full" id="frameworks">
                <div
                    className={clsx([
                        "text-3xl font-medium relative",
                        "before:content-[''] before:bg-gradient-to-b before:from-transparent before:via-slate-100/80 before:to-slate-100 before:inset-0 before:absolute before:h-[360%] before:w-[150%] before:-mt-[4.5rem] before:-ml-[25%]",
                    ])}
                >
                    <div className="absolute inset-x-0 w-48 h-48 mx-auto rounded-full -mt-36 z-[-1]">
                        <div className="absolute inset-y-0 w-1/2 my-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-1/2 rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-x-0 bottom-0 w-1/2 mx-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-1/2 rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-y-0 right-0 w-1/2 my-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                        <div className="absolute inset-x-0 top-0 w-1/2 mx-auto rounded-full bg-gradient-to-b from-transparent to-theme-1/[0.05] border-theme-1/[0.13] border h-1/2"></div>
                    </div>
                    <div className="relative text-center z-5 text-theme-1">
                        {t("services-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("services-section.description")}
                </div>
                <div className="-mx-2.5 mt-10 px-10 sm:px-20">
                    <div className="flex flex-wrap justify-center w-full gap-y-8">
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/react.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">
                                    React 18+
                                </div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    React 18+ brings the latest advancements to the React
                                    library, offering improved features and optimizations to
                                    empower your development projects.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/tailwindcss.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">
                                    TailwindCSS 3
                                </div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    TailwindCSS 3 introduces the newest features and
                                    enhancements, further expanding the capabilities of the
                                    popular utility-first CSS framework.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/vite.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">Vite 3</div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    Vite 3 is the latest iteration of the Vite JavaScript
                                    build tool, bringing a range of performance improvements
                                    and new features to accelerate your development process.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/headlessui.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">
                                    Headless UI
                                </div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    Headless UI is a set of completely unstyled, fully
                                    accessible UI components, designed to integrate
                                    seamlessly with your design system or style. It allows
                                    you to build fully customized UI.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/reduxtoolkit.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">
                                    Redux Toolkit
                                </div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    Redux Toolkit is the official, opinionated,
                                    batteries-included toolset for efficient Redux
                                    development. It simplifies the Redux workflow for
                                    managing your application's state.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/typescript.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">
                                    Typescript
                                </div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    TypeScript is a superset of JavaScript that provides
                                    static typing, enabling developers to catch errors and
                                    bugs in their code early in the development process.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/postcss.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">PostCSS</div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    PostCSS is a tool for transforming CSS with JavaScript
                                    plugins. These plugins can lint your CSS, support
                                    variables and mixins, transpile future CSS syntax,
                                    inline images, and more.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/chartjs.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">ChartJs</div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    Chart.js is a JavaScript library that allows you to
                                    create various types of charts and graphs on web pages.
                                    It is an easy-to-use and flexible library that supports
                                    different chart types.
                                </div>
                            </div>
                        </div>
                        <div className="sm:w-1/2 lg:w-1/3 px-2.5">
                            <div className="flex flex-col items-center p-5 box box--stacked">
                                <div className="w-12 h-12">
                                    <img
                                        src={
                                            frameworkImageAssets[
                                                `/src/assets/images/frameworks/ckeditor.png`
                                                ].default
                                        }
                                    />
                                </div>
                                <div className="mt-4 text-base font-medium">CKEditor</div>
                                <div className="pb-2 mt-2 leading-relaxed text-center text-slate-500">
                                    CKEditor is a popular rich text editor for the web,
                                    known for its flexibility and feature-rich capabilities.
                                    It allows users to create and edit content with a wide
                                    range of formatting options.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Services;