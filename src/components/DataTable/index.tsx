import React from "react";
import Table from "../Base/Table";
import Button from "../Base/Button";
import Lucide from "../Base/Lucide";
import { clsx } from "clsx";
import { DataTableProps, DataTableColumn, useDataTableService } from "./useDataTableService";

function DataTable<T = any>({
                                data = [],
                                columns = [],
                                actions = [],
                                loading = false,
                                striped = false,
                                bordered = true,
                                hover = true,
                                selectable = false,
                                onRowSelect,
                                onRowClick,
                                emptyMessage = "No hay datos disponibles",
                                className = "",
                                showActions = true,
                                actionsLabel = "Acciones",
                                pagination,
                                sorting
                            }: DataTableProps<T>) {

    const {
        sortedData,
        sortConfig,
        handleSort,
        handleRowSelection,
        handleSelectAll,
        isRowSelected,
        areAllRowsSelected
    } = useDataTableService({
        data,
        selectable,
        onRowSelect,
        sorting
    });

    // Renderizar encabezado de columna
    const renderColumnHeader = (column: DataTableColumn<T>) => {
        const isSortable = column.sortable && sorting?.enabled;
        const isSorted = sortConfig.key === column.key;
        const sortDirection = isSorted ? sortConfig.direction : null;

        return (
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
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-8">
                <div className="flex items-center space-x-2">
                    <Lucide icon="Loader2" className="w-5 h-5 animate-spin" />
                    <span>Cargando...</span>
                </div>
            </div>
        );
    }

    return (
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
                        {columns.map(renderColumnHeader)}
                        {showActions && actions.length > 0 && (
                            <Table.Th className="whitespace-nowrap w-32">
                                {actionsLabel}
                            </Table.Th>
                        )}
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {sortedData.length === 0 ? (
                        <Table.Tr>
                            <Table.Td
                                colSpan={
                                    columns.length +
                                    (selectable ? 1 : 0) +
                                    (showActions && actions.length > 0 ? 1 : 0)
                                }
                                className="text-center py-8 text-gray-500"
                            >
                                {emptyMessage}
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
                                {columns.map((column) => (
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
                                        <div className="flex items-center space-x-2">
                                            {actions.map((action, actionIndex) => (
                                                <Button
                                                    key={actionIndex}
                                                    variant={action.variant || "secondary"}
                                                    size="sm"
                                                    disabled={action.disabled?.(row)}
                                                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                                        e.stopPropagation();
                                                        action.onClick(row, index);
                                                    }}
                                                    className={action.className}
                                                >
                                                    {action.icon && (
                                                        <Lucide
                                                            icon={action.icon}
                                                            className="w-4 h-4 mr-1"
                                                        />
                                                    )}
                                                    {action.label}
                                                </Button>
                                            ))}
                                        </div>
                                    </Table.Td>
                                )}
                            </Table.Tr>
                        ))
                    )}
                </Table.Tbody>
            </Table>
        </div>
    );
}

export default DataTable;