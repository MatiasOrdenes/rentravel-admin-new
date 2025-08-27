import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type {Country, Region} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {useNavigate} from "react-router-dom";
import {EntityNames} from "@/utils/entities";

export const useRegionCrudService = (countryId: string) => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.REGION});
    const navigate = useNavigate();
    const columns : DataTableColumn<Region>[] = [
        {
            key: "id",
            label: t("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "shortName",
            label: t("columns.shortName"),
            visible: true,
            sortable: true
        },
        {
            key: "name",
            label: t("columns.name"),
            visible: true,
            sortable: true
        },
        {
            key: "createdAt",
            label: t("columns.createdAt"),
            visible: false,
            sortable: true,
            render : (value : string) => (<DateRender value={value}/>)
        },
        {
            key: "updatedAt",
                label: t("columns.updatedAt"),
            visible: false,
            sortable: true,
            render : (value : string) => (<DateRender value={value}/>)
        },
        {
            key: "isActive",
                label: t("columns.status"),
            visible: true,
            render: (value: string) => (
            <LabelRender
                value={value}
            cases={[
                    {value : true, label : t('labels.active'), color : "success"},
            {value : false, label : t('labels.inactive'), color : "danger"}
        ]}
        />
    )
    }
];
    const actions: DataTableAction<Region>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.cities"),
            icon: "Table",
            onClick: (region: Region) => {
                navigate(`/administration/regions/${region.id}/cities`);
            },

        },
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (region: Region) => {
                console.log("Editando pais:", region);
            },
        },

        // Acción activar/desactivar según el estado
        {
            label: (region: Region) => region.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (region: Region) => region.isActive ? "UserRoundX" : "UserCheck",
            onClick: (region: Region) => {
                if (region.isActive) {
                    console.log("Desactivando pais:", region);
                    // lógica de desactivación
                } else {
                    console.log("Activando pais:", region);
                    // lógica de activación
                }
            },
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (region: Region) => {
                console.log("Pais usuario:", region);
            },
            disabled: (region: Region) => region.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = `/countries/${countryId}/regions`;
    return {
        columns,
        endpoint,
        actions
    };
};