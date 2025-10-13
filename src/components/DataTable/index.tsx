import React from "react";
import Table from "../Base/Table";
import Lucide from "../Base/Lucide";
import { clsx } from "clsx";
import { DataTableProps, useDataTableService } from "./useDataTableService";
import {useTranslation} from "react-i18next";
import DropdownActions from "@/components/DataTable/components/DropdownActions";
import ColumnSelector from "@/components/DataTable/partials/ColumnSelector";
import ColumnHeader from "@/components/DataTable/partials/ColumnHeader";
import DataTableOptions from "@/components/DataTable/partials/DataTableOptions";
import Pagination from "@/components/DataTable/partials/DataTablePagination";
import dataTableOptions from "@/components/DataTable/partials/DataTableOptions";

function DataTable<T extends Record<string, any>, >({
    data = [],
    columns = [],
    actions = [],
    dataTableActions = [],
    loading = false,
    striped = false,
    bordered = true,
    hover = true,
    selectable = false,
    onRowSelect,
    onRowClick,
    className = "",
    showActions = true,
    pagination,
    sorting,
    search = "",
    setSearch,
}: DataTableProps<T>) {

    const {
        sortedData,
        sortConfig,
        handleSort,
        handleRowSelection,
        handleSelectAll,
        isRowSelected,
        areAllRowsSelected,
        columnSelector,
        setColumnSelector,
        columns : managedColumns,
        handleColumnVisibilityChange,
    } = useDataTableService({
        data,
        columns,
        selectable,
        onRowSelect,
        sorting
    });
    const {t} = useTranslation("components",{keyPrefix : "datatable"});

    const getColSpan = () => {
        return columns.length +
            (selectable ? 1 : 0) +
            (showActions && dataTableActions.length > 0 ? 1 : 0)
    }

    return (
        <div>
            <DataTableOptions
                showColumnSelector={columnSelector}
                setShowColumnSelector={setColumnSelector}
                search={search}
                setSearch={setSearch}
                actions={actions}
            />
            <div className={clsx("overflow-x-auto", className)}>
                <Table bordered={bordered} hover={hover} striped={striped}>
                    <Table.Thead>
                        <Table.Tr>
                            {selectable && (
                                <Table.Th className="w-12">
                                    <input
                                        type="checkbox"
                                        checked={areAllRowsSelected()}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSelectAll(e.target.checked)}
                                        className="form-checkbox"
                                    />
                                </Table.Th>
                            )}
                            {managedColumns.map((column) => <ColumnHeader key={String(column.key)}
                                                                   column={column}
                                                                   handleSort={handleSort}
                                                                   sorting={sorting}
                                                                   sortConfig={sortConfig} />
                            )}
                            {showActions && dataTableActions.length > 0 && (
                                <Table.Th className="whitespace-nowrap w-12">
                                    <Lucide icon="EllipsisVertical" className="w-4 h-4" />
                                </Table.Th>
                            )}
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {
                            loading ?
                                <Table.Tr>
                                    <Table.Td
                                        colSpan={getColSpan()}
                                        className="py-8 text-gray-500"
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Lucide icon="Loader" className="w-5 h-5 animate-spin mr-5" />
                                            <p>{t("loading-data")}</p>
                                        </div>

                                    </Table.Td>
                                </Table.Tr> :
                                sortedData.length === 0 ? (
                                    <Table.Tr>
                                        <Table.Td
                                            colSpan={getColSpan()}
                                            className="text-center py-8 text-gray-500"
                                        >
                                            {t("empty-table")}
                                        </Table.Td>
                                    </Table.Tr>
                                ) : (
                                    sortedData.map((row, index) => (
                                        <Table.Tr
                                            key={index}
                                            className={clsx(
                                                onRowClick && "cursor-pointer",
                                                isRowSelected(row) && "bg-primary/5"
                                            )}
                                            onClick={() => onRowClick?.(row, index)}
                                        >
                                            {selectable && (
                                                <Table.Td>
                                                    <input
                                                        type="checkbox"
                                                        checked={isRowSelected(row)}
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleRowSelection(row, e.target.checked)}
                                                        className="form-checkbox"
                                                        onClick={(e: React.MouseEvent<HTMLInputElement>) => e.stopPropagation()}
                                                    />
                                                </Table.Td>
                                            )}
                                            {managedColumns.map((column) => column.visible &&(
                                                <Table.Td
                                                    key={String(column.key)}
                                                    className={column.className}
                                                >
                                                    {column.render
                                                        ? column.render(row[column.key], row, index)
                                                        : String(row[column.key] || "")}
                                                </Table.Td>
                                            ))}
                                            {showActions && actions.length > 0 && (
                                                <Table.Td>
                                                    <DropdownActions actions={dataTableActions} row={row} index={index} title={t('options-list')}/>
                                                </Table.Td>
                                            )}
                                        </Table.Tr>
                                    ))
                                )

                        }
                    </Table.Tbody>
                </Table>

            </div>
            {
                pagination && pagination.enabled && <Pagination pagination={pagination}/>
            }
            <ColumnSelector
                columns={managedColumns}
                show={columnSelector}
                setShow={setColumnSelector}
                onColumnVisibilityChange={handleColumnVisibilityChange}
            />
        </div>

    );
}

export default DataTable;