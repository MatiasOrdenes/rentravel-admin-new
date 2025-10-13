import BasicPage from "@/components/Pages/Basic"
import {CrudProps} from "@/types/components/common";
import DataTable from "@/components/DataTable";
import {useCrudService} from "@/components/Crud/useCrudService";
import { useTranslation } from "react-i18next";
import {cloneElement, ReactElement} from "react";
import SlideOverForm from "@/components/Crud/SlideOverForm";

function Main<T extends Record<string, any>,>(
    {
        entity,
        columns,
        endpoint,
        actions,
        dataTableActions,
        onRowSelect,
        onRowClick,
        onSort,
    } : CrudProps<T>
) {
    const {
        isLoading,
        search,
        setSearch,
        pagination,
        data,
        handleRowSelect,
        handleRowClick,
        handleSort,
        showForm,
        editingItem,
        formMode,
        isSubmitting,
        closeSlideOver,
        events, // Nuevos eventos disponibles
    } = useCrudService<T>({
        entity : entity,
        endpoint : endpoint,
        onRowSelect : onRowSelect,
        onRowClick : onRowClick,
        onSort : onSort,
    })
    const {t} = useTranslation("entities");

    return (
        <>
            <BasicPage title={{title: t(`entities.${entity}`), icon : "Cog"}}>
                <div className="flex flex-col w-full h-full py-3">
                    <DataTable
                        data={data.items}
                        loading={isLoading}
                        columns={columns}
                        actions={actions}
                        dataTableActions={dataTableActions}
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