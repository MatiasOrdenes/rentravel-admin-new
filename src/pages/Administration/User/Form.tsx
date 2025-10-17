import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import {UseFormReturn} from "react-hook-form";
import { UserFormData } from './useUserForm'; // ← IMPORTAR EL TIPO

type FormProps = {
    methods: UseFormReturn<UserFormData>;
};

function Form({ methods }: FormProps) {
    const { register, formState: { errors } } = methods;

    return (
        <>
            <div>
                <FormLabel htmlFor="firstName">Nombre</FormLabel>
                <FormInput
                    {...register("firstName")}
                    id="firstName"
                    type="text"
                    placeholder="nombre"
                    className={errors.firstName ? "border-red-500" : ""}
                />
                {errors.firstName && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.firstName.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="lastName">Apellido</FormLabel>
                <FormInput
                    {...register("lastName")}
                    id="lastName"
                    type="text"
                    placeholder="apellido"
                    className={errors.lastName ? "border-red-500" : ""}
                />
                {errors.lastName && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.lastName.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="email">Email</FormLabel>
                <FormInput
                    {...register("email")}
                    id="email"
                    type="email"
                    placeholder="correo"
                    className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                    </div>
                )}
            </div>

            <div className="mt-3">
                <FormLabel htmlFor="password">Password</FormLabel>
                <FormInput
                    {...register("password")}
                    id="password"
                    type="password"
                    placeholder="password (opcional en edición)"
                    autoComplete="new-password"
                    className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && (
                    <div className="text-red-500 text-sm mt-1">
                        {errors.password.message}
                    </div>
                )}
            </div>
        </>
    );
}

export default Form;