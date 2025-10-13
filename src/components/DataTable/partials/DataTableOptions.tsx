import React from "react";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import {useTranslation} from "react-i18next";
import SearchInput from "@/components/DataTable/components/SearchInput";
import {DataTableAction, DataTableGlobalAction, DataTablePagination} from "@/components/DataTable/useDataTableService";

type DataTableOptionsProps<T extends Record<string, any>> = {
    showColumnSelector : boolean;
    setShowColumnSelector : (val: boolean) => void;
    search? : string;
    setSearch? : (search: string) => void;
    actions? : DataTableGlobalAction<T>[]
    showOptions? : boolean;
    columnSelect?: boolean;
    pagination? : DataTablePagination
}

function DataTableOptions<T extends Record<string, any>>({
    showColumnSelector,
    setShowColumnSelector,
    search,
    actions,
    setSearch,
    showOptions = true,
    columnSelect = true,
} : DataTableOptionsProps<T>) {
    const {t} = useTranslation('components',{keyPrefix : "datatable.options"});
    return showOptions && (
        <div className="flex items-center justify-between mb-3 px-3">
            <div className={""}>
                <div className="relative">

                    {
                        typeof setSearch === 'function'
                        &&
                        <SearchInput value={search} onChange={setSearch} placeholder={t('search-placeholder')} />
                    }
                </div>
            </div>
            <div className={"flex"}>
                {actions && actions.length > 0 && actions.map((action, index) => (
                    <Tippy
                        key={index}
                        as={Button}
                        variant="secondary"
                        content={action.label}
                        className={"p-1 ml-1"}
                        onClick={() => action.onClick()}
                    >
                        {action.icon && (
                            <Lucide icon={action.icon} className="w-4 h-4" />
                        )}
                    </Tippy>
                ))}
                {
                    columnSelect
                    &&
                    <Tippy
                        as={Button}
                        variant="secondary"
                        content={t("columns-selector-button")}
                        className={"p-1 ml-1"}
                        onClick={() => setShowColumnSelector(!showColumnSelector)}
                    >
                        <Lucide icon="Columns3Cog" className="w-4 h-4" />
                    </Tippy>
                }
            </div>
        </div>
    );
}



export default DataTableOptions;