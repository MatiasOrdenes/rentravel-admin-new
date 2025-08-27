import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type  {User} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";

export const useUserCrudService = () => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.USER});

    const columns : DataTableColumn<User>[] = [
        {
            key: "id",
            label: t("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "firstName",
            label: t("columns.firstName"),
            visible: true,
            sortable: true
        },
        {
            key: "lastName",
            label: t("columns.lastName"),
            visible: true,
            sortable: true
        },
        {
            key: "email",
            label: t("columns.email"),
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
    const actions: DataTableAction<User>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (user: User) => {
                console.log("Editando usuario:", user);
            },
        },

        // Acción activar/desactivar según el estado
        {
            label: (user: User) => user.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (user: User) => user.isActive ? "UserRoundX" : "UserCheck",
            onClick: (user: User) => {
                if (user.isActive) {
                    console.log("Desactivando usuario:", user);
                    // lógica de desactivación
                } else {
                    console.log("Activando usuario:", user);
                    // lógica de activación
                }
            },
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (user: User) => {
                console.log("Eliminando usuario:", user);
            },
            disabled: (user: User) => user.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/users";
    return {
        columns,
        endpoint,
        actions
    };
};