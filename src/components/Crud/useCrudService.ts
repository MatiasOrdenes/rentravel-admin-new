import {useEffect, useState} from "react";
import {CrudServiceOptions, PaginatedData} from "@/types/components/common";
import api from "@/utils/axios"
import {DataTablePagination} from "@/components/DataTable/useDataTableService";



export const useCrudService = <T extends Record<string, any>>(options: CrudServiceOptions<T>) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(10);
    const [data,setData] = useState<PaginatedData<T>>({
        items : [],
        total: 0,
        page: page,
        perPage: perPage,
        totalPages : 0
    });
    const pagination : DataTablePagination = {
        enabled: true,
        perPage: data.perPage,
        setPerPage: setPerPage,
        page: data.page,
        total: data.total,
        setPage: setPage,
        totalPages: Math.ceil(data.total / data.perPage),
    }
    const [reload, setReload] = useState<boolean>(false);

    useEffect(() => {
        let isMounted = true;
        setIsLoading(true);
        const callAPIData = async () => {
            try {
                await api.get(options.endpoint,{
                    params: {
                        search: search,
                        page: page,
                        perPage: perPage,
                    }
                }).then(response => {
                    setData(response.data);
                    setIsLoading(false);
                })
            } catch (error) {
                console.log(error);
            } finally {
                isMounted && setIsLoading(false);
            }
        }
        isMounted ? callAPIData() : setIsLoading(false);
        return () => {isMounted = false};
    }, [perPage, page, search, reload])

    const handleRowSelect = (selectedRows: T[]) => {
        if (options?.onRowSelect) {
            options.onRowSelect(selectedRows);
        } else {
            console.log("rows-selected:", selectedRows);
        }
    };

    const handleRowClick = (row: T) => {
        if (options?.onRowClick) {
            options.onRowClick(row);
        } else {
            console.log("click-in-row:", row);
        }
    };

    const handleSort = (column: keyof T, order: "asc" | "desc") => {
        if (options?.onSort) {
            options.onSort(column, order);
        } else {
            console.log("order-by:", column, order);
        }
    };


    return {
        isLoading,
        setIsLoading,
        search,
        setSearch,
        page,
        setPage,
        perPage,
        setPerPage,
        data,
        setReload,
        pagination,
        // Handlers
        handleRowSelect,
        handleRowClick,
        handleSort,
    };
};
