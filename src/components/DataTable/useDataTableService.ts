
import { useState, useMemo } from "react";
import { icons } from "@/components/Base/Lucide";

export interface DataTableColumn<T = any> {
    key: keyof T;
    label: string;
    sortable?: boolean;
    width?: string;
    className?: string;
    render?: (value: any, row: T, index: number) => React.ReactNode;
}

export interface DataTableAction<T = any> {
    label: string;
    icon?: keyof typeof icons;
    onClick: (row: T, index: number) => void;
    variant?: "primary" | "secondary" | "success" | "warning" | "danger";
    disabled?: (row: T) => boolean;
    className?: string;
}

export interface DataTableProps<T = any> {
    data: T[];
    columns: DataTableColumn<T>[];
    actions?: DataTableAction<T>[];
    loading?: boolean;
    striped?: boolean;
    bordered?: boolean;
    hover?: boolean;
    selectable?: boolean;
    onRowSelect?: (selectedRows: T[]) => void;
    onRowClick?: (row: T, index: number) => void;
    emptyMessage?: string;
    className?: string;
    showActions?: boolean;
    actionsLabel?: string;
    pagination?: {
        enabled: boolean;
        pageSize: number;
        currentPage: number;
        totalItems: number;
        onPageChange: (page: number) => void;
    };
    sorting?: {
        enabled: boolean;
        sortBy?: keyof T;
        sortOrder?: "asc" | "desc";
        onSort?: (column: keyof T, order: "asc" | "desc") => void;
    };
}

export interface UseDataTableServiceParams<T> {
    data: T[];
    selectable?: boolean;
    onRowSelect?: (selectedRows: T[]) => void;
    sorting?: {
        enabled: boolean;
        sortBy?: keyof T;
        sortOrder?: "asc" | "desc";
        onSort?: (column: keyof T, order: "asc" | "desc") => void;
    };
}

export const useDataTableService = <T = any>({
                                                 data,
                                                 selectable = false,
                                                 onRowSelect,
                                                 sorting
                                             }: UseDataTableServiceParams<T>) => {
    const [selectedRows, setSelectedRows] = useState<T[]>([]);
    const [sortConfig, setSortConfig] = useState<{
        key: keyof T | null;
        direction: "asc" | "desc";
    }>({
        key: sorting?.sortBy || null,
        direction: sorting?.sortOrder || "asc"
    });

    // Función para manejar el ordenamiento
    const handleSort = (column: keyof T) => {
        if (!column || !sorting?.enabled) return;

        let direction: "asc" | "desc" = "asc";
        if (sortConfig.key === column && sortConfig.direction === "asc") {
            direction = "desc";
        }

        setSortConfig({ key: column, direction });
        sorting.onSort?.(column, direction);
    };

    // Datos ordenados
    const sortedData = useMemo(() => {
        if (!sorting?.enabled || !sortConfig.key) return data;

        return [...data].sort((a, b) => {
            const aValue = a[sortConfig.key!];
            const bValue = b[sortConfig.key!];

            if (aValue < bValue) {
                return sortConfig.direction === "asc" ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortConfig.direction === "asc" ? 1 : -1;
            }
            return 0;
        });
    }, [data, sortConfig, sorting?.enabled]);

    // Manejar selección de filas
    const handleRowSelection = (row: T, checked: boolean) => {
        if (!selectable) return;

        let newSelectedRows: T[];
        if (checked) {
            newSelectedRows = [...selectedRows, row];
        } else {
            newSelectedRows = selectedRows.filter((selectedRow: T) => selectedRow !== row);
        }

        setSelectedRows(newSelectedRows);
        onRowSelect?.(newSelectedRows);
    };

    // Seleccionar todas las filas
    const handleSelectAll = (checked: boolean) => {
        if (!selectable) return;

        const newSelectedRows = checked ? [...sortedData] : [];
        setSelectedRows(newSelectedRows);
        onRowSelect?.(newSelectedRows);
    };

    // Verificar si una fila está seleccionada
    const isRowSelected = (row: T) => {
        return selectedRows.includes(row);
    };

    // Verificar si todas las filas están seleccionadas
    const areAllRowsSelected = () => {
        return sortedData.length > 0 && selectedRows.length === sortedData.length;
    };

    return {
        sortedData,
        selectedRows,
        sortConfig,
        handleSort,
        handleRowSelection,
        handleSelectAll,
        isRowSelected,
        areAllRowsSelected,
        setSelectedRows,
        setSortConfig
    };
};