import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useCityCrudService } from "@/pages/Administration/City/useCityCrudService";
import { useCityForm, CityFormData } from "@/pages/Administration/City/useCityForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { City } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [searchParams] = useSearchParams();
    const regionId = searchParams.get('regionId');
    
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<City | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useCityForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useCityCrudService();

    // Construir endpoint con filtro si viene regionId
    const filteredEndpoint = regionId ? `${endpoint}?regionId=${regionId}` : endpoint;

    useEffect(() => {
        const unsubscribeCreate = addEventListener('city:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<City>('city:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: CityFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    // Transformar City a CityFormData para edición
    const getFormEntity = (): CityFormData | null => {
        if (!selectedEntity) return null;
        return {
            name: selectedEntity.name,
            regionId: selectedEntity.region?.id || 0,
            countryId: selectedEntity.region?.country?.id || 0
        };
    };

    return (
        <>
            <Crud
                entity={EntityNames.CITY}
                endpoint={filteredEndpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<CityFormData>
                show={showForm}
                setShow={setShowForm}
                entity={getFormEntity()}
                formType={formType}
                validationSchema={validationSchema}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
            >
                {(methods) => <Form key={showForm ? 'open' : 'closed'} methods={methods} regionId={regionId ? Number(regionId) : undefined} />}
            </SlideOverForm>
        </>
    );
}

export default Main;