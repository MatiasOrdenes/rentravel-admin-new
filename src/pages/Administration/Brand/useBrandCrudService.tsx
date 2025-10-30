import type {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import type  {Brand} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";
import {useCrudActions} from "@/components/Crud/useCrudActions";

export const useBrandCrudService = () => {
    const {t: tEntities} = useTranslation(["entities"], {"keyPrefix" : EntityNames.BRAND});
    const {t} = useTranslation("common")

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<Brand>({
        entityName: 'brand',
        apiEndpoint: '/admin/brands',
        useToggleStatusRoutes: true // Usa rutas /activate y /deactivate
    });

    const columns : DataTableColumn<Brand>[] = [
        {
            key: "id",
            label: tEntities("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "name",
            label: tEntities("columns.name"),
            visible: true,
            sortable: true
        },
        {
            key: "description",
            label: tEntities("columns.description"),
            visible: true,
            sortable: true
        },
        {
            key: "createdAt",
            label: tEntities("columns.createdAt"),
            visible: false,
            sortable: true,
            render : (value : string) => (<DateRender value={value}/>)
        },
        {
            key: "updatedAt",
            label: tEntities("columns.updatedAt"),
            visible: false,
            sortable: true,
            render : (value : string) => (<DateRender value={value}/>)
        },
        {
            key: "isActive",
            label: tEntities("columns.status"),
            visible: true,
            render: (value: string) => (
                <LabelRender
                    value={value}
                    cases={[
                        {value : true, label : tEntities('labels.active'), color : "success"},
                        {value : false, label : tEntities('labels.inactive'), color : "danger"}
                    ]}
                />
            )
        }
    ];

    const actions: DataTableGlobalAction<Brand>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ]

    const tableActions: DataTableAction<Brand>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (brand: Brand) => handleEdit(brand)
        },

        // Acción activar/desactivar según el estado
        {
            label: (brand: Brand) => brand.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (brand: Brand) => brand.isActive ? "UserRoundX" : "UserCheck",
            onClick: (brand: Brand) => handleToggleStatus(brand, 'isActive')
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (brand: Brand) => handleDelete(brand),
            disabled: (brand: Brand) => brand.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/admin/brands";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};