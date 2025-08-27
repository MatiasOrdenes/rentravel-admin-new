import {DataTablePagination} from "@/components/DataTable/useDataTableService";
import Lucide from "@/components/Base/Lucide";
import React from "react";
import PerPageSelector from "@/components/DataTable/components/PerPageSelector";
import Tippy from "@/components/Base/Tippy";
import {useTranslation} from "react-i18next";
import Button from "@/components/Base/Button";

type DataTablePaginationProps = {
    pagination : DataTablePagination,
    showPageInfo? : boolean,
    maxPagesToShow? : number,
}

function Pagination({pagination, showPageInfo = true, maxPagesToShow = 5} : DataTablePaginationProps) {
    const {t} = useTranslation('components',{keyPrefix : "datatable.pagination"});
    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= pagination.totalPages) {
            pagination.setPage(page);
        }
    };

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const halfRange = Math.floor(maxPagesToShow / 2);

        let startPage = Math.max(1, pagination.page - halfRange);
        let endPage = Math.min(pagination.totalPages, pagination.page + halfRange);

        // Ajustar el rango si estamos cerca del inicio o final
        if (pagination.page <= halfRange) {
            endPage = Math.min(pagination.totalPages, maxPagesToShow);
        }
        if (pagination.page + halfRange >= pagination.totalPages) {
            startPage = Math.max(1, pagination.totalPages - maxPagesToShow + 1);
        }

        // Agregar primera página y puntos suspensivos si es necesario
        if (startPage > 1) {
            pages.push(1);
            if (startPage > 2) {
                pages.push('...');
            }
        }

        // Agregar páginas del rango
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        // Agregar última página y puntos suspensivos si es necesario
        if (endPage < pagination.totalPages) {
            if (endPage < pagination.totalPages - 1) {
                pages.push('...');
            }
            pages.push(pagination.totalPages);
        }

        return pages;
    };

    const startItem = (pagination.page - 1) * pagination.perPage + 1;
    const endItem = Math.min(pagination.page * pagination.perPage, pagination.total);

    return (
        <div className="flex items-center md:justify-between px-4 mt-2">
            {showPageInfo && (
                <div className="hidden md:flex md:items-center text-sm text-slate-700 dark:text-gray-300">
                    <span>
                        {t("showing")} {startItem} {t("to")} {endItem} {t("of")} {pagination.total} {t("results")}
                    </span>

                        <div className="ml-4 flex items-center">
                            <Tippy
                                content={t("per-page-selector")}
                            >
                                <PerPageSelector value={pagination.perPage} onChange={pagination.setPerPage} options={[10,20,50,100]} />
                            </Tippy>
                        </div>
                </div>
            )}

            <div className="mx-auto  md:mx-0 flex items-center space-x-2">
                {/* Ir a primera página */}
                <Tippy
                    as={Button}
                    onClick={() => handlePageChange(1)}
                    disabled={pagination.page === 1}
                    variant="outline-secondary"
                    className={"p-1"}
                    content={t("first")}
                >
                    <Lucide icon={"ChevronsLeft"}  className={"w-4 h-4"} />
                </Tippy>

                {/* Página anterior */}
                <Tippy
                    as={Button}
                    variant="outline-secondary"
                    className={"p-1"}
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    content={t("previous")}
                >
                    <Lucide icon={"ChevronLeft"}  className={"w-4 h-4"} />
                </Tippy>

                {/* Números de página */}
                <div className="flex space-x-1">
                    {getPageNumbers().map((page, index) => (
                        <React.Fragment key={index}>
                            {typeof page === 'string' ? (
                                <span className="px-3 text-gray-500">
                                    {page}
                                </span>
                            ) : (
                                <Tippy
                                    as={Button}
                                    variant={page===pagination.page ? 'primary' : 'outline-secondary'}
                                    onClick={() => handlePageChange(page)}
                                    className={"p-1 px-2"}
                                    content={t("page")}
                                >
                                    {page}
                                </Tippy>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Página siguiente */}
                <Tippy
                    as={Button}
                    variant="outline-secondary"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                    className={"p-1"}
                    content={t("next")}
                >
                    <Lucide icon={"ChevronRight"}  className={"w-4 h-4"} />
                </Tippy>

                {/* Ir a última página */}
                <Tippy
                    as={Button}
                    variant="outline-secondary"
                    className={"p-1"}
                    onClick={() => handlePageChange(pagination.totalPages)}
                    disabled={pagination.page === pagination.totalPages}
                    content={t("last")}
                >
                    <Lucide icon={"ChevronsRight"}  className={"w-4 h-4"} />
                </Tippy>
            </div>
        </div>
    );

}

export default Pagination;