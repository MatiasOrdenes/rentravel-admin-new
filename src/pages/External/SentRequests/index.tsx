import Lucide from "@/components/Base/Lucide";
import Pagination from "@/components/Base/Pagination";
import { FormSelect } from "@/components/Base/Form";
import Table from "@/components/Base/Table";
import Button from "@/components/Base/Button";
import NiceScroll from "@/components/NiceScroll";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useVehicleRequests } from "@/hooks/useVehicleRequests";
import type { VehicleRequest } from "@/types/entities";
import RequestDetailModal from "@/pages/External/Request/Partials/RequestDetailModal";
import PaymentProviderModal from "@/pages/External/Request/Partials/PaymentProviderModal";

const MyRequestTable = () => {
  const { t } = useTranslation();
  const { 
    requests, 
    loading,
    page,
    perPage,
    total,
    totalPages,
    setPage,
    setPerPage,
  } = useVehicleRequests();
  
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<VehicleRequest | null>(null);
  const [showPaymentProviderModal, setShowPaymentProviderModal] = useState(false);
  const [requestForPayment, setRequestForPayment] = useState<VehicleRequest | null>(null);

  // Formatear fecha
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Obtener estado de la solicitud
  const getRequestStatus = (approved: boolean | null) => {
    if (approved === null) return { text: "Pendiente", color: "text-warning" };
    if (approved === true) return { text: "Aprobada", color: "text-success" };
    return { text: "Rechazada", color: "text-danger" };
  };

  // Abrir modal de detalles
  const handleOpenDetail = (request: VehicleRequest) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  // Abrir modal de proveedor de pago
  const handleGoToPayment = (request: VehicleRequest) => {
    setRequestForPayment(request);
    setShowPaymentProviderModal(true);
  };

  return (
    <div className="w-full box rounded-0 border-t border-slate-200/60 dark:border-darkmode-400 mb-10 relative">
      <div className="flex items-center justify-between px-4 py-2">
        <div>
          <h1 className="text-2xl font-bold">Solicitudes Enviadas</h1>
          {!loading && total > 0 && (
            <p className="text-sm text-slate-500 mt-1">
              Mostrando {((page - 1) * perPage) + 1} - {Math.min(page * perPage, total)} de {total} solicitudes
            </p>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Lucide icon="Loader" className="w-10 h-10 animate-spin mx-auto mb-3 text-primary" />
            <p className="text-slate-500">Cargando solicitudes...</p>
          </div>
        </div>
      ) : requests.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Lucide icon="Inbox" className="w-16 h-16 mx-auto mb-3 text-slate-400" />
            <p className="text-slate-500 text-lg">No tienes solicitudes</p>
          </div>
        </div>
      ) : (
        <>
          <NiceScroll updateTracker={false} className="overflow-x-auto border-t">
            <Table>
              <Table.Thead className="rounded-full">
                <Table.Tr>
                  <Table.Td className="w-64 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Vehículo
                  </Table.Td>
                  <Table.Td className="w-48 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Ciudad
                  </Table.Td>
                  <Table.Td className="w-40 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Fecha Inicio
                  </Table.Td>
                  <Table.Td className="w-40 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Fecha Fin
                  </Table.Td>
                  <Table.Td className="w-32 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Garantía
                  </Table.Td>
                  <Table.Td className="w-40 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Estado
                  </Table.Td>
                  <Table.Td className="w-24 py-4 font-medium bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Acciones
                  </Table.Td>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {requests.map((request) => {
                  const status = getRequestStatus(request.approved);
                  
                  return (
                    <Table.Tr key={request.id} className="[&_td]:last:border-b-0">
                      <Table.Td className="w-64 py-4 border-dashed dark:bg-darkmode-600">
                        <div className="font-medium whitespace-nowrap">
                          {request.vehicle?.nombre || 'N/A'}
                        </div>
                        <div className="text-slate-500 text-xs whitespace-nowrap mt-0.5">
                          {request.vehicle?.vehicleType?.name || 'Sin tipo'}
                        </div>
                      </Table.Td>
                      <Table.Td className="w-48 py-4 border-dashed dark:bg-darkmode-600">
                        <div className="whitespace-nowrap">
                          {request.vehicle?.city?.name || 'Sin ciudad'}
                        </div>
                      </Table.Td>
                      <Table.Td className="w-40 py-4 border-dashed dark:bg-darkmode-600">
                        <div className="whitespace-nowrap">{formatDate(request.startDate)}</div>
                      </Table.Td>
                      <Table.Td className="w-40 py-4 border-dashed dark:bg-darkmode-600">
                        <div className="whitespace-nowrap">{formatDate(request.endDate)}</div>
                      </Table.Td>
                      <Table.Td className="w-32 py-4 border-dashed dark:bg-darkmode-600">
                        <div className="text-center">
                          {request.acceptWarranty ? "Sí" : "No"}
                        </div>
                      </Table.Td>
                      <Table.Td className="w-40 py-4 border-dashed dark:bg-darkmode-600">
                        <div className={`font-medium ${status.color}`}>
                          {status.text}
                        </div>
                        {request.approvedAt && (
                          <div className="text-slate-500 text-xs mt-0.5">
                            {formatDate(request.approvedAt)}
                          </div>
                        )}
                      </Table.Td>
                      <Table.Td className="w-24 relative py-4 border-dashed dark:bg-darkmode-600">
                        <div className="flex items-center justify-center gap-1">
                          {request.approved === true && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleGoToPayment(request)}
                              className="px-3 py-1"
                            >
                              <Lucide icon="CreditCard" className="w-4 h-4 mr-1" />
                              Ir a Pagar
                            </Button>
                          )}
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleOpenDetail(request)}
                            className="px-2 py-1"
                          >
                            <Lucide icon="Eye" className="w-4 h-4" />
                          </Button>
                        </div>
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </NiceScroll>

          <div className="flex flex-col-reverse flex-wrap items-center p-2 flex-reverse gap-y-2 sm:flex-row">
            <Pagination className="flex-1 w-full mr-auto sm:w-auto">
              <Pagination.Link 
                onClick={() => setPage(1)}
                disabled={page === 1}
              >
                <Lucide icon="ChevronsLeft" className="w-4 h-4" />
              </Pagination.Link>
              <Pagination.Link 
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
              >
                <Lucide icon="ChevronLeft" className="w-4 h-4" />
              </Pagination.Link>
              
              {/* Páginas */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                
                return (
                  <Pagination.Link
                    key={pageNum}
                    active={page === pageNum}
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </Pagination.Link>
                );
              })}
              
              <Pagination.Link 
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
              >
                <Lucide icon="ChevronRight" className="w-4 h-4" />
              </Pagination.Link>
              <Pagination.Link 
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages}
              >
                <Lucide icon="ChevronsRight" className="w-4 h-4" />
              </Pagination.Link>
            </Pagination>
            <FormSelect 
              className="sm:w-20 rounded-[0.5rem]"
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={35}>35</option>
              <option value={50}>50</option>
            </FormSelect>
          </div>
        </>
      )}

      {/* Modal de detalles */}
      <RequestDetailModal 
        show={showDetailModal}
        setShow={setShowDetailModal}
        request={selectedRequest}
      />

      {/* Modal de selección de proveedor de pago */}
      <PaymentProviderModal
        show={showPaymentProviderModal}
        setShow={setShowPaymentProviderModal}
        request={requestForPayment}
      />
    </div>
  );
};

export default MyRequestTable;