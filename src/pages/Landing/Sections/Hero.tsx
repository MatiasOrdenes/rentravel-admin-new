import clsx from "clsx";

import Lucide from "@/components/Base/Lucide";
import users from "@/fakers/users";
import Tippy from "@/components/Base/Tippy";
import _ from "lodash";
import messages from "@/fakers/messages";
import {colorSchemes} from "@/stores/colorSchemeSlice";
import activities from "@/fakers/activities";

import Button from "@/components/Base/Button";
import {Link} from "react-router-dom";
import { Menu } from "@/components/Base/Headless";
import { FormInput } from "@/components/Base/Form";
import {useTranslation} from "react-i18next";
function Hero() {
    const {t} = useTranslation("external");
    return (
        <>
            <div className="flex flex-col items-center">
                <div className="text-5xl leading-[1.2] text-center text-white group-[.background--hidden]:text-slate-600 font-medium">
                    {t("hero-section.title")}
                    <div>{t("hero-section.subtitle")}</div>
                </div>
                <div className="mt-4 text-lg leading-[1.75] text-center text-white/70 group-[.background--hidden]:text-slate-600/70 px-10 md:px-0">
                    {t("hero-section.description")}
                </div>
                <Link to="/">
                    <Button
                        rounded
                        className="zoom-in px-7 py-3 mt-8 text-white bg-white/10 border-white/10 group-[.background--hidden]:bg-primary group-[.background--hidden]:border-primary text-[0.94rem]"
                    >
                        {t("hero-section.view-demo")}
                    </Button>
                </Link>
                <div className="grid w-full gap-5 px-5 sm:px-24 lg:px-20 lg:grid-cols-3 landing-page__showcase">
                    <div className="flex flex-col gap-7">
                        <div className="p-5 box box--stacked">
                            <div className="flex flex-col items-center">
                                <div className="flex items-center gap-8">
                                    <Tippy
                                        as="a"
                                        className="flex relative items-center justify-center border rounded-full w-11 h-11 border-primary/[0.25] bg-primary/[0.03]"
                                        content={users.fakeUsers()[0].email}
                                    >
                                        <Lucide
                                            icon="SkipBack"
                                            className="w-4 h-4 text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                    <div className="w-28 h-28 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70">
                                        <img
                                            alt="Tailwise - Admin Dashboard Template"
                                            src={users.fakeUsers()[0].photo}
                                        />
                                    </div>
                                    <Tippy
                                        as="a"
                                        className="flex relative items-center justify-center border rounded-full w-11 h-11 border-primary/[0.25] bg-primary/[0.03]"
                                        content={users.fakeUsers()[0].name}
                                    >
                                        <Lucide
                                            icon="SkipForward"
                                            className="w-4 h-4 text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                </div>
                                <div className="mt-4 text-base font-medium">Cancer</div>
                                <div className="text-slate-500 mt-0.5">
                                    My Chemical Romance
                                </div>
                                <div className="flex items-center w-full gap-3 mt-5">
                                    <div className="text-xs text-slate-500">0:00</div>
                                    <div className="flex w-full h-2 border rounded bg-slate-100">
                                        <Tippy
                                            as="div"
                                            content="Heart Disease"
                                            className="h-full first:rounded-l last:rounded-r border border-primary/50 bg-primary/50 w-[35%]"
                                        ></Tippy>
                                    </div>
                                    <div className="text-xs text-slate-500">2:42</div>
                                </div>
                            </div>
                        </div>
                        <div className="p-1 box box--stacked">
                            <div className="flex flex-col items-center p-4 rounded-lg bg-gradient-to-r from-theme-2/[0.85] to-theme-1/[0.85]">
                                <div className="flex w-full">
                                    <div className="mr-auto text-white">Day</div>
                                    <Menu className="mr-1">
                                        <Menu.Button className="w-5 h-5 text-slate-500">
                                            <Lucide
                                                icon="EllipsisVertical"
                                                className="w-6 h-6 stroke-white/70 fill-white/70"
                                            />
                                        </Menu.Button>
                                        <Menu.Items className="w-40">
                                            <Menu.Item>
                                                <Lucide icon="Copy" className="w-4 h-4 mr-2" />{" "}
                                                Copy Link
                                            </Menu.Item>
                                            <Menu.Item>
                                                <Lucide icon="Trash" className="w-4 h-4 mr-2" />
                                                Delete
                                            </Menu.Item>
                                        </Menu.Items>
                                    </Menu>
                                </div>
                                <div className="flex items-center mt-10 mb-11">
                                    <div className="flex items-center gap-8">
                                        <div className="flex flex-col items-center">
                                            <div className="text-[2.1rem] font-medium text-white/90">
                                                17°C
                                            </div>
                                            <div className="mt-3.5 text-base text-white/80">
                                                Cloudy
                                            </div>
                                        </div>
                                        <div
                                            className={clsx([
                                                "opacity-[0.95] relative bg-gradient-to-b from-yellow-500 to-orange-500 rounded-full w-8 h-8 -mt-6 ml-10 mr-2",
                                                "before:content-[''] before:w-14 before:h-14 before:bg-white before:rounded-full before:absolute before:top-0 before:right-0 before:mr-4 before:-mt-1",
                                                "after:content-[''] after:w-8 after:h-8 after:bg-white after:rounded-full after:absolute after:top-0 after:right-0 after:mt-5 after:-mr-2",
                                            ])}
                                        >
                                            <div className="absolute bottom-0 right-0 w-10 h-5 mr-1.5 -mb-5 bg-white"></div>
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    className="px-10 mb-5 bg-white/20 border-white/50"
                                    rounded
                                >
                                    <Lucide
                                        icon="ChevronDown"
                                        className="stroke-[1.3] text-white w-5 h-5"
                                    />
                                </Button>
                            </div>
                        </div>
                        <div className="p-5 box box--stacked">
                            <div className="relative">
                                <FormInput
                                    type="text"
                                    className="pr-11"
                                    rounded
                                    placeholder="Search members..."
                                />
                                <div className="absolute inset-y-0 right-0 flex items-center justify-center w-11">
                                    <Lucide
                                        icon="Search"
                                        className="stroke-[1.3] w-4 h-4 text-slate-400"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col mt-3.5 gap-2">
                                {_.take(users.fakeUsers(), 4).map((faker, fakerKey) => (
                                    <div
                                        className="hover:bg-slate-50 transition-all rounded-lg cursor-pointer px-2 -mx-2 py-1.5 flex items-center gap-3.5"
                                        key={fakerKey}
                                    >
                                        <div>
                                            <div className="w-10 h-10 overflow-hidden border-2 rounded-full image-fit border-slate-200/70">
                                                <img
                                                    alt="Tailwise - Admin Dashboard Template"
                                                    src={faker.photo}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-medium">{faker.name}</div>
                                            <div className="mt-1 text-xs text-slate-500">
                                                {faker.position}
                                            </div>
                                        </div>
                                        <div className="flex gap-2.5 ml-auto">
                                            <Tippy
                                                as="a"
                                                className="flex items-center justify-center border rounded-full w-7 h-7 border-primary/40 bg-primary/5"
                                                content="Call"
                                            >
                                                <Lucide
                                                    icon="Phone"
                                                    className="w-3 h-3 text-primary fill-primary/10"
                                                />
                                            </Tippy>
                                            <Tippy
                                                as="a"
                                                className="flex items-center justify-center border rounded-full w-7 h-7 border-primary/40 bg-primary/5"
                                                content="Send a message"
                                            >
                                                <Lucide
                                                    icon="Mail"
                                                    className="w-3 h-3 text-primary fill-primary/10"
                                                />
                                            </Tippy>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col lg:-mt-10 gap-7">
                        <div className="p-5 box box--stacked">
                            <div className="flex flex-col items-center my-1">
                                <div
                                    className={clsx([
                                        "relative flex items-end rounded-full w-48 h-48 bg-gradient-to-r from-slate-100 via-theme-1 to-theme-2",
                                        "before:content-[''] before:w-1.5 before:h-2 before:absolute before:bg-white before:inset-y-0 before:my-auto before:right-0",
                                        "after:content-[''] after:w-2 after:h-1.5 after:absolute after:bg-white after:inset-x-0 after:mx-auto after:top-0",
                                    ])}
                                >
                                    <div className="bg-white rounded-full w-[97%] h-[97%] ml-0.5 mb-0.5 flex items-center justify-center">
                                        <div>
                                            <div className="w-32 h-32 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70 -mt-1 -mr-1">
                                                <img
                                                    alt="Tailwise - Admin Dashboard Template"
                                                    src={users.fakeUsers()[0].photo}
                                                />
                                            </div>
                                        </div>
                                        <div className="absolute left-0 w-6 h-6 overflow-hidden border rounded-full image-fit border-slate-200/70 -ml-2.5">
                                            <img
                                                alt="Tailwise - Admin Dashboard Template"
                                                src={users.fakeUsers()[0].photo}
                                            />
                                        </div>
                                        <div className="absolute bottom-0 left-0 w-8 h-8 mb-2.5 ml-2.5 overflow-hidden border rounded-full image-fit border-slate-200/70">
                                            <img
                                                alt="Tailwise - Admin Dashboard Template"
                                                src={users.fakeUsers()[0].photo}
                                            />
                                        </div>
                                        <Tippy
                                            as="a"
                                            className="absolute bottom-0 flex items-center justify-center w-12 h-12 -mb-5 border border-transparent rounded-full box bg-gradient-to-b from-theme-1/90 to-theme-2/90"
                                            content="Play"
                                        >
                                            <Lucide
                                                icon="Play"
                                                className="w-5 h-5 stroke-[0.9] text-white fill-white/5 -mr-1"
                                            />
                                        </Tippy>
                                    </div>
                                </div>
                                <div className="mt-10 text-base font-medium">
                                    Subscription Box
                                </div>
                                <div className="text-slate-500 mt-1.5 text-center mx-5">
                                    The gift that keeps on grooving. Subscribe to Music Box
                                    for curated music surprises.
                                </div>
                                <Button
                                    type="button"
                                    variant="primary"
                                    rounded
                                    className="w-full mt-5"
                                >
                                    <Lucide
                                        icon="Send"
                                        className="w-4 h-4 stroke-[1.3] mr-2"
                                    />
                                    Subscribe Now
                                </Button>
                            </div>
                        </div>
                        <div className="p-5 box box--stacked">
                            <div className="flex items-center gap-3.5">
                                <div>
                                    <div className="w-14 h-14 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70">
                                        <img
                                            alt="Tailwise - Admin Dashboard Template"
                                            src={users.fakeUsers()[0].photo}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="text-base font-medium truncate max-w-[9rem] md:max-w-none">
                                        {users.fakeUsers()[0].name}
                                    </div>
                                    <div className="text-slate-500 mt-0.5">
                                        {users.fakeUsers()[0].position}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center w-full gap-3 mt-5">
                                <div className="flex w-full h-2 border rounded bg-slate-100">
                                    <Tippy
                                        as="div"
                                        content="Heart Disease"
                                        className="h-full first:rounded-l last:rounded-r border border-primary/50 bg-primary/50 w-[35%]"
                                    ></Tippy>
                                </div>
                                <div className="text-xs text-slate-500">45%</div>
                            </div>
                        </div>
                        <div className="p-5 box box--stacked">
                            <div className="flex flex-col items-center pb-8 mb-5 border-b border-dashed">
                                <div className="max-w-[17rem] text-base font-medium truncate">
                                    Hi, {users.fakeUsers()[0].name}
                                </div>
                                <div className="text-slate-500 mt-0.5">
                                    Your food is getting ready in
                                </div>
                                <div className="flex items-center gap-4 mt-8">
                                    <div className="w-10">
                                        <div className={"h-[37px]"}></div>
                                    </div>
                                    <div className="text-[2.1rem] font-medium opacity-90">
                                        00:32
                                    </div>
                                </div>
                            </div>
                            <div
                                className={clsx([
                                    "flex flex-col gap-5 relative",
                                    "before:content-[''] before:w-px before:h-full before:absolute before:bg-slate-200 before:ml-5",
                                ])}
                            >
                                <div className="flex items-center gap-3.5 relative z-10">
                                    <div>
                                        <div className="flex items-center justify-center w-10 h-10 border-2 rounded-full bg-primary/90 border-slate-200/70">
                                            <Lucide
                                                icon="Cookie"
                                                className="w-4 h-4 text-white fill-white/10"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-medium truncate max-w-[15rem]">
                                            Cooking Kitchen
                                        </div>
                                        <div className="mt-1 text-xs text-slate-500">
                                            Traditional Restaurant
                                        </div>
                                    </div>
                                    <Tippy
                                        as="a"
                                        className="ml-auto flex relative items-center justify-center border rounded-full w-9 h-9 border-primary/[0.25] bg-primary/[0.03]"
                                        content="Send Message"
                                    >
                                        <Lucide
                                            icon="MessagesSquare"
                                            className="w-3.5 h-3.5 text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                </div>
                                <div className="flex items-center gap-3.5 relative z-10">
                                    <div>
                                        <div className="w-10 h-10 overflow-hidden border-2 rounded-full image-fit border-slate-200/70">
                                            <img
                                                alt="Tailwise - Admin Dashboard Template"
                                                src={users.fakeUsers()[0].photo}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-medium truncate max-w-[15rem]">
                                            {users.fakeUsers()[0].name}
                                        </div>
                                        <div className="mt-1 text-xs text-slate-500">
                                            Driver
                                        </div>
                                    </div>
                                    <Tippy
                                        as="a"
                                        className="ml-auto flex relative items-center justify-center border rounded-full w-9 h-9 border-primary/[0.25] bg-primary/[0.03]"
                                        content="Send Message"
                                    >
                                        <Lucide
                                            icon="MessagesSquare"
                                            className="w-3.5 h-3.5 text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                </div>
                                <div className="flex items-center gap-3.5 relative z-10">
                                    <div>
                                        <div className="flex items-center justify-center w-10 h-10 border-2 rounded-full bg-slate-100 border-slate-200/70">
                                            <Lucide
                                                icon="MapPin"
                                                className="w-4 h-4 text-primary fill-primary/10"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-medium truncate max-w-[15rem]">
                                            Delivery
                                        </div>
                                        <div className="mt-1 text-xs text-slate-500">
                                            Driver go to your location
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 mt-7">
                                <Button
                                    rounded
                                    type="button"
                                    variant="outline-primary"
                                    className="w-full"
                                >
                                    Cancel Order
                                </Button>
                                <Button
                                    rounded
                                    type="button"
                                    variant="primary"
                                    className="w-full"
                                >
                                    See Details
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-7">
                        <div className="p-5 box box--stacked">
                            <div className="flex flex-col items-center">
                                <div className="flex items-center w-full px-1">
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-success">
                                        <Lucide
                                            icon="Check"
                                            className="stroke-[1.3] text-white w-4 h-4"
                                        />
                                    </div>
                                    <Menu className="ml-auto mr-1">
                                        <Menu.Button className="w-5 h-5 text-slate-500">
                                            <Lucide
                                                icon="EllipsisVertical"
                                                className="w-6 h-6 stroke-slate-400/70 fill-slate-400/70"
                                            />
                                        </Menu.Button>
                                        <Menu.Items className="w-40">
                                            <Menu.Item>
                                                <Lucide icon="Copy" className="w-4 h-4 mr-2" />{" "}
                                                Copy Link
                                            </Menu.Item>
                                            <Menu.Item>
                                                <Lucide icon="Trash" className="w-4 h-4 mr-2" />
                                                Delete
                                            </Menu.Item>
                                        </Menu.Items>
                                    </Menu>
                                </div>
                                <div className="mt-5">
                                    <div className="w-28 h-28 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70">
                                        <img
                                            alt="Tailwise - Admin Dashboard Template"
                                            src={users.fakeUsers()[0].photo}
                                        />
                                    </div>
                                </div>
                                <div className="mt-3.5 text-base font-medium">
                                    {users.fakeUsers()[0].name}
                                </div>
                                <div className="text-slate-500 mt-0.5">
                                    {users.fakeUsers()[0].department}
                                </div>
                                <div className="flex items-center gap-3 mt-5">
                                    <div className="flex items-center text-xs font-medium rounded-md text-primary bg-primary/10 border border-primary/10 px-2 py-0.5">
                          <span className="-mt-px">
                            {_.random(10, 120)} Active Tasks
                          </span>
                                    </div>
                                    <div className="ml-auto flex items-center text-xs font-medium rounded-md text-success bg-success/10 border border-success/10 px-2 py-0.5">
                          <span className="-mt-px">
                            {_.random(10, 20)} Completed
                          </span>
                                    </div>
                                </div>
                                <Button
                                    type="button"
                                    rounded
                                    variant="primary"
                                    className="w-full mt-10"
                                >
                                    <Lucide
                                        icon="Send"
                                        className="w-4 h-4 stroke-[1.3] mr-2"
                                    />
                                    Assign to Task
                                </Button>
                            </div>
                        </div>
                        <div className="p-1 box box--stacked">
                            <div className="flex items-center gap-3.5 bg-gradient-to-r from-theme-2/[0.85] to-theme-1/[0.85] p-4 rounded-lg">
                                <div>
                                    <div className="w-14 h-14 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70">
                                        <img
                                            alt="Tailwise - Admin Dashboard Template"
                                            src={users.fakeUsers()[0].photo}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="text-base font-medium text-white">
                                        {users.fakeUsers()[0].name}
                                    </div>
                                    <div className="text-slate-500 mt-0.5 text-white/80">
                                        {activities.fakeActivities()[0].activity}
                                    </div>
                                    <div className="mt-1 text-white/80">
                                        {activities.fakeActivities()[0].date}
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-auto">
                                    <Tippy
                                        as="a"
                                        className="flex items-center justify-center border rounded-full w-9 h-9 border-white/40 bg-white/5"
                                        content="Send a message"
                                    >
                                        <Lucide
                                            icon="ChevronRight"
                                            className="w-4 h-4 text-white fill-white/10"
                                        />
                                    </Tippy>
                                </div>
                            </div>
                        </div>
                        <div className="p-5 box box--stacked">
                            <div className="flex flex-col items-center my-1">
                                <div>
                                    <div className="w-28 h-28 overflow-hidden rounded-full image-fit border-[3px] border-slate-200/70">
                                        <img
                                            alt="Tailwise - Admin Dashboard Template"
                                            src={users.fakeUsers()[0].photo}
                                        />
                                    </div>
                                </div>
                                <div className="mt-3.5 text-base font-medium">Cancer</div>
                                <div className="text-slate-500 mt-0.5">
                                    My Chemical Romance
                                </div>
                                <div className="flex items-center justify-center h-10 gap-1 mt-4">
                                    <div className="w-0.5 h-[15%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[25%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[35%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[45%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[30%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[20%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[25%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[35%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[45%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[30%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[50%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[70%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70 active"></div>
                                    <div className="w-0.5 h-[100%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[90%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[70%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[50%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[30%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[45%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[35%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[25%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[15%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[15%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[25%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[35%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[45%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[40%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[30%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                    <div className="w-0.5 h-[20%] rounded-full bg-slate-300/80 [&.active]:bg-gradient-to-b [&.active]:from-theme-1/70 [&.active]:to-theme-2/70"></div>
                                </div>
                                <div className="flex items-center gap-3.5 mt-5">
                                    <Tippy
                                        as="a"
                                        className="flex items-center justify-center border rounded-full w-9 h-9 border-primary/[0.15] box bg-primary/5"
                                        content="Skip Back"
                                    >
                                        <Lucide
                                            icon="SkipBack"
                                            className="w-4 h-4 stroke-[1.3] text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                    <Tippy
                                        as="a"
                                        className="flex items-center justify-center w-12 h-12 border border-transparent rounded-full box bg-gradient-to-b from-theme-1/90 to-theme-2/90"
                                        content="Play"
                                    >
                                        <Lucide
                                            icon="Play"
                                            className="w-5 h-5 stroke-[0.9] text-white fill-white/5 -mr-1"
                                        />
                                    </Tippy>
                                    <Tippy
                                        as="a"
                                        className="flex items-center justify-center border rounded-full w-9 h-9 border-primary/[0.15] box bg-primary/5"
                                        content="Skip Forward"
                                    >
                                        <Lucide
                                            icon="SkipForward"
                                            className="w-4 h-4 stroke-[1.3] text-primary fill-primary/5"
                                        />
                                    </Tippy>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;