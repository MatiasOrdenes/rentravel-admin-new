import {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";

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
    title : string;
    columns : DataTableColumn<T>[],
    actions: DataTableAction<T>[];
    endpoint : string;
    onRowSelect?: (selectedRows: T[]) => void;
    onRowClick?: (row: T) => void;
    onSort?: (column: keyof T, order: "asc" | "desc") => void;
}

type CrudServiceOptions<T extends Record<string, any>> = {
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