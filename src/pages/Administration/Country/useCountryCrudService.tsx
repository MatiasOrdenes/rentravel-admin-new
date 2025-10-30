import type {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import type {Country} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";
import {useCrudActions} from "@/components/Crud/useCrudActions";
import {useNavigate} from "react-router-dom";

export const useCountryCrudService = () => {
    const {t: tEntities} = useTranslation(["entities"], {"keyPrefix" : EntityNames.COUNTRY});
    const {t} = useTranslation("common");
    const navigate = useNavigate();

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<Country>({
        entityName: 'country',
        apiEndpoint: '/admin/countries',
        useToggleStatusRoutes: true
    });

    const columns : DataTableColumn<Country>[] = [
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
            render: (value: string | number) => (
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

    const actions: DataTableGlobalAction<Country>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ];

    const tableActions: DataTableAction<Country>[] = [
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (country: Country) => handleEdit(country)
        },
        {
            label: "Ver Regiones",
            icon: "MapPin",
            onClick: (country: Country) => navigate(`/admin/regions?countryId=${country.id}`)
        },
        {
            label: (country: Country) => country.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (country: Country) => country.isActive ? "UserRoundX" : "UserCheck",
            onClick: (country: Country) => handleToggleStatus(country, 'isActive')
        },
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (country: Country) => handleDelete(country),
            disabled: (country: Country) => country.isActive,
        },
    ];

    const endpoint = "/admin/countries";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};