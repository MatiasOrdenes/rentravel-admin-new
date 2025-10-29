import type { DataTableAction, DataTableColumn, DataTableGlobalAction } from "@/components/DataTable/useDataTableService";
import type { DocumentRequirement } from "@/types/entities";
import { useTranslation } from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import { DateRender } from "@/components/DataTable/components/DateRender";
import { EntityNames } from "@/utils/entities";
import { useCrudActions } from "@/components/Crud/useCrudActions";

export const useDocumentRequirementCrudService = () => {
    const { t: tEntities } = useTranslation(["entities"], { "keyPrefix": EntityNames.DOCUMENT_REQUIREMENT });
    const { t } = useTranslation("common");

    const {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus
    } = useCrudActions<DocumentRequirement>({
        entityName: 'documentRequirement',
        apiEndpoint: '/admin/document-requirements',
        useToggleStatusRoutes: true
    });

    const columns: DataTableColumn<DocumentRequirement>[] = [
        {
            key: "id",
            label: tEntities("columns.id"),
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "applicableTo",
            label: tEntities("columns.applicableTo"),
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
            key: "required",
            label: tEntities("columns.required"),
            visible: true,
            render: (value: string | number) => (
                <LabelRender
                    value={value}
                    cases={[
                        { value: true, label: tEntities('labels.requiredTrue'), color: "success" },
                        { value: false, label: tEntities('labels.requiredFalse'), color: "danger" }
                    ]}
                />
            )
        },
        {
            key: "createdAt",
            label: tEntities("columns.createdAt"),
            visible: false,
            sortable: true,
            render: (value: string) => (<DateRender value={value} />)
        },
        {
            key: "updatedAt",
            label: tEntities("columns.updatedAt"),
            visible: false,
            sortable: true,
            render: (value: string) => (<DateRender value={value} />)
        },
        {
            key: "active",
            label: tEntities("columns.active"),
            visible: true,
            render: (value: string | number) => (
                <LabelRender
                    value={value}
                    cases={[
                        { value: true, label: tEntities('labels.active'), color: "success" },
                        { value: false, label: tEntities('labels.inactive'), color: "danger" }
                    ]}
                />
            )
        }
    ];

    const actions: DataTableGlobalAction<DocumentRequirement>[] = [
        {
            label: t("actions.create"),
            icon: "Plus",
            onClick: () => handleCreate()
        },
    ];

    const tableActions: DataTableAction<DocumentRequirement>[] = [
        {
            label: t("actions.edit"),
            icon: "Pencil",
            onClick: (docReq: DocumentRequirement) => handleEdit(docReq)
        },
        {
            label: (docReq: DocumentRequirement) => docReq.active ? t("actions.deactivate") : t("actions.activate"),
            icon: (docReq: DocumentRequirement) => docReq.active ? "UserRoundX" : "UserCheck",
            onClick: (docReq: DocumentRequirement) => handleToggleStatus(docReq, 'active')
        },
        {
            label: t("actions.delete"),
            icon: "Trash2",
            onClick: (docReq: DocumentRequirement) => handleDelete(docReq),
            disabled: (docReq: DocumentRequirement) => docReq.active,
        },
    ];

    const endpoint = "/admin/document-requirements";
    return {
        columns,
        endpoint,
        actions,
        tableActions
    };
};
