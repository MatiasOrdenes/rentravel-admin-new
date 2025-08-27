import Slideover from "@/components/Base/Headless/Slideover";
import {useTranslation} from "react-i18next";
import Lucide from "@/components/Base/Lucide";
import {DataTableColumn} from "@/components/DataTable/useDataTableService";
import FormSwitch from "@/components/Base/Form/FormSwitch";

type ColumnSelectorProps<T extends Record<string, any>> = {
    show : boolean;
    setShow : (val: boolean) => void;
    columns: DataTableColumn<T>[];
    onColumnVisibilityChange : (key : keyof T) => void;
}

function ColumnSelector<T extends Record<string, any>>({show, setShow,columns, onColumnVisibilityChange} : ColumnSelectorProps<T>) {
    const {t} = useTranslation("components",{keyPrefix : "datatable.column-selector"});
    return (
        <>
            <Slideover size="sm" open={show} onClose={()=> {
                setShow(false);
            }}
            >
                <Slideover.Panel>
                    <Slideover.Title className="p-5">
                        <h2 className="mr-auto text-base font-medium flex">
                            <Lucide icon="Columns3Cog" className="w-5 h-5 mr-2" />
                            {t("title")}
                        </h2>
                    </Slideover.Title>
                    <Slideover.Description>
                        {
                            columns.map((column, columnKey) => (
                                <div className={"flex my-1"} key={columnKey}>
                                    <FormSwitch key={columnKey}>
                                        <FormSwitch.Input
                                            id={`switch-column-${String(column.key)}`}
                                            type="checkbox"
                                            checked={column.visible}
                                            onChange={() => onColumnVisibilityChange(column.key)}
                                        />
                                        <FormSwitch.Label htmlFor={`switch-column-${String(column.key)}`}>
                                            {column.label}
                                        </FormSwitch.Label>
                                    </FormSwitch>
                                </div>
                            ))
                        }
                    </Slideover.Description>
                </Slideover.Panel>
            </Slideover>
        </>
    );
}

export default ColumnSelector;