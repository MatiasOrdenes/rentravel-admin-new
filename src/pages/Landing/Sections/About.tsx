import clsx from "clsx";
import Lucide from "@/components/Base/Lucide";
import {Link} from "react-router-dom";
import users from "@/fakers/users";
import Tippy from "@/components/Base/Tippy";
import _ from "lodash";
import messages from "@/fakers/messages";
import {  FormTextarea } from "@/components/Base/Form";
import Button from "@/components/Base/Button";

import {
    setColorScheme,
    colorSchemes,
    ColorSchemes, selectColorScheme,
} from "@/stores/colorSchemeSlice";
import {useState} from "react";
import {useAppSelector} from "@/stores/hooks";
import {useTranslation} from "react-i18next";
function About() {
    const {t} = useTranslation("external");
    const activeColorScheme = useAppSelector(selectColorScheme);
    const [tempActiveColorScheme, setTempActiveColorScheme] =
        useState(activeColorScheme);

    return (
        <>
            <div className="flex flex-col items-center w-full" id="about">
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
                        {t("about-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("about-section.description")}
                </div>
                <div className="grid w-full grid-cols-6 gap-5 px-10 mt-10 sm:px-20">
                    <div className="col-span-6 mt-2 md:col-span-3 lg:col-span-2">
                        <div className="p-1 box box--stacked border-theme-1/50">
                            <div className="p-4 rounded-lg bg-gradient-to-b from-theme-1/90 to-theme-2/90">
                                <div className="flex items-center gap-3.5">
                                    <div>
                                        <div className="overflow-hidden border-2 rounded-full border-white/20 w-14 h-14 image-fit">
                                            <img
                                                alt="Tailwise - Admin Dashboard Template"
                                                src={users.fakeUsers()[0].photo}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-base font-medium truncate max-w-[8rem] md:max-w-none text-white">
                                            {users.fakeUsers()[0].name}
                                        </div>
                                        <div className="text-white/80 mt-0.5">Available</div>
                                    </div>
                                    <div className="flex items-center ml-auto gap-2.5">
                                        <Tippy
                                            as="a"
                                            className="flex items-center justify-center border rounded-full w-9 h-9 bg-white/5 border-white/[0.13] ml-auto"
                                            content="Make a phone call"
                                        >
                                            <Lucide
                                                icon="Phone"
                                                className="w-4 h-4 text-white fill-white/5"
                                            />
                                        </Tippy>
                                        <Tippy
                                            as="a"
                                            className="flex items-center justify-center border rounded-full w-9 h-9 bg-white/5 border-white/[0.13] ml-auto"
                                            content="Make a phone call"
                                        >
                                            <Lucide
                                                icon="Settings"
                                                className="w-4 h-4 text-white fill-white/5"
                                            />
                                        </Tippy>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2.5 border-y border-dashed border-white/20 py-5 my-5">
                                    {_.take(messages.fakeMessages(), 2).map(
                                        (faker, fakerKey) => (
                                            <div
                                                key={fakerKey}
                                                className={clsx([
                                                    "mr-auto border px-4 py-3 rounded-r-xl rounded-bl-xl bg-white/5 border-white/[0.13] text-white [&.right]:text-right [&.right]:mr-0 [&.right]:ml-auto [&.right]:rounded-l-xl [&.right]:rounded-tr-none",
                                                    { right: [0, 0, 1, 1, 1][_.random(0, 5)] },
                                                ])}
                                            >
                                                <div>{faker.content}</div>
                                                <div className="mt-1 text-xs text-white/60">
                                                    {faker.time}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                                <div className="relative">
                                    <FormTextarea
                                        className="-mb-1.5 pr-16 rounded-xl resize-none bg-white/5 border-white/[0.13] text-white placeholder:text-white/50"
                                        placeholder="Type a message..."
                                    />
                                    <div className="absolute inset-y-0 right-0 flex items-center justify-center w-[3.8rem]">
                                        <a
                                            href=""
                                            className="flex items-center justify-center rounded-full cursor-pointer bg-white/5 border-white/[0.13] w-9 h-9 box"
                                        >
                                            <Lucide
                                                icon="Send"
                                                className="stroke-[1.3] w-4 h-4 -ml-0.5 text-white/70"
                                            />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-6 row-start-1 lg:row-start-auto lg:col-span-2">
                        <div className="px-5 py-6 box box--stacked border-theme-1/60 bg-gradient-to-b from-slate-50 to-transparent">
                            <div className="grid grid-cols-3 gap-x-2 gap-y-2.5">
                                {colorSchemes.map((colorScheme, colorKey) => (
                                    <Tippy
                                        className={clsx([
                                            "p-1 rounded-full box border-2 cursor-pointer",
                                            tempActiveColorScheme == colorScheme &&
                                            "border-theme-1/60",
                                        ])}
                                        key={colorKey}
                                        onClick={() => {/* switchColor functionality */}}
                                        content={`Color Scheme ${colorKey + 1}`}
                                    >
                                        <div className="h-8 overflow-hidden rounded-full">
                                            <div className="flex items-center h-full gap-1 -mx-2">
                                                <div
                                                    className={clsx([
                                                        "w-1/2 h-[240%] bg-theme-1 rotate-12",
                                                        colorScheme,
                                                    ])}
                                                ></div>
                                                <div
                                                    className={clsx([
                                                        "w-1/2 h-[240%] bg-theme-2 rotate-12",
                                                        colorScheme,
                                                    ])}
                                                ></div>
                                            </div>
                                        </div>
                                    </Tippy>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="col-span-6 mt-2 md:col-span-3 lg:col-span-2">
                        <div className="p-1 box box--stacked border-theme-1/50">
                            <div className="p-4 rounded-lg bg-gradient-to-b from-theme-1/90 to-theme-2/90">
                                <div className="flex flex-col items-center">
                                    <div className="relative w-40 h-40 mt-1.5">
                                        <div className="w-40 h-40 overflow-hidden rounded-full image-fit border-[3px] border-white/20">
                                            <img
                                                alt="Tailwise - Admin Dashboard Template"
                                                src={users.fakeUsers()[0].photo}
                                            />
                                        </div>
                                        <Lucide
                                            icon="CheckCheck"
                                            className="w-9 h-9 stroke-[1.3] absolute text-white fill-white/10 rounded-full box p-2 top-0 left-0 mt-7 -ml-2.5 bg-theme-1/70 border-2 border-white/20"
                                        />
                                        <Lucide
                                            icon="Zap"
                                            className="w-9 h-9 stroke-[1.3] absolute text-white fill-white/10 rounded-full box p-2 bottom-0 right-0 mb-7 -mr-2.5 bg-theme-1/70 border-2 border-white/20"
                                        />
                                    </div>
                                    <div className="mt-4 text-white/80">Welcome Back</div>
                                    <div className="text-base text-white font-medium mt-0.5">
                                        {users.fakeUsers()[0].name}
                                    </div>
                                    <Button
                                        type="button"
                                        rounded
                                        variant="primary"
                                        className="w-full mt-5 bg-white/5 border-white/[0.15]"
                                    >
                                        <Lucide
                                            icon="Send"
                                            className="w-4 h-4 stroke-[1.3] mr-2"
                                        />
                                        Continue
                                    </Button>
                                    <Button
                                        rounded
                                        type="button"
                                        variant="outline-primary"
                                        className="w-full mt-2 border-white/[0.15] text-white"
                                    >
                                        Dismiss
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;