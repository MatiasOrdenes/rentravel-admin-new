import Lucide from "@/components/Base/Lucide";
import { Menu } from "@/components/Base/Headless";
import Pagination from "@/components/Base/Pagination";
import { FormSelect, FormCheck } from "@/components/Base/Form";
import departments from "@/fakers/departments";
import Table from "@/components/Base/Table";
import Button from "@/components/Base/Button";
import Dialog from "@/components/Base/Headless/Dialog";
import NiceScroll from "@/components/NiceScroll";
import _ from "lodash";
import { useTranslation } from "react-i18next";
import { useState, useMemo } from "react";

type RequestAction = "approve" | "reject";

const MyRequestTable = () => {
  const { t } = useTranslation();
  const [selectedRequests, setSelectedRequests] = useState<number[]>([]);
  const [showActionModal, setShowActionModal] = useState(false);
  const [currentAction, setCurrentAction] = useState<RequestAction | null>(null);
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);
  const [selectAll, setSelectAll] = useState(false);

  // Usar useMemo para que las solicitudes no cambien en cada render
  const requests = useMemo(() => 
    _.take(departments.fakeDepartments(), 10).map((dept, index) => ({
      ...dept,
      id: index,
      rating: _.random(3, 4) + _.random(1, 9) / 10
    })),
    []
  );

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
      setSelectedRequests(requests.map((_, index) => index));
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

  return (
    <div className="w-full box rounded-0 border-t border-slate-200/60 dark:border-darkmode-400 mb-10 relative">
      <div className="flex items-center justify-between px-4 py-2">
        <h1 className="text-2xl font-bold">{t("requests.title")}</h1>
        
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
                Nombre
              </Table.Td>
              <Table.Td className="w-48 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Vehiculo
              </Table.Td>
              <Table.Td className="w-40 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Fecha
              </Table.Td>
              <Table.Td className="w-32 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Garantia
              </Table.Td>
              <Table.Td className="w-40 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Puntuacion
              </Table.Td>
              <Table.Td className="w-24 py-4 font-medium bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Acciones
              </Table.Td>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {requests.map((faker) => (
              <Table.Tr key={faker.id} className="[&_td]:last:border-b-0">
                <Table.Td className="w-12 py-4 border-dashed dark:bg-darkmode-600">
                  <FormCheck.Input
                    type="checkbox"
                    checked={selectedRequests.includes(faker.id)}
                    onChange={() => handleCheckboxChange(faker.id)}
                  />
                </Table.Td>
                <Table.Td className="w-64 py-4 border-dashed dark:bg-darkmode-600">
                  <a href="" className="font-medium whitespace-nowrap">
                    {faker.name}
                  </a>
                  <div className="text-slate-500 text-xs whitespace-nowrap mt-0.5">
                    {faker.head}
                  </div>
                </Table.Td>
                <Table.Td className="w-48 py-4 border-dashed dark:bg-darkmode-600">
                  <div className="whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <a href="">{faker.location.name}</a>
                    </div>
                  </div>
                </Table.Td>
                <Table.Td className="w-40 py-4 border-dashed dark:bg-darkmode-600">
                  <div className="whitespace-nowrap">{faker.employees}</div>
                </Table.Td>
                <Table.Td className="w-32 py-4 border-dashed dark:bg-darkmode-600">
                  <div className="text-center">Si</div>
                </Table.Td>
                <Table.Td className="w-40 py-4 border-dashed dark:bg-darkmode-600">
                  <div className="flex items-center">
                    <div className="flex items-center">
                      <Lucide
                        icon="Star"
                        className="w-3.5 h-3.5 mr-1 text-pending fill-pending/30"
                      />
                      <Lucide
                        icon="Star"
                        className="w-3.5 h-3.5 mr-1 text-pending fill-pending/30"
                      />
                      <Lucide
                        icon="Star"
                        className="w-3.5 h-3.5 mr-1 text-pending fill-pending/30"
                      />
                      <Lucide
                        icon="Star"
                        className="w-3.5 h-3.5 mr-1 text-pending fill-pending/30"
                      />
                      <Lucide
                        icon="Star"
                        className="w-3.5 h-3.5 mr-1 text-slate-400 fill-slate/30"
                      />
                    </div>
                    <div className="ml-1 text-xs text-slate-500">
                      ({faker.rating.toFixed(1)}+)
                    </div>
                  </div>
                </Table.Td>
                <Table.Td className="w-24 relative py-4 border-dashed dark:bg-darkmode-600">
                  <div className="flex items-center justify-center">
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
                            handleOpenActionModal("approve", faker.id)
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
                            handleOpenActionModal("reject", faker.id)
                          }
                        >
                          <Lucide icon="X" className="w-4 h-4 mr-2" />
                          Rechazar
                        </Menu.Item>
                      </Menu.Items>
                    </Menu>
                  </div>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </NiceScroll>

      <div className="flex flex-col-reverse flex-wrap items-center p-2 flex-reverse gap-y-2 sm:flex-row">
        <Pagination className="flex-1 w-full mr-auto sm:w-auto">
          <Pagination.Link>
            <Lucide icon="ChevronsLeft" className="w-4 h-4" />
          </Pagination.Link>
          <Pagination.Link>
            <Lucide icon="ChevronLeft" className="w-4 h-4" />
          </Pagination.Link>
          <Pagination.Link>...</Pagination.Link>
          <Pagination.Link>1</Pagination.Link>
          <Pagination.Link active>2</Pagination.Link>
          <Pagination.Link>3</Pagination.Link>
          <Pagination.Link>...</Pagination.Link>
          <Pagination.Link>
            <Lucide icon="ChevronRight" className="w-4 h-4" />
          </Pagination.Link>
          <Pagination.Link>
            <Lucide icon="ChevronsRight" className="w-4 h-4" />
          </Pagination.Link>
        </Pagination>
        <FormSelect className="sm:w-20 rounded-[0.5rem]">
          <option>10</option>
          <option>25</option>
          <option>35</option>
          <option>50</option>
        </FormSelect>
      </div>

      {/* Modal de acción (en blanco para implementación futura) */}
      <Dialog
        open={showActionModal}
        onClose={() => {
          setShowActionModal(false);
          setCurrentAction(null);
          setCurrentRequestId(null);
        }}
      >
        <Dialog.Panel>
          <div className="p-10 text-center">
            {currentRequestId !== null ? (
              <div className="text-6xl font-bold text-primary">
                {currentRequestId}
              </div>
            ) : (
              <div className="text-4xl font-bold text-primary">
                {selectedRequests.join(", ")}
              </div>
            )}
          </div>
          <div className="px-5 pb-8 text-center">
            <Button
              type="button"
              variant="outline-secondary"
              onClick={() => {
                setShowActionModal(false);
                setCurrentAction(null);
                setCurrentRequestId(null);
              }}
              className="w-24"
            >
              Cerrar
            </Button>
          </div>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
};

export default MyRequestTable;