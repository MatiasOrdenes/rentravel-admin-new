import { useState, useEffect } from "react";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useRegionCrudService } from "@/pages/Administration/Region/useRegionCrudService";
import { useRegionForm, RegionFormData } from "@/pages/Administration/Region/useRegionForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { Region } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<Region | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useRegionForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useRegionCrudService();

    useEffect(() => {
        const unsubscribeCreate = addEventListener('region:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<Region>('region:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: RegionFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    return (
        <>
            <Crud
                entity={EntityNames.REGION}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<RegionFormData>
                show={showForm}
                setShow={setShowForm}
                entity={selectedEntity}
                formType={formType}
                validationSchema={validationSchema}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
            >
                {(methods) => <Form key={showForm ? 'open' : 'closed'} methods={methods} />}
            </SlideOverForm>
        </>
    );
}

export default Main;