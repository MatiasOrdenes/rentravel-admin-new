import {Dialog} from "@/components/Base/Headless";
import React, {useEffect, useRef, useState} from "react";
import Dropzone, { DropzoneElement } from "@/components/Base/Dropzone";
import axios from "axios";
import type {DocumentRequirement} from "@/types/entities"
import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormHelp from "@/components/Base/Form/FormHelp";
import {FormSelect} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
type NewVehicleFormProps = {
    showModal : boolean;
    setShowModal : (show : boolean) => void;
}

function NewVehicleForm({showModal, setShowModal} : NewVehicleFormProps) {
    const [documentos, setDocumentos] = useState<DocumentRequirement[]>([]);
    const dropzoneRef = useRef<DropzoneElement>();

    useEffect(() => {
        axios.get("/api/document-requirements/applicable-to/vehicle")
            .then(res => {
                setDocumentos(Array.isArray(res.data) ? res.data : []);
            })
            .catch(() => setDocumentos([]));
    }, []);
    return (
        <>
            <Dialog
                size="xl"
                open={showModal}
                onClose={() => setShowModal(false)}
            >
                <Dialog.Panel className="">
                    <div className="grid grid-cols-12 gap-4">
                        {/* Izquierda: Formulario de datos del vehículo */}
                        <div className="col-span-12 md:col-span-6 p-4 lg:p-10">
                            {/* Aquí irá el formulario del vehículo */}
                            <h2 className="text-xl font-bold mb-4">Datos del Vehículo</h2>
                            {/* Ejemplo de campo */}
                            <div className="mt-3">
                                <FormLabel htmlFor="regular-form-3">Vehicle-type</FormLabel>
                                <FormSelect className="mt-2 sm:mr-2" aria-label="Default select example">
                                    <option>Chris Evans</option>
                                    <option>Liam Neeson</option>
                                    <option>Daniel Craig</option>
                                </FormSelect>
                                <FormHelp>
                                    Lorem Ipsum is simply dummy text of the printing and
                                    typesetting industry.
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="regular-form-3">plate</FormLabel>
                                <FormInput id="regular-form-3" type="text" placeholder="With help" />
                                <FormHelp>
                                    chilean plate ex: AA-AA-99
                                </FormHelp>
                            </div>
                            <div className="mt-3">
                                <FormLabel htmlFor="regular-form-3">base price</FormLabel>
                                <FormInput id="regular-form-3" type="text" placeholder="With help" />
                                <FormHelp>
                                    chilean plate ex: AA-AA-99
                                </FormHelp>
                            </div>
                            <div className="mt-3">
                                <FormLabel htmlFor="regular-form-3">Brand</FormLabel>
                                <FormInput id="regular-form-3" type="text" placeholder="With help" />
                                <FormHelp>
                                    write down ur car's brand
                                </FormHelp>
                            </div>
                            {/* Agrega más campos aquí según lo necesites */}
                        </div>
                        {/* Derecha: Dropzone arriba, tabla abajo */}
                        <div className="col-span-12 md:col-span-6 p-4 lg:p-10">
                            {/* Dropzone arriba */}
                            <div className="flex-1 flex flex-col justify-center items-center mb-4">
                                <h2 className="text-xl font-bold mb-4">Imagen del Vehículo</h2>
                                <Dropzone getRef={(el)=> {dropzoneRef.current = el}}
                                          options={{
                                              url: "https://httpbin.org/post",
                                              thumbnailWidth: 150,
                                              maxFilesize: 0.5,
                                              headers: { "My-Awesome-Header": "header value" },
                                          }}
                                          className="dropzone"
                                >
                                    <div className="text-lg font-medium">
                                        Drop files here or click to upload.
                                    </div>
                                    <div className="text-gray-600">
                                        This is just a demo dropzone. Selected files are
                                        <span className="font-medium">not</span> actually
                                        uploaded.
                                    </div>
                                </Dropzone>

                            </div>
                            {/* Tabla de documentos abajo */}
                            <div className="flex-1 flex flex-col justify-center items-center mt-4">
                                <h2 className="text-xl font-bold mb-4">Documentos Requeridos</h2>
                                <table className="w-full">
                                    <tbody>
                                    {documentos.map(doc => (
                                        <tr key={doc.id}>
                                            <td className="py-2">{doc.name}</td>
                                            <td className="py-2">
                                                <input type="file" />
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <Dialog.Footer className={"mt-4"}>
                        <Button variant="primary" className="w-24">
                            Save
                        </Button>
                    </Dialog.Footer>
                </Dialog.Panel>

            </Dialog>
        </>
    );
}
export default NewVehicleForm;