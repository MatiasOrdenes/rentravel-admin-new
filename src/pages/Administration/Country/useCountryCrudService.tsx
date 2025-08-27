import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type  {Country} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {useNavigate} from "react-router-dom";
import {EntityNames} from "@/utils/entities";


export const useCountryCrudService = () => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.COUNTRY});
    const navigate = useNavigate();
    const columns : DataTableColumn<Country>[] = [
        {
            key: "id",
            label: t("columns.id"),
            width: "12",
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
            key: "phonePrefix",
            label: t("columns.phonePrefix"),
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
    const actions: DataTableAction<Country>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.regions"),
            icon: "Table",
            onClick: (country: Country) => {
                navigate(`/administration/countries/${country.id}/regions`);
            },

        },
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (country: Country) => {
                console.log("Editando pais:", country);
            },
        },
        {
            label: t("actions.regions"),
            icon: "Pencil",
            onClick: (country: Country) => {
                console.log("Editando pais:", country);
            },
        },

        // Acción activar/desactivar según el estado
        {
            label: (country: Country) => country.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (country: Country) => country.isActive ? "UserRoundX" : "UserCheck",
            onClick: (country: Country) => {
                if (country.isActive) {
                    console.log("Desactivando pais:", country);
                    // lógica de desactivación
                } else {
                    console.log("Activando pais:", country);
                    // lógica de activación
                }
            },
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (country: Country) => {
                console.log("Pais usuario:", country);
            },
            disabled: (country: Country) => country.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/countries";
    return {
        columns,
        endpoint,
        actions
    };
};