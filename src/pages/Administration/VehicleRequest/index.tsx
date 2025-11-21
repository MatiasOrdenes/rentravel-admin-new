import { useState, useEffect } from "react";
import BasicPage from "@/components/Pages/Basic";
import DataTable from "@/components/DataTable";
import { useVehicleRequestService } from "@/pages/Administration/VehicleRequest/useVehicleRequestService";
import { EntityNames } from "@/utils/entities";
import RejectModal from "./RejectModal";
import { useTranslation } from "react-i18next";
import vehicleRequestFakers from "@/fakers/vehicle-requests";
import type { VehicleRequest } from "@/types/entities";

function Main() {
    const {
        columns,
        actions,
        tableActions,
        showRejectModal,
        setShowRejectModal,
        selectedRequest,
        confirmReject
    } = useVehicleRequestService();

    const { t } = useTranslation("entities");
    const [isLoading, setIsLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // Usar datos fake por ahora
    const [data, setData] = useState<VehicleRequest[]>([]);

    useEffect(() => {
        // Simular carga de datos
        setIsLoading(true);
        setTimeout(() => {
            setData(vehicleRequestFakers.fakeVehicleRequests());
            setIsLoading(false);
        }, 500);
    }, []);

    const filteredData = data.filter(item => {
        if (!search) return true;
        const searchLower = search.toLowerCase();
        return (
            item.id.toString().includes(searchLower) ||
            item.user?.firstName.toLowerCase().includes(searchLower) ||
            item.user?.lastName.toLowerCase().includes(searchLower) ||
            item.vehicle?.nombre.toLowerCase().includes(searchLower)
        );
    });

    const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);

    const pagination = {
        enabled: true,
        perPage: perPage,
        setPerPage: setPerPage,
        page: page,
        total: filteredData.length,
        setPage: setPage,
        totalPages: Math.ceil(filteredData.length / perPage),
    };

    return (
        <>
            <BasicPage title={{ title: t(`entities.${EntityNames.VEHICLE_REQUEST}`), icon: "Cog" }}>
                <div className="flex flex-col w-full h-full py-3">
                    <DataTable
                        data={paginatedData}
                        loading={isLoading}
                        columns={columns}
                        actions={actions}
                        dataTableActions={tableActions}
                        selectable={false}
                        sorting={{
                            enabled: true,
                            onSort: () => {}
                        }}
                        striped={true}
                        hover={true}
                        bordered={true}
                        search={search}
                        setSearch={setSearch}
                        pagination={pagination}
                    />
                </div>
            </BasicPage>

            <RejectModal
                show={showRejectModal}
                setShow={setShowRejectModal}
                request={selectedRequest}
                onConfirm={confirmReject}
            />
        </>
    );
}

export default Main;
