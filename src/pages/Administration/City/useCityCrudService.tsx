import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type  {City} from "@/types/entities";
import {useTranslation} from "react-i18next";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";

export const useCityCrudService = (regionId: string) => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.CITY});

    const columns : DataTableColumn<City>[] = [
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
        }
    ];
    const actions: DataTableAction<City>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (city: City) => {
                console.log("Editando pais:", city);
            },
        },

        // Acción activar/desactivar según el estado


        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (city: City) => {
                console.log("Pais usuario:", city);
            },
        },
    ];


    const endpoint = `/regions/${regionId}/cities`;
    return {
        columns,
        endpoint,
        actions
    };
};