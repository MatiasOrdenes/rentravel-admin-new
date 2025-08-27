import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type {VehicleType} from "@/types/entities";
import {useTranslation} from "react-i18next";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";

export const useVehicleTypeService = () => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.VEHICLE_TYPE});

    const columns : DataTableColumn<VehicleType>[] = [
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
        },
];
    const actions: DataTableAction<VehicleType>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (vehicleType: VehicleType) => {
                console.log("Editando usuario:", vehicleType);
            },
        },
        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (vehicleType: VehicleType) => {
                console.log("Eliminando usuario:", vehicleType);
            },
        },
    ];


    const endpoint = "/vehicle-types";
    return {
        columns,
        endpoint,
        actions
    };
};