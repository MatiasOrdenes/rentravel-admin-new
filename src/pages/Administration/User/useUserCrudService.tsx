import type {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import type  {User} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";
import {useCrudActions} from "@/components/Crud/useCrudActions";

export const useUserCrudService = () => {
    const {t: tEntities} = useTranslation(["entities"], {"keyPrefix" : EntityNames.USER});
    const {t} = useTranslation("common")

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<User>({
        entityName: 'user',
        apiEndpoint: '/admin/users'
    });

    const columns : DataTableColumn<User>[] = [
        {
            key: "id",
            label: tEntities("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "firstName",
            label: tEntities("columns.firstName"),
            visible: true,
            sortable: true
        },
        {
            key: "lastName",
            label: tEntities("columns.lastName"),
            visible: true,
            sortable: true
        },
        {
            key: "email",
            label: tEntities("columns.email"),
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
            render: (value: string) => (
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

    const actions: DataTableGlobalAction<User>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ]

    const tableActions: DataTableAction<User>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (user: User) => handleEdit(user)
        },

        // Acción activar/desactivar según el estado
        {
            label: (user: User) => user.isActive ? t("actions.deactivate") : t("actions.activate"),
            icon: (user: User) => user.isActive ? "UserRoundX" : "UserCheck",
            onClick: (user: User) => handleToggleStatus(user, 'isActive')
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (user: User) => handleDelete(user),
            disabled: (user: User) => user.isActive, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/admin/users";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};