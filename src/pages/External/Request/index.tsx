import Lucide from "@/components/Base/Lucide";
import { Menu } from "@/components/Base/Headless";
import Pagination from "@/components/Base/Pagination";
import { FormSelect, FormCheck } from "@/components/Base/Form";
import departments from "@/fakers/departments";
import Table from "@/components/Base/Table";
import _ from "lodash";
import {useTranslation} from "react-i18next";


const MyRequestTable = () => {
  const { t } = useTranslation();
  return (
    <div className=" w-full box rounded-0 border-t border-slate-200/60 dark:border-darkmode-400 mb-10">
      <h1 className={"text-2xl px-4 py-2 font-bold"}>{t("requests.title")}</h1>
      <div className={"overflow-x-auto border-t"}>
        <Table className="">
          <Table.Thead className={"rounded-full"}>
            <Table.Tr>
              <Table.Td className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                <FormCheck.Input type="checkbox" />
              </Table.Td>
              <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Nombre
              </Table.Td>
              <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Vehiculo
              </Table.Td>
              <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Fecha
              </Table.Td>
              <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Garantia
              </Table.Td>
              <Table.Td className="py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Puntuacion
              </Table.Td>
              <Table.Td className="py-4 font-medium bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                Acciones
              </Table.Td>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {_.take(departments.fakeDepartments(), 10).map(
                (faker, fakerKey) => (
                    <Table.Tr
                        key={fakerKey}
                        className="[&_td]:last:border-b-0"
                    >
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                        <FormCheck.Input type="checkbox" />
                      </Table.Td>
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                        <a
                            href=""
                            className="font-medium whitespace-nowrap"
                        >
                          {faker.name}
                        </a>
                        <div className="text-slate-500 text-xs whitespace-nowrap mt-0.5">
                          {faker.head}
                        </div>
                      </Table.Td>
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                        <div className="whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <a href="">{faker.location.name}</a>
                          </div>
                        </div>
                      </Table.Td>
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                        <div className="whitespace-nowrap">
                          {faker.employees}
                        </div>
                      </Table.Td>
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                        <div className="text-center">
                          Si
                        </div>
                      </Table.Td>
                      <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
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
                            ({_.random(3, 4)}.{_.random(1, 5)}+)
                          </div>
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
    </div>

  );
};

export default MyRequestTable;