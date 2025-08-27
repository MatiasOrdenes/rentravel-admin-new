import {DataTableColumn, SortConfig} from "@/components/DataTable/useDataTableService";
import Table from "@/components/Base/Table";
import {clsx} from "clsx";
import Lucide from "@/components/Base/Lucide";
import React from "react";

type ColumnHeaderProps<T extends Record<string, any>> = {
    column : DataTableColumn<T>;
    handleSort : (column : keyof T) => void;
    sortConfig : SortConfig<T>;
    sorting? : {
        enabled : boolean;
    }
}

function ColumnHeader<T extends Record<string, any>, > ({column, handleSort,sortConfig, sorting} : ColumnHeaderProps<T>) {
    const isSortable = column.sortable && sorting?.enabled;
    const isSorted = sortConfig.key === column.key;
    const sortDirection = isSorted ? sortConfig.direction : null;

    return column.visible && (
        <Table.Th
            key={String(column.key)}
            className={clsx(
                "whitespace-nowrap",
                column.width && `w-${column.width}`,
                column.className,
                isSortable && "cursor-pointer hover:bg-gray-100 dark:hover:bg-darkmode-400"
            )}
            onClick={() => isSortable && handleSort(column.key)}
        >
            <div className="flex items-center justify-between">
                <span>{column.label}</span>
                {isSortable && (
                    <div className="flex flex-col ml-2">
                        <Lucide
                            icon="ChevronUp"
                            className={clsx(
                                "w-3 h-3",
                                isSorted && sortDirection === "asc"
                                    ? "text-primary"
                                    : "text-gray-400"
                            )}
                        />
                        <Lucide
                            icon="ChevronDown"
                            className={clsx(
                                "w-3 h-3 -mt-1",
                                isSorted && sortDirection === "desc"
                                    ? "text-primary"
                                    : "text-gray-400"
                            )}
                        />
                    </div>
                )}
            </div>
        </Table.Th>
    );
}

export default ColumnHeader;