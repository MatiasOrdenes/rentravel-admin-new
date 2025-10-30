import { useState, useEffect } from "react";
import Crud from "@/components/Crud";
import SlideOverForm from "@/components/Crud/SlideOverForm";
import { useVehicleTypeService } from "@/pages/Administration/VehicleType/useVehicleTypeService";
import { useVehicleTypeForm, VehicleTypeFormData } from "@/pages/Administration/VehicleType/useVehicleTypeForm";
import { EntityNames } from "@/utils/entities";
import { useEventBus } from "@/contexts/EventBusContext";
import { VehicleType } from "@/types/entities";
import Form from "./Form";

function Main() {
    const [showForm, setShowForm] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<VehicleType | null>(null);
    const [formType, setFormType] = useState<"create" | "edit">("create");

    const { addEventListener } = useEventBus();
    const { validationSchema, handleSubmit, isLoading } = useVehicleTypeForm();

    const {
        endpoint,
        columns,
        actions,
        tableActions
    } = useVehicleTypeService();

    // Listen for CRUD events
    useEffect(() => {
        const unsubscribeCreate = addEventListener('vehicleType:create', () => {
            setFormType("create");
            setSelectedEntity(null);
            setShowForm(true);
        });

        const unsubscribeEdit = addEventListener<VehicleType>('vehicleType:edit', (_, entity) => {
            setFormType("edit");
            setSelectedEntity(entity);
            setShowForm(true);
        });

        return () => {
            unsubscribeCreate();
            unsubscribeEdit();
        };
    }, [addEventListener]);

    const handleFormSubmit = async (data: VehicleTypeFormData) => {
        await handleSubmit(data, formType === "edit", selectedEntity?.id);
    };

    return (
        <>
            <Crud
                entity={EntityNames.VEHICLE_TYPE}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
                dataTableActions={tableActions}
            />

            <SlideOverForm<VehicleTypeFormData>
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