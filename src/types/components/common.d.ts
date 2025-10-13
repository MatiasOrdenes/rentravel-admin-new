import {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import {ReactNode} from "react";

const { icons } = lucideIcons;

export type PageTitle = {
    icon? : keyof typeof icons;
    title : string;
    description? : string;
}

export type PageContent = React.Node;

export type BasicPage = {
    title : PageTitle;
    cardTitle? : string;
    children? : PageContent;
}

export type CrudProps<T extends Record<string, any>> = {
    entity: string;
    columns : DataTableColumn<T>[],
    actions: DataTableGlobalAction<T>[];
    dataTableActions: DataTableAction<T>[];
    endpoint : string;
    onRowSelect?: (selectedRows: T[]) => void;
    onRowClick?: (row: T) => void;
    onSort?: (column: keyof T, order: "asc" | "desc") => void;
}

type CrudServiceOptions<T extends Record<string, any>> = {
    entity : string;
    endpoint: string;
    onRowSelect?: (selectedRows: T[]) => void;
    onRowClick?: (row: T) => void;
    onSort?: (column: keyof T, order: "asc" | "desc") => void;
}

type PaginatedData<T extends Record<string, any>> = {
    items : T[];
    total : number;
    page : number;
    perPage : number;
    totalPages : number;
}

export type EventListener<T extends Record<string, any>> = (event : string, entity : T) => void

export type BooleanState = (state: boolean) => void;
export type ToastType = 'success' | 'error' | 'info' | 'warning' | 'none';

export type ConfirmModal = {
    question : string,
    description : string,
    onConfirm: () => void
}