import type { DataTableAction, DataTableColumn, DataTableGlobalAction } from "@/components/DataTable/useDataTableService";
import type { Region } from "@/types/entities";
import { useTranslation } from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import { DateRender } from "@/components/DataTable/components/DateRender";
import { EntityNames } from "@/utils/entities";
import { useCrudActions } from "@/components/Crud/useCrudActions";
import { useNavigate } from "react-router-dom";

export const useRegionCrudService = () => {
    const { t: tEntities } = useTranslation(["entities"], { "keyPrefix": EntityNames.REGION });
    const { t } = useTranslation("common");
    const navigate = useNavigate();

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<Region>({
        entityName: 'region',
        apiEndpoint: '/admin/regions',
        useToggleStatusRoutes: true
    });

    const columns: DataTableColumn<Region>[] = [
        {
            key: "id",
            label: tEntities("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "country",
            label: tEntities("columns.country"),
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

    const actions: DataTableGlobalAction<Region>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ];

    const tableActions: DataTableAction<Region>[] = [
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (region: Region) => handleEdit(region)
        },
        {
            label: "Ver Ciudades",
            icon: "Building2",
            onClick: (region: Region) => navigate(`/admin/cities?regionId=${region.id}`)
        },
        {
            label: (region: Region) => region.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (region: Region) => region.isActive ? "UserRoundX" : "UserCheck",
            onClick: (region: Region) => handleToggleStatus(region, 'isActive')
        },
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (region: Region) => handleDelete(region),
            disabled: (region: Region) => region.isActive,
        },
    ];

    const endpoint = "/admin/regions";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};