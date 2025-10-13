
import {useCallback, useEffect, useState, useRef} from "react";
import {CrudServiceOptions, PaginatedData} from "@/types/components/common";
import api from "@/utils/axios"
import {DataTablePagination} from "@/components/DataTable/useDataTableService";
import { useGlobalEvents } from "@/hooks/useGlobalEvents";
import { useEventBus } from "@/contexts/EventBusContext";

export const useCrudService = <T extends Record<string, any>>(
    options: CrudServiceOptions<T>
) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(10);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingItem, setEditingItem] = useState<T | null>(null);
    const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [reload, setReload] = useState<boolean>(false);

    // Eventos globales
    const events = useGlobalEvents<T>({ eventPrefix: 'crud' });
    const { addEventListener } = useEventBus();

    // Usar ref para evitar dependencias innecesarias
    const optionsRef = useRef(options);
    optionsRef.current = options;

    // Usar ref para events también
    const eventsRef = useRef(events);
    eventsRef.current = events;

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

    const refreshData = useCallback(() => {
        setReload(prev => !prev);
    }, []);

    const openCreateSlideOver = useCallback(() => {
        console.log("Abriendo formulario de creación");
        setEditingItem(null);
        setFormMode('create');
        setShowForm(true);
        eventsRef.current.crud.formOpen();
    }, []);

    const openEditSlideOver = useCallback((item: T) => {
        console.log("Abriendo formulario de edición:", item);
        setEditingItem(item);
        setFormMode('edit');
        setShowForm(true);
        eventsRef.current.crud.formOpen(item);
    }, []);

    const closeSlideOver = useCallback(() => {
        setShowForm(false);
        setEditingItem(null);
        eventsRef.current.crud.formClose();
    }, []);

    // Configurar listeners de eventos UNA SOLA VEZ
    useEffect(() => {

        const handleRefresh = () => {
            refreshData();
        };

        const handleCreated = (event: string, entity: T) => {
            refreshData();
        };

        const handleUpdated = (event: string, entity: T) => {
            refreshData();
        };

        const handleDeleted = (event: string, entity: T) => {
            refreshData();
        };

        // Listener para eventos de edición específicos de entidades
        const handleEntityEdit = (event: string, entity: T) => {
            openEditSlideOver(entity);
        };

        // Listener para eventos de creación específicos de entidades
        const handleEntityCreate = (event: string, entity?: T) => {
            openCreateSlideOver();
        };

        // Registrar listeners para eventos CRUD generales usando events directamente
        const unsubscribeRefresh = events.on('crud:refresh', handleRefresh);
        const unsubscribeCreated = events.on('crud:created', handleCreated);
        const unsubscribeUpdated = events.on('crud:updated', handleUpdated);
        const unsubscribeDeleted = events.on('crud:deleted', handleDeleted);

        // Registrar listeners para eventos específicos de entidad
        let unsubscribeEntityEdit: (() => void) | undefined;
        let unsubscribeEntityCreate: (() => void) | undefined;

        if (options.entity) {
            const entityName = options.entity;

            unsubscribeEntityEdit = addEventListener(`${entityName}:edit`, handleEntityEdit);
            unsubscribeEntityCreate = addEventListener(`${entityName}:create`, handleEntityCreate);
        }

        return () => {
            unsubscribeRefresh();
            unsubscribeCreated();
            unsubscribeUpdated();
            unsubscribeDeleted();

            if (unsubscribeEntityEdit) unsubscribeEntityEdit();
            if (unsubscribeEntityCreate) unsubscribeEntityCreate();
        };
    }, [options.entity, addEventListener, events, openEditSlideOver, openCreateSlideOver, refreshData]); // Incluir todas las dependencias necesarias PERO ejecutar solo una vez

    // Efecto SEPARADO para cargar datos - REMOVIDO events de dependencias
    useEffect(() => {
        let isMounted = true;
        let timeoutId: NodeJS.Timeout;
        setIsLoading(true);

        const callAPIData = async () => {
            try {
                const response = await api.get(optionsRef.current.endpoint, {
                    params: {
                        search: search,
                        page: page,
                        perPage: perPage,
                    }
                });

                if (isMounted) {
                    setData(response.data);
                }
            } catch (error) {
                if (isMounted) {
                    eventsRef.current.notify.error('Error al cargar los datos');
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        // Debounce para search
        if (search) {
            timeoutId = setTimeout(() => {
                callAPIData();
            }, 300);
        } else {
            callAPIData();
        }

        return () => {
            isMounted = false;
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, [perPage, page, search, reload]); // REMOVIDO events de las dependencias

    const handleRowSelect = useCallback((selectedRows: T[]) => {
        if (optionsRef.current?.onRowSelect) {
            optionsRef.current.onRowSelect(selectedRows);
        }
    }, []);

    const handleRowClick = useCallback((row: T) => {
        if (optionsRef.current?.onRowClick) {
            optionsRef.current.onRowClick(row);
        }
        eventsRef.current.crud.selected(row);
    }, []);

    const handleSort = useCallback((column: keyof T, order: "asc" | "desc") => {
        if (optionsRef.current?.onSort) {
            optionsRef.current.onSort(column, order);
        }
    }, []);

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
        refreshData,
        // Handlers
        handleRowSelect,
        handleRowClick,
        handleSort,
        showForm,
        editingItem,
        formMode,
        isSubmitting,
        openCreateSlideOver,
        openEditSlideOver,
        closeSlideOver,
        // Eventos
        events,
    };
};