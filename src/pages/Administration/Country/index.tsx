import { useState, useEffect } from "react";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useCountryCrudService } from "@/pages/Administration/Country/useCountryCrudService";
import { useCountryForm, CountryFormData } from "@/pages/Administration/Country/useCountryForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { Country } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<Country | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useCountryForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useCountryCrudService();

    useEffect(() => {
        const unsubscribeCreate = addEventListener('country:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<Country>('country:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: CountryFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    return (
        <>
            <Crud
                entity={EntityNames.COUNTRY}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<CountryFormData>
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