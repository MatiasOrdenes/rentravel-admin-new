import { useState, useEffect } from "react";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useUserCrudService } from "@/pages/Administration/User/useUserCrudService";
import { useUserForm, UserFormData } from "@/pages/Administration/User/useUserForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { User } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<User | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useUserForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useUserCrudService();

    // Listen for CRUD events
    useEffect(() => {
        const unsubscribeCreate = addEventListener('user:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<User>('user:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: UserFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    return (
        <>
            <Crud
                entity={EntityNames.USER}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<UserFormData>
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