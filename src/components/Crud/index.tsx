import BasicPage from "@/components/Pages/Basic"
import {CrudProps} from "@/types/components/common";
import DataTable, { DataTableColumn, DataTableAction } from "@/components/DataTable";
import {useState} from "react";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    status: "active" | "inactive";
}


function Main({title} : CrudProps) {

    const [users] = useState<User[]>([
        {
            id: 1,
            firstName: "Angelina",
            lastName: "Jolie",
            username: "@angelinajolie",
            email: "angelina@example.com",
            status: "active"
        },
        {
            id: 2,
            firstName: "Brad",
            lastName: "Pitt",
            username: "@bradpitt",
            email: "brad@example.com",
            status: "inactive"
        },
        {
            id: 3,
            firstName: "Charlie",
            lastName: "Hunnam",
            username: "@charliehunnam",
            email: "charlie@example.com",
            status: "active"
        }
    ]);

    const columns: DataTableColumn<User>[] = [
        {
            key: "id",
            label: "#",
            width: "12",
            sortable: true
        },
        {
            key: "firstName",
            label: "Nombre",
            sortable: true
        },
        {
            key: "lastName",
            label: "Apellido",
            sortable: true
        },
        {
            key: "username",
            label: "Usuario",
            sortable: true
        },
        {
            key: "email",
            label: "Email",
            sortable: true
        },
        {
            key: "status",
            label: "Estado",
            render: (value: string) => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                        value === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                    }`}
                >
                    {value === "active" ? "Activo" : "Inactivo"}
                </span>
            )
        }
    ];

    const actions: DataTableAction<User>[] = [
        {
            label: "Editar",
            icon: "Pencil",
            variant: "primary",
            onClick: (user) => {
                console.log("Editando usuario:", user);
            }
        },
        {
            label: "Eliminar",
            icon: "Trash2",
            variant: "danger",
            onClick: (user) => {
                console.log("Eliminando usuario:", user);
            },
            disabled: (user) => user.status === "active"
        }
    ];

    const handleRowSelect = (selectedUsers: User[]) => {
        console.log("Usuarios seleccionados:", selectedUsers);
    };

    const handleRowClick = (user: User) => {
        console.log("Click en usuario:", user);
    };

    const handleSort = (column: keyof User, order: "asc" | "desc") => {
        console.log("Ordenando por:", column, order);
    };

    return (
        <>
            <BasicPage title={{title: title, icon : "BrainCog"}}>
                <div className="flex flex-col w-full h-full py-5">
                    <DataTable
                        data={users}
                        columns={columns}
                        actions={actions}
                        selectable={true}
                        onRowSelect={handleRowSelect}
                        onRowClick={handleRowClick}
                        sorting={{
                            enabled: true,
                            onSort: handleSort
                        }}
                        striped={true}
                        hover={true}
                        bordered={true}
                    />

                </div>
            </BasicPage>
        </>
    );
}

export default Main;