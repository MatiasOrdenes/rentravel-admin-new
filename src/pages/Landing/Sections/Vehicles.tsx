import clsx from "clsx";
import {useState} from "react";
import Lucide, {icons} from "@/components/Base/Lucide";
import { Link } from "react-router-dom";
import {useTranslation} from "react-i18next";

function Vehicles() {
    const {t} = useTranslation("external");

    const [groups, setGroups] = useState<
        Array<{
            group: string;
            icon: keyof typeof icons;
            active: boolean;
            pages: Array<{
                name: string;
                pathname: string;
                image: string;
            }>;
        }>
    >([
        {
            group: "Dashboards",
            icon: "CircleGauge",
            active: true,
            pages: [
                {
                    name: "E-Commerce",
                    pathname: "/",
                    image: "dashboard-overview-1",
                },
                {
                    name: "CRM",
                    pathname: "/dashboard-overview-2",
                    image: "dashboard-overview-2",
                },
                {
                    name: "Hospital",
                    pathname: "/dashboard-overview-3",
                    image: "dashboard-overview-3",
                },
                {
                    name: "Factory",
                    pathname: "/dashboard-overview-4",
                    image: "dashboard-overview-4",
                },
                {
                    name: "Banking",
                    pathname: "/dashboard-overview-5",
                    image: "dashboard-overview-5",
                },
                {
                    name: "Cafe",
                    pathname: "/dashboard-overview-6",
                    image: "dashboard-overview-6",
                },
                {
                    name: "Crypto",
                    pathname: "/dashboard-overview-7",
                    image: "dashboard-overview-7",
                },
                {
                    name: "Hotel",
                    pathname: "/dashboard-overview-8",
                    image: "dashboard-overview-8",
                },
            ],
        },
        {
            group: "Apps",
            icon: "Activity",
            active: false,
            pages: [
                {
                    name: "Inbox",
                    pathname: "/inbox",
                    image: "inbox",
                },
                {
                    name: "File Manager List",
                    pathname: "/file-manager-list",
                    image: "file-manager-list",
                },
                {
                    name: "File Manager Grid",
                    pathname: "/file-manager-grid",
                    image: "file-manager-grid",
                },
            ],
        },
        {
            group: "UI Widgets",
            icon: "Album",
            active: false,
            pages: [
                {
                    name: "Creative",
                    pathname: "/creative",
                    image: "creative",
                },
                {
                    name: "Dynamic",
                    pathname: "/dynamic",
                    image: "dynamic",
                },
                {
                    name: "Interactive",
                    pathname: "/interactive",
                    image: "interactive",
                },
            ],
        },
        {
            group: "User Management",
            icon: "BookMarked",
            active: false,
            pages: [
                {
                    name: "Users",
                    pathname: "/users",
                    image: "users",
                },
                {
                    name: "Departments",
                    pathname: "/departments",
                    image: "departments",
                },
                {
                    name: "Add User",
                    pathname: "/add-user",
                    image: "add-user",
                },
            ],
        },
        {
            group: "Personal Dashboard",
            icon: "HardDrive",
            active: false,
            pages: [
                {
                    name: "Profile Overview",
                    pathname: "/profile-overview",
                    image: "profile-overview",
                },
                {
                    name: "Events",
                    pathname: "/profile-overview?page=events",
                    image: "profile-overview-events",
                },
                {
                    name: "Achievements",
                    pathname: "/profile-overview?page=achievements",
                    image: "profile-overview-achievements",
                },
                {
                    name: "Contacts",
                    pathname: "/profile-overview?page=contacts",
                    image: "profile-overview-contacts",
                },
                {
                    name: "Default",
                    pathname: "/profile-overview?page=default",
                    image: "profile-overview-default",
                },
            ],
        },
        {
            group: "General Background",
            icon: "SquareMousePointer",
            active: false,
            pages: [
                {
                    name: "Profile Info",
                    pathname: "/settings",
                    image: "settings",
                },
                {
                    name: "Email Background",
                    pathname: "/settings?page=email-settings",
                    image: "settings-email-settings",
                },
                {
                    name: "Security",
                    pathname: "/settings?page=security",
                    image: "settings-security",
                },
                {
                    name: "Preferences",
                    pathname: "/settings?page=preferences",
                    image: "settings-preferences",
                },
                {
                    name: "Two-factor Authentication",
                    pathname: "/settings?page=two-factor-authentication",
                    image: "settings-two-factor-authentication",
                },
                {
                    name: "Device History",
                    pathname: "/settings?page=device-history",
                    image: "settings-device-history",
                },
                {
                    name: "Notification Background",
                    pathname: "/settings?page=notification-settings",
                    image: "settings-notification-settings",
                },
                {
                    name: "Connected Services",
                    pathname: "/settings?page=connected-services",
                    image: "settings-connected-services",
                },
                {
                    name: "Social Media Links",
                    pathname: "/settings?page=social-media-links",
                    image: "settings-social-media-links",
                },
                {
                    name: "Account Deactivation",
                    pathname: "/settings?page=account-deactivation",
                    image: "settings-account-deactivation",
                },
            ],
        },
        {
            group: "Account",
            icon: "ShieldHalf",
            active: false,
            pages: [
                {
                    name: "Billing",
                    pathname: "/billing",
                    image: "billing",
                },
                {
                    name: "Invoice",
                    pathname: "/invoice",
                    image: "invoice",
                },
            ],
        },
        {
            group: "E-Commerce",
            icon: "Building",
            active: false,
            pages: [
                {
                    name: "Categories",
                    pathname: "/categories",
                    image: "categories",
                },
                {
                    name: "Add Product",
                    pathname: "/add-product",
                    image: "add-product",
                },
                {
                    name: "Product List",
                    pathname: "/product-list",
                    image: "product-list",
                },
                {
                    name: "Product Grid",
                    pathname: "/product-grid",
                    image: "product-grid",
                },
                {
                    name: "Transaction List",
                    pathname: "/transaction-list",
                    image: "transaction-list",
                },
                {
                    name: "Transaction Detail",
                    pathname: "/transaction-detail",
                    image: "transaction-detail",
                },
                {
                    name: "Seller List",
                    pathname: "/seller-list",
                    image: "seller-list",
                },
                {
                    name: "Seller Detail",
                    pathname: "/seller-detail",
                    image: "seller-detail",
                },
                {
                    name: "Reviews",
                    pathname: "/reviews",
                    image: "reviews",
                },
                {
                    name: "Point of Sale",
                    pathname: "/point-of-sale",
                    image: "point-of-sale",
                },
            ],
        },
        {
            group: "Authentications",
            icon: "PanelRightClose",
            active: false,
            pages: [
                {
                    name: "Login",
                    pathname: "/login",
                    image: "login",
                },
                {
                    name: "Register",
                    pathname: "/register",
                    image: "register",
                },
            ],
        },
    ]);


    const setActiveGroup = (e: React.MouseEvent, key: number) => {
        e.preventDefault();

        const computedGroups = groups.map((group, groupKey) => {
            return {
                ...group,
                active: groupKey === key,
            };
        });

        setGroups(computedGroups);
    };

    const pageImageAssets = import.meta.glob<{
        default: string;
    }>("/src/assets/images/pages/*.{jpg,jpeg,png,svg}", { eager: true });
    return (
        <>
            <div
                className="flex flex-col items-center w-full"
                id="pages-layouts"
            >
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
                        {t("vehicles-section.title")}
                    </div>
                </div>
                <div className="relative mt-4 text-base text-center px-14 sm:px-0 text-slate-500/80 z-5">
                    {t("vehicles-section.description")}
                </div>
                <div className="flex flex-col w-full px-10 mt-10 md:px-20 lg:flex-row gap-7">
                    <div className="flex-none lg:w-[19rem]">
                        <div className="flex flex-col gap-5 px-5 py-6 box box--stacked">
                            {groups.map((group, groupKey) => (
                                <a
                                    href=""
                                    onClick={(e) => setActiveGroup(e, groupKey)}
                                    key={groupKey}
                                    className={clsx([
                                        "flex items-center [&.active]:text-primary [&.active]:font-medium",
                                        { active: group.active },
                                    ])}
                                >
                                    <Lucide
                                        icon={group.icon}
                                        className="stroke-[1.3] w-4 h-4 mr-3"
                                    />{" "}
                                    {group.group}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="w-full">
                        <div className="grid w-full sm:grid-cols-2 gap-x-5 gap-y-8">
                            {groups
                                .find((group) => group.active)
                                ?.pages.map((page, pageKey) => (
                                    <div
                                        className="box box--stacked [&_img]:hover:w-[150%] [&_img]:hover:h-[150%]"
                                        key={pageKey}
                                    >
                                        <Link
                                            to={page.pathname}
                                            target="_blank"
                                            className="p-2.5 cursor-pointer block"
                                        >
                                            <div className="h-56 overflow-hidden rounded-lg box cursor-zoom-in">
                                                <img
                                                    className="w-full h-full transition-all duration-300 ease-in-out max-w-none"
                                                    alt="Page Image"
                                                    src={
                                                        pageImageAssets[
                                                            `/src/assets/images/pages/${page.image}.jpg`
                                                            ].default
                                                    }
                                                />
                                            </div>
                                            <div className="flex items-center px-3 py-3 mt-2 font-medium capitalize transition-all duration-300 ease-in-out text-primary">
                                                <div className="flex items-center">
                                                    {page.name}
                                                </div>
                                                <Lucide
                                                    icon="ArrowRight"
                                                    className="w-5 h-5 stroke-[1] ml-auto"
                                                />
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Vehicles;