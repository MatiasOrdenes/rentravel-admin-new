import { useState, useEffect } from "react";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useDocumentRequirementCrudService } from "@/pages/Administration/DocumentRequirement/useDocumentRequirementCrudService";
import { useDocumentRequirementForm, DocumentRequirementFormData } from "@/pages/Administration/DocumentRequirement/useDocumentRequirementForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { DocumentRequirement } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<DocumentRequirement | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useDocumentRequirementForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useDocumentRequirementCrudService();

    useEffect(() => {
        const unsubscribeCreate = addEventListener('documentRequirement:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<DocumentRequirement>('documentRequirement:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: DocumentRequirementFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    return (
        <>
            <Crud
                entity={EntityNames.DOCUMENT_REQUIREMENT}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<DocumentRequirementFormData>
                show={showForm}
                setShow={setShowForm}
                entity={selectedEntity}
                formType={formType}
                validationSchema={validationSchema}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
            >
                {(methods) => <Form methods={methods} />}
            </SlideOverForm>
        </>
    );
}

export default Main;