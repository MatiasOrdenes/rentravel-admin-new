import { FormInput } from "@/components/Base/Form";
import TomSelect from "@/components/Base/TomSelect";
import { FormCheck } from "@/components/Base/Form";
import users from "@/fakers/users";
import Button from "@/components/Base/Button";
import countries from "@/fakers/countries";
import Lucide from "@/components/Base/Lucide";
import {useState} from "react";

interface Country {
    id?: number;
    name: string;
    code?: string;
    // Añade aquí las propiedades que realmente tiene tu faker de países
}


function Background () {
    const [selectedCountry, setSelectedCountry] = useState("1");
    const [dateOfBirth, setDateOfBirth] = useState<string>()
    return (
        <>
            <div className=" grid w-full col-span-12 xl:col-span-9">
                <div className="flex flex-col p-5 box box--stacked">
                    <div className="pb-5 mb-6 font-medium border-b border-dashed border-slate-300/70 text-[0.94rem]">
                        Profile Info
                    </div>
                    <div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Full Name</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Enter your full legal name as it appears on your
                                        official identification.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <div className="flex flex-col items-center md:flex-row">
                                    <FormInput
                                        type="text"
                                        className="first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10"
                                        placeholder={users.fakeUsers()[0].name.split(" ")[0]}
                                    />
                                    <FormInput
                                        type="text"
                                        className="first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10"
                                        placeholder={users.fakeUsers()[0].name.split(" ")[1]}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Date of Birth</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        This information is required to verify your age and
                                        provide age-appropriate services.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="date"
                                    value={dateOfBirth}
                                    onChange={(e : any) => setDateOfBirth(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Gender</div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Select your gender from the options.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <div className="flex flex-col items-center md:flex-row">
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="checkbox-switch-1"
                                                type="radio"
                                                value=""
                                            />
                                            <FormCheck.Label htmlFor="checkbox-switch-1">
                                                Male
                                            </FormCheck.Label>
                                        </FormCheck>
                                    </div>
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="checkbox-switch-2"
                                                type="radio"
                                                value=""
                                            />
                                            <FormCheck.Label htmlFor="checkbox-switch-2">
                                                Female
                                            </FormCheck.Label>
                                        </FormCheck>
                                    </div>
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="checkbox-switch-3"
                                                type="radio"
                                                value=""
                                            />
                                            <FormCheck.Label htmlFor="checkbox-switch-3">
                                                Prefer Not to Say
                                            </FormCheck.Label>
                                        </FormCheck>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Email</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Please provide a valid email address that you have
                                        access to.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    placeholder={users.fakeUsers()[0].email}
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Phone Number</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Please provide a valid phone number where we can reach
                                        you if needed.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <div className="flex flex-col items-center md:flex-row">
                                    <FormInput
                                        type="text"
                                        className="first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10"
                                        placeholder={users.fakeUsers()[0].phone}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Country</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Please specify the country you are currently residing
                                        in.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <TomSelect
                                    value={selectedCountry}
                                    onChange={(e : any) => {
                                        setSelectedCountry(e.target.value);
                                    }}
                                    options={{
                                        placeholder: "Select your country",
                                    }}
                                    className="w-full"
                                >
                                    {countries.fakeCountries().map((faker: Country, fakerKey: number) => (
                                        <option key={fakerKey} value={fakerKey}>
                                            {faker.name}
                                        </option>
                                    ))}
                                </TomSelect>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Address Line 1</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Enter the primary line of your physical address,
                                        typically including your house or building number and
                                        street name.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    placeholder={users.fakeUsers()[0].location}
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">State / Province</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Required
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Please select your state or province from the provided
                                        list.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    placeholder={users.fakeUsers()[0].location}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col grid-cols-12 mt-10">
                            <div className="pb-2 mb-5 font-medium border-b border-dashed border-slate-300/70 text-[0.94rem] grids-col-span-12">
                                Documentos Requeridos
                            </div>
                            <div>
                                <div className="grid grid-cols-12 items-center gap-4 py-2">
                                    {/* Icono (2 columnas) */}
                                    <div className="col-span-1 justify-center ">
                                        <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-green-200">
                                            <Lucide icon="Check" className="stroke-[1.3] w-4 h-4 text-green-600 fill-primary/10" />
                                        </div>
                                    </div>

                                    {/* Texto (7 columnas) */}
                                    <div className="col-span-8 px-4 md:px-0">
                                        <div className="font-medium">Documento Ejemplo 1</div>
                                    </div>

                                    {/* Botón (3 columnas) */}
                                    <div className="col-span-3 flex justify-end">
                                        <Button variant="outline-primary" className="border-primary/50">
                                            <Lucide icon="Image" className="stroke-[1.3] w-4 h-4 mr-2.5" />
                                            Subir
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-12 items-center gap-4 py-2">
                                    {/* Icono (2 columnas) */}
                                    <div className="col-span-1 justify-center">
                                        <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-red-200">
                                            <Lucide icon="X" className="stroke-[1.3] w-4 h-4 text-red-600 fill-primary/10" />
                                        </div>
                                    </div>

                                    {/* Texto (7 columnas) */}
                                    <div className="col-span-8 px-4 md:px-0">
                                        <div className="font-medium">Documento Ejemplo 2</div>
                                    </div>

                                    {/* Botón (3 columnas) */}
                                    <div className="col-span-3 flex justify-end">
                                        <Button variant="outline-primary" className="border-primary/50">
                                            <Lucide icon="Image" className="stroke-[1.3] w-4 h-4 mr-2.5" />
                                            Subir
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-12 items-center gap-4 py-2">
                                    {/* Icono (2 columnas) */}
                                    <div className="col-span-1 justify-center">
                                        <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-green-200">
                                            <Lucide icon="Check" className="stroke-[1.3] w-4 h-4 text-green-600 fill-primary/10" />
                                        </div>
                                    </div>

                                    {/* Texto (7 columnas) */}
                                    <div className="col-span-8 px-4 md:px-0">
                                        <div className="font-medium">Documento Ejemplo 3</div>
                                    </div>

                                    {/* Botón (3 columnas) */}
                                    <div className="col-span-3 flex justify-end">
                                        <Button variant="outline-primary" className="border-primary/50">
                                            <Lucide icon="Image" className="stroke-[1.3] w-4 h-4 mr-2.5" />
                                            Subir
                                        </Button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>


                </div>

            </div>
        </>
    );
}

export default Background;