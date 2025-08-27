import type {DataTableAction, DataTableColumn} from "@/components/DataTable/useDataTableService";
import type {DocumentRequirement} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";

export const useDocumentRequirementService = () => {
    const {t} = useTranslation("entities", {"keyPrefix" : EntityNames.DOCUMENT_REQUIREMENT});

    const columns : DataTableColumn<DocumentRequirement>[] = [
        {
            key: "id",
            label: t("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "applicableTo",
            label: t("columns.applicableTo"),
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
            key: "required",
            label: t("columns.required"),
            visible: true,
            render: (value: string) => (
                <LabelRender
                    value={value}
                    cases={[
                        {value : true, label : t('labels.requiredTrue'), color : "success"},
                        {value : false, label : t('labels.requiredFalse'), color : "danger"}
                    ]}
                />
            )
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
            key: "active",
                label: t("columns.active"),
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
    const actions: DataTableAction<DocumentRequirement>[] = [
        // Acción de editar (siempre disponible)
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (documentRequirement: DocumentRequirement) => {
                console.log("Editando usuario:", documentRequirement);
            },
        },

        // Acción activar/desactivar según el estado
        {
            label: (documentRequirement: DocumentRequirement) => documentRequirement.active ? t("actions.deactivate") : t("actions.activate"),
            icon: (documentRequirement: DocumentRequirement) => documentRequirement.active ? "UserRoundX" : "UserCheck",
            onClick: (documentRequirement: DocumentRequirement) => {
                if (documentRequirement.active) {
                    console.log("Desactivando usuario:", documentRequirement);
                    // lógica de desactivación
                } else {
                    console.log("Activando usuario:", documentRequirement);
                    // lógica de activación
                }
            },
        },

        // Acción eliminar, condicionado a solo si está inactivo
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (documentRequirement: DocumentRequirement) => {
                console.log("Eliminando usuario:", documentRequirement);
            },
            disabled: (documentRequirement: DocumentRequirement) => documentRequirement.active, // Solo disponible si está inactivo
        },
    ];


    const endpoint = "/document-requirements";
    return {
        columns,
        endpoint,
        actions
    };
};