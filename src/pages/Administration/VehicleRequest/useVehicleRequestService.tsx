import type {DataTableAction, DataTableColumn, DataTableGlobalAction} from "@/components/DataTable/useDataTableService";
import type {VehicleRequest} from "@/types/entities";
import {useTranslation} from "react-i18next";
import LabelRender from "@/components/DataTable/components/LabelRender";
import {DateRender} from "@/components/DataTable/components/DateRender";
import {EntityNames} from "@/utils/entities";
import {useEventBus} from "@/contexts/EventBusContext";
import api from "@/utils/axios";
import {useState} from "react";

export const useVehicleRequestService = () => {
    const {t: tEntities} = useTranslation(["entities"], {"keyPrefix" : EntityNames.VEHICLE_REQUEST});
    const {t} = useTranslation("common");
    const {dispatchEvent} = useEventBus();
    const [selectedRequest, setSelectedRequest] = useState<VehicleRequest | null>(null);
    const [showRejectModal, setShowRejectModal] = useState(false);

    const handleApprove = async (request: VehicleRequest) => {
        if (!window.confirm(`¿Está seguro que desea aprobar la solicitud #${request.id}?`)) {
            return;
        }

        try {
            await api.post(`/admin/vehicle-requests/${request.id}/approve`);
            dispatchEvent('notify:success', 'Solicitud aprobada exitosamente');
            dispatchEvent('crud:updated', request);
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al aprobar solicitud';
            dispatchEvent('notify:error', message);
        }
    };

    const handleReject = (request: VehicleRequest) => {
        setSelectedRequest(request);
        setShowRejectModal(true);
    };

    const confirmReject = async (rejectReason?: string) => {
        if (!selectedRequest) return;

        try {
            await api.post(`/admin/vehicle-requests/${selectedRequest.id}/reject`, {
                reason: rejectReason
            });
            dispatchEvent('notify:success', 'Solicitud rechazada exitosamente');
            dispatchEvent('crud:updated', selectedRequest);
            setShowRejectModal(false);
            setSelectedRequest(null);
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al rechazar solicitud';
            dispatchEvent('notify:error', message);
        }
    };

    const columns: DataTableColumn<VehicleRequest>[] = [
        {
            key: "id",
            label: "ID",
            width: "12",
            visible: true,
            sortable: true
        },
        {
            key: "user",
            label: "Usuario",
            visible: true,
            sortable: false,
            render: (value: any, row: VehicleRequest) => {
                if (row.user) {
                    return `${row.user.firstName} ${row.user.lastName}`;
                }
                return <span className="text-slate-400 italic">Anónimo</span>;
            }
        },
        {
            key: "vehicle",
            label: "Vehículo",
            visible: true,
            sortable: false,
            render: (value: any, row: VehicleRequest) => {
                if (row.vehicle) {
                    return `${row.vehicle.nombre} (${row.vehicle.registerNumber})`;
                }
                return '-';
            }
        },
        {
            key: "startDate",
            label: "Fecha Inicio",
            visible: true,
            sortable: true,
            render: (value: string) => <DateRender value={value} format="DD/MM/YYYY" />
        },
        {
            key: "endDate",
            label: "Fecha Fin",
            visible: true,
            sortable: true,
            render: (value: string) => <DateRender value={value} format="DD/MM/YYYY" />
        },
        {
            key: "acceptWarranty",
            label: "Garantía",
            visible: true,
            sortable: true,
            render: (value: boolean) => (
                <LabelRender
                    value={value ? 1 : 0}
                    cases={[
                        {value: 1, label: "Aceptada", color: "success"},
                        {value: 0, label: "No Aceptada", color: "danger"}
                    ]}
                />
            )
        },
        {
            key: "approved",
            label: "Estado",
            visible: true,
            sortable: true,
            render: (value: boolean | null) => {
                if (value === null) {
                    return <LabelRender value="pending" cases={[{value: "pending", label: "Pendiente", color: "warning"}]} />;
                }
                return (
                    <LabelRender
                        value={value ? 1 : 0}
                        cases={[
                            {value: 1, label: "Aprobada", color: "success"},
                            {value: 0, label: "Rechazada", color: "danger"}
                        ]}
                    />
                );
            }
        },
        {
            key: "createdAt",
            label: "Fecha Solicitud",
            visible: true,
            sortable: true,
            render: (value: string) => <DateRender value={value} />
        },
        {
            key: "approvedAt",
            label: "Fecha Aprobación/Rechazo",
            visible: false,
            sortable: true,
            render: (value: string | null) => value ? <DateRender value={value} /> : '-'
        },
    ];

    const actions: DataTableGlobalAction<VehicleRequest>[] = [];

    const tableActions: DataTableAction<VehicleRequest>[] = [
        // Acción aprobar (solo para solicitudes pendientes)
        {
            label: "Aprobar",
            icon: "CircleCheck",
            onClick: (request: VehicleRequest) => handleApprove(request),
            disabled: (request: VehicleRequest) => request.approved !== null,
            variant: "success"
        },

        // Acción rechazar (solo para solicitudes pendientes)
        {
            label: "Rechazar",
            icon: "CircleX",
            onClick: (request: VehicleRequest) => handleReject(request),
            disabled: (request: VehicleRequest) => request.approved !== null,
            variant: "danger"
        },
    ];

    const endpoint = "/admin/vehicle-requests";

    return {
        columns,
        endpoint,
        actions,
        tableActions,
        showRejectModal,
        setShowRejectModal,
        selectedRequest,
        confirmReject
    };
};
