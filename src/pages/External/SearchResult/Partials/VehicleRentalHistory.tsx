import Lucide from "@/components/Base/Lucide";
import { Menu } from "@/components/Base/Headless";
import Pagination from "@/components/Base/Pagination";
import { FormCheck, FormSelect } from "@/components/Base/Form";
import Tippy from "@/components/Base/Tippy";
import transactions from "@/fakers/transactions";
import Table from "@/components/Base/Table";
import { useState } from "react";
import clsx from "clsx";
import _ from "lodash";
import { useTranslation } from "react-i18next";

function VehicleRentalHistory() {
    const { t } = useTranslation("external");
    const [selectedUser, setSelectedUser] = useState("1");


    return (
        <div className="mt-3.5">
            <div className="flex flex-col box--stacked">
                <div className="overflow-auto xl:overflow-visible">
                    <Table className="border-b border-slate-200/60">
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Td className="w-5 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    <FormCheck.Input type="checkbox" />
                                </Table.Td>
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
                                <Table.Td className="py-4 font-medium text-center border-t w-36 bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                                    {t("vehicle-rental-history.action")}
                                </Table.Td>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            {_.take(transactions.fakeTransactions(), 10).map(
                                (faker, fakerKey) => (
                                    <Table.Tr
                                        key={fakerKey}
                                        className="[&_td]:last:border-b-0"
                                    >
                                        <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                            <FormCheck.Input type="checkbox" />
                                        </Table.Td>
                                        <Table.Td className="py-4 border-dashed w-44 dark:bg-darkmode-600">
                                            <div className="flex items-center">
                                                <div className="w-9 h-9 image-fit zoom-in">
                                                    <Tippy
                                                        as="img"
                                                        alt="Tailwise - Admin Dashboard Template"
                                                        className="rounded-full shadow-[0px_0px_0px_2px_#fff,_1px_1px_5px_rgba(0,0,0,0.32)] dark:shadow-[0px_0px_0px_2px_#3f4865,_1px_1px_5px_rgba(0,0,0,0.32)]"
                                                        src={faker.user.photo}
                                                        content={faker.user.name}
                                                    />
                                                </div>
                                                <div className="ml-3.5">
                                                    <a
                                                        href=""
                                                        className="font-medium whitespace-nowrap"
                                                    >
                                                        {faker.user.name}
                                                    </a>
                                                    <div className="flex text-slate-500 text-xs whitespace-nowrap mt-0.5">
                                                        {t("vehicle-rental-history.vehicle-rented")}
                                                        <a href="" className="block ml-1 truncate w-44">
                                                            {_.random(2, 10)} {t("vehicle-rental-history.times-rented")}
                                                        </a>
                                                    </div>
                                                </div>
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
                                        <Table.Td className="relative py-4 border-dashed dark:bg-darkmode-600">
                                            <div className="flex items-center justify-center">
                                                <Menu className="h-5">
                                                    <Menu.Button className="w-5 h-5 text-slate-500">
                                                        <Lucide
                                                            icon="EllipsisVertical"
                                                            className="w-5 h-5 stroke-slate-400/70 fill-slate-400/70"
                                                        />
                                                    </Menu.Button>
                                                    <Menu.Items className="w-40">
                                                        <Menu.Item>
                                                            <Lucide
                                                                icon="SquareCheck"
                                                                className="w-4 h-4 mr-2"
                                                            />{" "}
                                                            Edit
                                                        </Menu.Item>
                                                        <Menu.Item className="text-danger">
                                                            <Lucide
                                                                icon="Trash2"
                                                                className="w-4 h-4 mr-2"
                                                            />
                                                            Delete
                                                        </Menu.Item>
                                                    </Menu.Items>
                                                </Menu>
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
            </div>
        </div>
    );
}

export default VehicleRentalHistory;

