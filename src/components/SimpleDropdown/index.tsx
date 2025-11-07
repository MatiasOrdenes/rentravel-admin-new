import Lucide, {icons} from "@/components/Base/Lucide";
import React, {useEffect, useRef, useState} from "react";
import { slideDown } from "@/utils/helper";
import {Menu} from "@headlessui/react";
import {createPortal} from "react-dom";
import clsx from "clsx";

type SimpleDropdownAction = {
    label : string,
    onClick : () => void,
    disabled : boolean,
    icon?: keyof typeof icons;
}

type SimpleDropdownProps = {
    actions : SimpleDropdownAction[]
}

function SimpleDropdown({actions} : SimpleDropdownProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [dropdownCoords, setDropdownCoords] = useState<{ top: number; left: number } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [openMenu, setOpenMenu] = useState(false);

    function handleOpenMenu() {
        if (buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            setDropdownCoords({
                top: rect.bottom + window.scrollY + 1,
                left: rect.left + window.scrollX - 135,
            });
            setOpenMenu(true);
        }
    }

    function handleCloseMenu() {
        setDropdownCoords(null);
        setOpenMenu(false);
    }

    useEffect(() => {
        if (!openMenu) return;

        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                handleCloseMenu();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openMenu]);

    useEffect(() => {
        if (openMenu && menuRef.current) {
            slideDown(menuRef.current, 200);
        }
    }, [openMenu]);

    return (
        <div className="flex items-center justify-center w-full h-full">
            <Menu as="div" className="relative z-10">
                {({ _open }) => (
                    <>
                        <Menu.Button
                            as="button"
                            ref={buttonRef}
                            onClick={openMenu ? handleCloseMenu : handleOpenMenu}
                            className="rounded-md p-1 dark:bg-primary"
                        >
                            <Lucide icon="EllipsisVertical" className="w-4 h-4" />
                        </Menu.Button>
                        {openMenu && dropdownCoords &&
                            createPortal(
                                <Menu.Items
                                    static
                                    ref={menuRef}
                                    className="absolute min-w-[10rem] bg-white dark:bg-darkmode-600 border rounded-md shadow-lg z-[9999] flex flex-col overflow-hidden"
                                    style={{
                                        top: dropdownCoords.top,
                                        left: dropdownCoords.left,
                                        position: "absolute",
                                    }}
                                >

                                    {actions.map((action, i) => {
                                        return (
                                            <Menu.Item key={i} disabled={action.disabled}>
                                                <button
                                                    disabled={action.disabled}
                                                    className={clsx(
                                                        "w-full text-left px-4 py-2 flex items-center gap-2",
                                                        action.disabled && "text-gray-400 cursor-not-allowed",
                                                    )}
                                                    onClick={e => {
                                                        e.stopPropagation();
                                                        action.onClick();
                                                        handleCloseMenu();
                                                    }}
                                                >
                                                    {action.icon && (
                                                        <Lucide icon={action.icon} className="w-4 h-4" />
                                                    )}
                                                    {action.label}
                                                </button>
                                            </Menu.Item>
                                        );
                                    })}
                                </Menu.Items>,
                                document.body
                            )
                        }
                    </>
                )}
            </Menu>
        </div>
    );
}

export default SimpleDropdown;