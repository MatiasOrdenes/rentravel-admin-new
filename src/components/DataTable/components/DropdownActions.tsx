import React, { useRef, useState, useEffect } from "react";
import { Menu } from "@headlessui/react";
import { createPortal } from "react-dom";
import Lucide from "@/components/Base/Lucide";
import { DataTableAction } from "@/components/DataTable/useDataTableService";
import clsx from "clsx";
import { slideDown } from "@/utils/helper";

type DropdownActionProps<T extends Record<string, any>> = {
    actions: DataTableAction<T>[];
    row: T;
    index: number;
    title?: string;
};

// Función helper para resolver valores dinámicos
function resolveActionProp<T extends Record<string, any>, K extends keyof DataTableAction<T>>(
    action: DataTableAction<T>,
    key: K,
    row: T
): any {
    const prop = action[key];
    return typeof prop === "function" ? (prop as any)(row) : prop;
}

export default function DropdownActions<T extends Record<string, any>>({
    actions,
    index,
    title = "",
    row,
}: DropdownActionProps<T>) {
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
        <Menu as="div" className="relative z-10">
            {({ open }) => (
                <>
                    <Menu.Button
                        as="button"
                        ref={buttonRef}
                        onClick={openMenu ? handleCloseMenu : handleOpenMenu}
                        className="flex items-center bg-secondary rounded-md p-1 dark:bg-primary"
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
                                {title !== "" && <>
                                    <div className="px-4 py-2 text-xs text-gray-600 dark:text-slate-300 font-bold">
                                        {title}
                                    </div>
                                    <div className="border-t dark:border-darkmode-400" />
                                </>}
                                {actions.map((action, i) => {
                                    // Resolver valores dinámicos para cada acción
                                    const label = resolveActionProp(action, "label", row);
                                    const icon = resolveActionProp(action, "icon", row);
                                    const isDisabled = action.disabled ? action.disabled(row) : false;

                                    return (
                                        <Menu.Item key={i} disabled={isDisabled}>
                                            {({ active, disabled }) => (
                                                <button
                                                    disabled={disabled}
                                                    className={clsx(
                                                        "w-full text-left px-4 py-2 flex items-center gap-2",
                                                        active && "bg-gray-100 dark:bg-darkmode-500",
                                                        disabled && "text-gray-400 cursor-not-allowed",
                                                    )}
                                                    onClick={e => {
                                                        e.stopPropagation();
                                                        action.onClick(row, index);
                                                        handleCloseMenu();
                                                    }}
                                                >
                                                    {icon && (
                                                        <Lucide icon={icon} className="w-4 h-4" />
                                                    )}
                                                    {label}
                                                </button>
                                            )}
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
    );
}