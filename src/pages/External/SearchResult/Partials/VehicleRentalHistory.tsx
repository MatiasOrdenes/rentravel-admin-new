import Lucide from "@/components/Base/Lucide";
import Pagination from "@/components/Base/Pagination";
import { FormSelect } from "@/components/Base/Form";
import transactions from "@/fakers/transactions";
import Table from "@/components/Base/Table";
import { useState } from "react";
import clsx from "clsx";
import _ from "lodash";
import { useTranslation } from "react-i18next";

function VehicleRentalHistory() {
    const { t } = useTranslation("external");
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const totalPages = 5;

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handlePerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    return (
        <div className="mt-3.5">
            <div className="flex flex-col box--stacked">
                <div className="overflow-auto xl:overflow-visible">
                    <Table className="border-b border-slate-200/60">
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    {t("vehicle-rental-history.client-name")}
                                </Table.Td>
                                <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    {t("vehicle-rental-history.status")}
                                </Table.Td>
                                <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    {t("vehicle-rental-history.rental-date")}
                                </Table.Td>
                                <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    {t("vehicle-rental-history.return-date")}
                                </Table.Td>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            {_.take(transactions.fakeTransactions(), perPage).map(
                                (faker, fakerKey) => (
                                    <Table.Tr
                                        key={fakerKey}
                                        className="[&_td]:last:border-b-0"
                                    >
                                        <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                            <div className="font-medium whitespace-nowrap">
                                                {faker.user.name}
                                            </div>
                                            <div className="text-slate-500 text-xs whitespace-nowrap mt-0.5">
                                                {t("vehicle-rental-history.vehicle-rented")} {_.random(2, 10)} {t("vehicle-rental-history.times-rented")}
                                            </div>
                                        </Table.Td>

                                        <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                            <div
                                                className={clsx([
                                                    "flex items-center",
                                                    faker.orderStatus.textColor,
                                                ])}
                                            >
                                                <Lucide
                                                    icon="Car"
                                                    className="w-3.5 h-3.5 stroke-[1.7]"
                                                />
                                                <div className="ml-1.5 whitespace-nowrap">
                                                    {faker.orderStatus.name}
                                                </div>
                                            </div>
                                        </Table.Td>
                                        <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                            <div className="whitespace-nowrap">
                                                {faker.orderDate}
                                            </div>
                                        </Table.Td>
                                        <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                            <div className="whitespace-nowrap">
                                                {faker.orderDate}
                                            </div>
                                        </Table.Td>
                                    </Table.Tr>
                                )
                            )}
                        </Table.Tbody>
                    </Table>
                </div>
                <div className="flex flex-col-reverse flex-wrap items-center p-5 flex-reverse gap-y-2 sm:flex-row">
                    <Pagination className="flex-1 w-full mr-auto sm:w-auto">
                        <Pagination.Link onClick={() => handlePageChange(1)}>
                            <Lucide icon="ChevronsLeft" className="w-4 h-4" />
                        </Pagination.Link>
                        <Pagination.Link onClick={() => handlePageChange(currentPage - 1)}>
                            <Lucide icon="ChevronLeft" className="w-4 h-4" />
                        </Pagination.Link>
                        <Pagination.Link>...</Pagination.Link>
                        <Pagination.Link active={currentPage === 1} onClick={() => handlePageChange(1)}>1</Pagination.Link>
                        <Pagination.Link active={currentPage === 2} onClick={() => handlePageChange(2)}>2</Pagination.Link>
                        <Pagination.Link active={currentPage === 3} onClick={() => handlePageChange(3)}>3</Pagination.Link>
                        <Pagination.Link>...</Pagination.Link>
                        <Pagination.Link onClick={() => handlePageChange(currentPage + 1)}>
                            <Lucide icon="ChevronRight" className="w-4 h-4" />
                        </Pagination.Link>
                        <Pagination.Link onClick={() => handlePageChange(totalPages)}>
                            <Lucide icon="ChevronsRight" className="w-4 h-4" />
                        </Pagination.Link>
                    </Pagination>
                    <FormSelect 
                        className="sm:w-20 rounded-[0.5rem]"
                        value={perPage}
                        onChange={handlePerPageChange}
                    >
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="35">35</option>
                        <option value="50">50</option>
                    </FormSelect>
                </div>
            </div>
        </div>
    );
}

export default VehicleRentalHistory;
