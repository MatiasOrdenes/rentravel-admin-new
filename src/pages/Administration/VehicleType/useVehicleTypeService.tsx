import type {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import type {VehicleType} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";
import {useCrudActions} from "@/components/Crud/useCrudActions";

export const useVehicleTypeService = () => {
    const {t: tEntities} = useTranslation(["entities"], {"keyPrefix" : EntityNames.VEHICLE_TYPE});
    const {t} = useTranslation("common")

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<VehicleType>({
        entityName: 'vehicleType',
        apiEndpoint: '/admin/vehicle-types',
        useToggleStatusRoutes: true
    });

    const columns : DataTableColumn<VehicleType>[] = [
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
            key: "vehicleType",
            label: "Tipo",
            visible: true,
            sortable: true
        },
        {
            key: "isActive",
            label: tEntities("columns.status"),
            visible: true,
            sortable: true,
            render: (value: string | number) => (
                <LabelRender
                    value={value}
                    cases={[
                        {value : true, label : "Activo", color : "success"},
                        {value : false, label : "Inactivo", color : "danger"}
                    ]}
                />
            )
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
    ];

    const actions: DataTableGlobalAction<VehicleType>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ]

    const tableActions: DataTableAction<VehicleType>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (vehicleType: VehicleType) => handleEdit(vehicleType)
        },

        // Acción activar/desactivar según el estado
        {
            label: (vehicleType: VehicleType) => vehicleType.isActive ? "Desactivar" : "Activar",
            icon: (vehicleType: VehicleType) => vehicleType.isActive ? "UserRoundX" : "UserCheck",
            onClick: (vehicleType: VehicleType) => handleToggleStatus(vehicleType, 'isActive')
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (vehicleType: VehicleType) => handleDelete(vehicleType),
            disabled: (vehicleType: VehicleType) => vehicleType.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/admin/vehicle-types";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};