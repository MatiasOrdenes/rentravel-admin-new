import type { DataTableAction, DataTableColumn, DataTableGlobalAction } from "@/components/DataTable/useDataTableService";
import type { City } from "@/types/entities";
import { useTranslation } from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import { DateRender } from "@/components/DataTable/components/DateRender";
import { EntityNames } from "@/utils/entities";
import { useCrudActions } from "@/components/Crud/useCrudActions";

export const useCityCrudService = () => {
    const { t: tEntities } = useTranslation(["entities"], { "keyPrefix": EntityNames.CITY });
    const { t } = useTranslation("common");

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<City>({
        entityName: 'city',
        apiEndpoint: '/admin/cities',
        useToggleStatusRoutes: true
    });

    const columns: DataTableColumn<City>[] = [
        {
            key: "id",
            label: tEntities("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "region",
            label: tEntities("columns.country"),
            visible: true,
            sortable: false,
            render: (value: any) => value?.country?.name || '-'
        },
        {
            key: "region",
            label: tEntities("columns.region"),
            visible: true,
            sortable: true,
            render: (value: any) => value?.name || '-'
        },
        {
            key: "name",
            label: tEntities("columns.name"),
            visible: true,
            sortable: true
        },
        {
            key: "createdAt",
            label: tEntities("columns.createdAt"),
            visible: false,
            sortable: true,
            render: (value: string) => (<DateRender value={value} />)
        },
        {
            key: "updatedAt",
            label: tEntities("columns.updatedAt"),
            visible: false,
            sortable: true,
            render: (value: string) => (<DateRender value={value} />)
        },
        {
            key: "isActive",
            label: tEntities("columns.status"),
            visible: true,
            render: (value: string | number) => (
                <LabelRender
                    value={value}
                    cases={[
                        { value: true, label: tEntities('labels.active'), color: "success" },
                        { value: false, label: tEntities('labels.inactive'), color: "danger" }
                    ]}
                />
            )
        }
    ];

    const actions: DataTableGlobalAction<City>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ];

    const tableActions: DataTableAction<City>[] = [
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (city: City) => handleEdit(city)
        },
        {
            label: (city: City) => city.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (city: City) => city.isActive ? "UserRoundX" : "UserCheck",
            onClick: (city: City) => handleToggleStatus(city, 'isActive')
        },
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (city: City) => handleDelete(city),
            disabled: (city: City) => city.isActive,
        },
    ];

    const endpoint = "/admin/cities";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};