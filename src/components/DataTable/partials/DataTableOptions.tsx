import React from "react";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import {useTranslation} from "react-i18next";
import FormInput from "@/components/Base/Form/FormInput";
import SearchInput from "@/components/DataTable/components/SearchInput";
import PerPageSelector from "@/components/DataTable/components/PerPageSelector";
import {DataTablePagination} from "@/components/DataTable/useDataTableService";
import pagination from "@/components/Base/Pagination";

type DataTableOptionsProps = {
    showColumnSelector : boolean;
    setShowColumnSelector : (val: boolean) => void;
    search? : string;
    setSearch? : (search: string) => void;
    showOptions? : boolean;
    columnSelect?: boolean;
    pagination? : DataTablePagination
}

function DataTableOptions({
    showColumnSelector,
    setShowColumnSelector,
    search,
    setSearch,
    showOptions = true,
    columnSelect = true,
} : DataTableOptionsProps) {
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