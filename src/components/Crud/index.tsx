import BasicPage from "@/components/Pages/Basic"
import {CrudProps} from "@/types/components/common";
import DataTable from "@/components/DataTable";
import {useCrudService} from "@/components/Crud/useCrudService";
import { useTranslation } from "react-i18next";




function Main<T extends Record<string, any>,>(
    {
        title,
        columns,
        endpoint,
        actions,
        onRowSelect,
        onRowClick,
        onSort,
    } : CrudProps<T>
) {
    const {
        isLoading,
        setIsLoading,
        search,
        setSearch,
        pagination,
        data,
        handleRowSelect,
        handleRowClick,
        handleSort,
    } = useCrudService<T>({
        endpoint : endpoint,
        onRowSelect : onRowSelect,
        onRowClick : onRowClick,
        onSort : onSort,
    })
    const {t} = useTranslation("entities");
    return (
        <>
            <BasicPage title={{title: t(`entities.${title}`), icon : "Cog"}}>
                <div className="flex flex-col w-full h-full py-3">
                    <DataTable
                        data={data.items}
                        loading={isLoading}
                        columns={columns}
                        actions={actions}
                        selectable={false}
                        onRowSelect={handleRowSelect}
                        onRowClick={handleRowClick}
                        sorting={{
                            enabled: true,
                            onSort: handleSort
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
        </>
    );
}

export default Main;