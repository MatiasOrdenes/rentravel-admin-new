import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useRegionCrudService } from "@/pages/Administration/Region/useRegionCrudService";
import { useRegionForm, RegionFormData } from "@/pages/Administration/Region/useRegionForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { Region } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [searchParams] = useSearchParams();
    const countryId = searchParams.get('countryId');
    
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

    // Construir endpoint con filtro si viene countryId
    const filteredEndpoint = countryId ? `${endpoint}?countryId=${countryId}` : endpoint;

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
                endpoint={filteredEndpoint}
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
                {(methods) => <Form key={showForm ? 'open' : 'closed'} methods={methods} countryId={countryId ? Number(countryId) : undefined} />}
            </SlideOverForm>
        </>
    );
}

export default Main;