import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type  {Brand} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";

export const useBrandCrudService = () => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.BRAND});

    const columns : DataTableColumn<Brand>[] = [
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
            key: "description",
            label: t("columns.description"),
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
    const actions: DataTableAction<Brand>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (brand: Brand) => {
                console.log("Editando usuario:", brand);
            },
        },

        // Acción activar/desactivar según el estado
        {
            label: (brand: Brand) => brand.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (brand: Brand) => brand.isActive ? "UserRoundX" : "UserCheck",
            onClick: (brand: Brand) => {
                if (brand.isActive) {
                    console.log("Desactivando usuario:", brand);
                    // lógica de desactivación
                } else {
                    console.log("Activando usuario:", brand);
                    // lógica de activación
                }
            },
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (brand: Brand) => {
                console.log("Eliminando usuario:", brand);
            },
            disabled: (brand: Brand) => brand.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/brands";
    return {
        columns,
        endpoint,
        actions
    };
};