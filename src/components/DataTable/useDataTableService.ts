import {useState, useMemo, useCallback} from "react";
import { icons } from "@/components/Base/Lucide";

export interface DataTableColumn<T extends Record<string, any>> {
    key: keyof T;
    label: string;
    visible: boolean;
    sortable?: boolean;
    width?: string;
    className?: string;
    render?: (value: any, row: T, index: number) => React.ReactNode;
}

export type DataTableVariants = "primary" | "secondary" | "success" | "warning" | "danger"

export interface DataTableAction<T extends Record<string, any>> {
    label: string | ((row: T) => string);
    icon?: keyof typeof icons | ((row: T) => keyof typeof icons);
    onClick: (row: T, index: number) => void;
    variant?: DataTableVariants | ((row: T) => DataTableVariants);
    disabled?: (row: T) => boolean;
    className?: string;
}

export interface DataTableGlobalAction<T extends Record<string, any>> {
    label: string;
    icon?: keyof typeof icons;
    onClick: ()=> void | ((row: T, index: number) => void);
    variant?: DataTableVariants;
    disabled?: boolean;
    className?: string;
}

export type DataTablePagination = {
    enabled: boolean;
    perPage:number
    setPerPage: (perPage: number) => void;
    page: number;
    total: number;
    setPage: (page: number) => void;
    totalPages: number;
}

export interface DataTableProps<T extends Record<string, any>> {
    data: T[];
    columns: DataTableColumn<T>[];
    actions?: DataTableGlobalAction<T>[];
    dataTableActions?: DataTableAction<T>[];
    loading?: boolean;
    striped?: boolean;
    bordered?: boolean;
    hover?: boolean;
    selectable?: boolean;
    onRowSelect?: (selectedRows: T[]) => void;
    onRowClick?: (row: T, index: number) => void;
    className?: string;
    showActions?: boolean;
    actionsLabel?: string;
    pagination?: DataTablePagination;
    sorting?: {
        enabled: boolean;
        sortBy?: keyof T;
        sortOrder?: "asc" | "desc";
        onSort?: (column: keyof T, order: "asc" | "desc") => void;
    };
    search? : string;
    setSearch? : (search: string) => void;
    perPage? : number;
    setPerPage? : (perPage: number) => void;
}

export interface UseDataTableServiceParams<T extends Record<string, any>> {
    data: T[];
    columns : DataTableColumn<T>[];
    selectable?: boolean;
    onRowSelect?: (selectedRows: T[]) => void;
    sorting?: {
        enabled: boolean;
        sortBy?: keyof T;
        sortOrder?: "asc" | "desc";
        onSort?: (column: keyof T, order: "asc" | "desc") => void;
    };
}

export type SortConfig<T extends Record<string, any>> = {
    key: keyof T | null;
    direction: "asc" | "desc";
}

export const useDataTableService = <T extends Record<string, any>>({
                                                 data,
                                                 columns : initialColumns,
                                                 selectable = false,
                                                 onRowSelect,
                                                 sorting
                                             }: UseDataTableServiceParams<T>) => {
    const [selectedRows, setSelectedRows] = useState<T[]>([]);
    const [sortConfig, setSortConfig] = useState<SortConfig<T>>({
        key: sorting?.sortBy || null,
        direction: sorting?.sortOrder || "asc"
    });
    const [columnSelector, setColumnSelector] = useState<boolean>(false)
    const [columns, setColumns] = useState<DataTableColumn<T>[]>(initialColumns);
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

    const handleColumnVisibilityChange = useCallback((columnKey: keyof T) => {
        setColumns(prevColumns =>
            prevColumns.map(column =>
                column.key === columnKey
                    ? { ...column, visible: !column.visible }
                    : column
            )
        );
    }, []);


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
        setSortConfig,
        columnSelector,
        setColumnSelector,
        columns,
        handleColumnVisibilityChange
    };
};