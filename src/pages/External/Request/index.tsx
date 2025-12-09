import Lucide from "@/components/Base/Lucide";
import { Menu } from "@/components/Base/Headless";
import Pagination from "@/components/Base/Pagination";
import { FormSelect, FormCheck } from "@/components/Base/Form";
import Table from "@/components/Base/Table";
import Button from "@/components/Base/Button";
import Dialog from "@/components/Base/Headless/Dialog";
import NiceScroll from "@/components/NiceScroll";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useReceivedRequests } from "@/hooks/useReceivedRequests";
import type { VehicleRequest } from "@/types/entities";
import RequestDetailModal from "@/pages/External/Request/Partials/RequestDetailModal";

type RequestAction = "approve" | "reject";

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
    handleApprove, 
    handleReject, 
    handleBulkApprove, 
    handleBulkReject 
  } = useReceivedRequests();
  
  const [selectedRequests, setSelectedRequests] = useState<number[]>([]);
  const [showActionModal, setShowActionModal] = useState(false);
  const [currentAction, setCurrentAction] = useState<RequestAction | null>(null);
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);
  const [selectAll, setSelectAll] = useState(false);
  const [message, setMessage] = useState("");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<VehicleRequest | null>(null);

  // Debug: ver los valores de paginación
  useEffect(() => {
    console.log('Pagination state:', { page, perPage, total, totalPages, requestsCount: requests.length });
  }, [page, perPage, total, totalPages, requests]);

  // Resetear la selección cuando cambian las solicitudes
  useEffect(() => {
    setSelectedRequests([]);
    setSelectAll(false);
  }, [requests]);

  // Manejar selección individual
  const handleCheckboxChange = (requestId: number) => {
    setSelectedRequests((prev) =>
      prev.includes(requestId)
        ? prev.filter((id) => id !== requestId)
        : [...prev, requestId]
    );
  };

  // Manejar selección de todos
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRequests([]);
    } else {
      setSelectedRequests(requests.map((req) => req.id));
    }
    setSelectAll(!selectAll);
  };

  // Abrir modal para acción individual
  const handleOpenActionModal = (action: RequestAction, requestId: number) => {
    setCurrentAction(action);
    setCurrentRequestId(requestId);
    setShowActionModal(true);
  };

  // Abrir modal para acción masiva
  const handleBulkAction = (action: RequestAction) => {
    setCurrentAction(action);
    setCurrentRequestId(null); // Indica que es acción masiva
    setShowActionModal(true);
  };

  // Confirmar acción
  const handleConfirmAction = async () => {
    if (!currentAction) return;
    
    if (!message || message.trim() === '') {
      alert('El mensaje es requerido');
      return;
    }

    let success = false;

    if (currentRequestId !== null) {
      // Acción individual
      if (currentAction === "approve") {
        success = await handleApprove(currentRequestId, message);
      } else {
        success = await handleReject(currentRequestId, message);
      }
    } else {
      // Acción masiva - filtrar IDs válidos
      const validIds = selectedRequests.filter(id => typeof id === 'number' && !isNaN(id) && id > 0);
      
      console.log('Selected requests:', selectedRequests);
      console.log('Valid IDs:', validIds);
      
      if (validIds.length === 0) {
        alert('No hay solicitudes válidas seleccionadas');
        return;
      }
      
      if (currentAction === "approve") {
        success = await handleBulkApprove(validIds, message);
      } else {
        success = await handleBulkReject(validIds, message);
      }
    }

    if (success) {
      setShowActionModal(false);
      setCurrentAction(null);
      setCurrentRequestId(null);
      setSelectedRequests([]);
      setSelectAll(false);
      setMessage('');
    }
  };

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

  return (
    <div className="w-full box rounded-0 border-t border-slate-200/60 dark:border-darkmode-400 mb-10 relative">
      <div className="flex items-center justify-between px-4 py-2">
        <div>
          <h1 className="text-2xl font-bold">{t("requests.title")}</h1>
          {!loading && total > 0 && (
            <p className="text-sm text-slate-500 mt-1">
              Mostrando {((page - 1) * perPage) + 1} - {Math.min(page * perPage, total)} de {total} solicitudes
            </p>
          )}
        </div>
        
        {/* Botones para acciones masivas */}
        {selectedRequests.length >= 2 && (
          <div className="flex gap-2">
            <Button
              variant="primary"
              onClick={() => handleBulkAction("approve")}
            >
              <Lucide icon="Check" className="w-4 h-4 mr-2" />
              Aprobar ({selectedRequests.length})
            </Button>
            <Button
              variant="danger"
              onClick={() => handleBulkAction("reject")}
            >
              <Lucide icon="X" className="w-4 h-4 mr-2" />
              Rechazar ({selectedRequests.length})
            </Button>
          </div>
        )}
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
                  <Table.Td className="w-12 py-4 font-medium bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    <FormCheck.Input
                      type="checkbox"
                      checked={selectAll}
                      onChange={handleSelectAll}
                    />
                  </Table.Td>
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
                  const isPending = request.approved === null;
                  
                  return (
                    <Table.Tr key={request.id} className="[&_td]:last:border-b-0">
                      <Table.Td className="w-12 py-4 border-dashed dark:bg-darkmode-600">
                        <FormCheck.Input
                          type="checkbox"
                          checked={selectedRequests.includes(request.id)}
                          onChange={() => handleCheckboxChange(request.id)}
                          disabled={!isPending}
                        />
                      </Table.Td>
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
                          {isPending && (
                            <Menu className="h-5">
                              <Menu.Button className="w-5 h-5 text-slate-500">
                                <Lucide
                                  icon="EllipsisVertical"
                                  className="w-5 h-5 stroke-slate-400/70 fill-slate-400/70"
                                />
                              </Menu.Button>
                              <Menu.Items className="w-40">
                                <Menu.Item
                                  onClick={() =>
                                    handleOpenActionModal("approve", request.id)
                                  }
                                >
                                  <Lucide
                                    icon="Check"
                                    className="w-4 h-4 mr-2 text-success"
                                  />
                                  Aprobar
                                </Menu.Item>
                                <Menu.Item
                                  className="text-danger"
                                  onClick={() =>
                                    handleOpenActionModal("reject", request.id)
                                  }
                                >
                                  <Lucide icon="X" className="w-4 h-4 mr-2" />
                                  Rechazar
                                </Menu.Item>
                              </Menu.Items>
                            </Menu>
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

      {/* Modal de confirmación */}
      <Dialog
        open={showActionModal}
        onClose={() => {
          setShowActionModal(false);
          setCurrentAction(null);
          setCurrentRequestId(null);
          setMessage('');
        }}
      >
        <Dialog.Panel>
          <div className="p-5">
            <div className="text-center">
              <Lucide
                icon={currentAction === "approve" ? "Check" : "X"}
                className={`w-16 h-16 mx-auto mt-3 ${
                  currentAction === "approve" ? "text-success" : "text-danger"
                }`}
              />
              <div className="mt-5 text-3xl">
                {currentAction === "approve" ? "Aprobar" : "Rechazar"} solicitud{currentRequestId === null ? "es" : ""}
              </div>
              <div className="mt-2 text-slate-500 mb-4">
                {currentRequestId !== null ? (
                  <>Escribe un mensaje para {currentAction === "approve" ? "aprobar" : "rechazar"} esta solicitud</>
                ) : (
                  <>Escribe un mensaje para {currentAction === "approve" ? "aprobar" : "rechazar"} {selectedRequests.length} solicitudes</>
                )}
              </div>
            </div>
            
            <div className="mt-4 text-left">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Mensaje *
              </label>
              <textarea
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                rows={4}
                placeholder={`Escribe un mensaje para ${currentAction === "approve" ? "aprobar" : "rechazar"} la(s) solicitud(es)...`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <div className="px-5 pb-8 flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline-secondary"
              onClick={() => {
                setShowActionModal(false);
                setCurrentAction(null);
                setCurrentRequestId(null);
                setMessage('');
              }}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant={currentAction === "approve" ? "primary" : "danger"}
              onClick={handleConfirmAction}
            >
              {currentAction === "approve" ? "Aprobar" : "Rechazar"}
            </Button>
          </div>
        </Dialog.Panel>
      </Dialog>

      {/* Modal de detalles */}
      <RequestDetailModal 
        show={showDetailModal}
        setShow={setShowDetailModal}
        request={selectedRequest}
      />
    </div>
  );
};

export default MyRequestTable;