import { FormInput, FormSelect } from "@/components/Base/Form";
import TomSelect from "@/components/Base/TomSelect";
import { FormCheck } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useState, useEffect } from "react";
import { getProfile, updateProfile, getUserDocuments, getDocumentRequirements, uploadDocument, deleteDocument, type UserProfile, type UserDocument, type DocumentRequirement } from "@/services/userService";
import { getCountries, getRegionsByCountry, getCitiesByRegion, type Country, type Region } from "@/services/commonService";
import type { City } from "@/types/entities";
import LoadingIcon from "@/components/Base/LoadingIcon";
import { Dialog } from "@/components/Base/Headless";
import { useApp } from "@/contexts/AppContext";

interface DocumentWithStatus extends DocumentRequirement {
    uploadedDocument?: UserDocument;
    isUploaded: boolean;
}

function Background() {
    const { showToast } = useApp();
    
    // Profile state
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [gender, setGender] = useState("");
    const [address, setAddress] = useState("");

    // Location state
    const [countries, setCountries] = useState<Country[]>([]);
    const [regions, setRegions] = useState<Region[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);
    const [selectedRegionId, setSelectedRegionId] = useState<number | null>(null);
    const [selectedCityId, setSelectedCityId] = useState<number | null>(null);

    // Documents state
    const [documents, setDocuments] = useState<DocumentWithStatus[]>([]);
    const [loadingDocuments, setLoadingDocuments] = useState(true);
    const [uploadingDocId, setUploadingDocId] = useState<number | null>(null);
    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState<UserDocument | null>(null);

    // Load profile data
    useEffect(() => {
        loadProfile();
        loadCountries();
        loadDocuments();
    }, []);

    // Load regions when country changes
    useEffect(() => {
        if (selectedCountryId) {
            loadRegions(selectedCountryId);
        } else {
            setRegions([]);
            setCities([]);
        }
    }, [selectedCountryId]);

    // Load cities when region changes
    useEffect(() => {
        if (selectedRegionId) {
            loadCities(selectedRegionId);
        } else {
            setCities([]);
        }
    }, [selectedRegionId]);

    const loadProfile = async () => {
        try {
            const profile = await getProfile();
            console.log("Profile loaded:", profile);
            setFirstName(profile.firstName || "");
            setLastName(profile.lastName || "");
            setEmail(profile.email || "");
            setPhone(profile.phone || "");
            setDateOfBirth(profile.dateOfBirth || "");
            setGender(profile.gender || "");
            setAddress(profile.address || "");
            
            // Load regions and cities FIRST, then set the IDs
            if (profile.countryId) {
                const regionsData = await getRegionsByCountry(profile.countryId);
                console.log("Regions loaded:", regionsData);
                setRegions(regionsData);
            }
            if (profile.regionId) {
                const citiesData = await getCitiesByRegion(profile.regionId);
                console.log("Cities loaded:", citiesData);
                setCities(citiesData);
            }
            
            // Now set the IDs after the data is loaded
            setSelectedCountryId(profile.countryId || null);
            setSelectedRegionId(profile.regionId || null);
            setSelectedCityId(profile.cityId || null);
        } catch (error) {
            console.error("Error loading profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const loadCountries = async () => {
        try {
            const data = await getCountries();
            console.log("Countries loaded:", data);
            setCountries(data);
        } catch (error) {
            console.error("Error loading countries:", error);
        }
    };

    const loadRegions = async (countryId: number) => {
        try {
            console.log("Loading regions for country:", countryId);
            const data = await getRegionsByCountry(countryId);
            console.log("Regions loaded:", data);
            setRegions(data);
        } catch (error) {
            console.error("Error loading regions:", error);
        }
    };

    const loadCities = async (regionId: number) => {
        try {
            console.log("Loading cities for region:", regionId);
            const data = await getCitiesByRegion(regionId);
            console.log("Cities loaded:", data);
            setCities(data);
        } catch (error) {
            console.error("Error loading cities:", error);
        }
    };

    const loadDocuments = async () => {
        try {
            setLoadingDocuments(true);
            const [requirements, userDocs] = await Promise.all([
                getDocumentRequirements(),
                getUserDocuments()
            ]);

            // Merge requirements with uploaded documents
            const docsWithStatus: DocumentWithStatus[] = requirements.map(req => {
                const uploaded = userDocs.find(doc => doc.documentRequirementId === req.id);
                return {
                    ...req,
                    uploadedDocument: uploaded,
                    isUploaded: !!uploaded
                };
            });

            setDocuments(docsWithStatus);
        } catch (error) {
            console.error("Error loading documents:", error);
        } finally {
            setLoadingDocuments(false);
        }
    };

    const handleSaveProfile = async () => {
        try {
            setSaving(true);
            const profileData = {
                firstName,
                lastName,
                phone,
                dateOfBirth,
                gender,
                countryId: selectedCountryId || undefined,
                regionId: selectedRegionId || undefined,
                cityId: selectedCityId || undefined,
                address
            };
            console.log('Saving profile with data:', profileData);
            await updateProfile(profileData);
            showToast({
                type: 'success',
                title: 'Perfil actualizado',
                description: 'Los cambios se guardaron exitosamente'
            });
        } catch (error: any) {
            console.error("Error saving profile:", error);
            console.error("Error response data:", error.response?.data);
            console.error("Error response status:", error.response?.status);
            showToast({
                type: 'error',
                title: 'Error al actualizar',
                description: error.response?.data?.message || 'No se pudo actualizar el perfil'
            });
        } finally {
            setSaving(false);
        }
    };

    const convertToBase64 = (file: File): Promise<string | ArrayBuffer | null> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    const handleUploadDocument = (documentRequirementId: number) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,.pdf';
        input.onchange = async (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file) return;

            // Validar tamaño (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                showToast({
                    type: 'warning',
                    title: 'Archivo muy grande',
                    description: 'El archivo no debe superar los 5MB'
                });
                return;
            }

            try {
                setUploadingDocId(documentRequirementId);
                
                // Convertir archivo a base64
                const base64 = await convertToBase64(file);
                
                await uploadDocument({
                    documentRequirementId,
                    filePath: base64 as string
                });
                
                await loadDocuments();
                showToast({
                    type: 'success',
                    title: 'Documento subido',
                    description: 'El documento se subió exitosamente'
                });
            } catch (error: any) {
                console.error('Error uploading document:', error);
                showToast({
                    type: 'error',
                    title: 'Error al subir',
                    description: error.response?.data?.message || 'No se pudo subir el documento'
                });
            } finally {
                setUploadingDocId(null);
            }
        };
        input.click();
    };

    const handleDeleteDocument = async (documentId: number) => {
        if (!confirm("¿Estás seguro de eliminar este documento?")) return;

        try {
            await deleteDocument(documentId);
            await loadDocuments(); // Reload documents
            showToast({
                type: 'success',
                title: 'Documento eliminado',
                description: 'El documento se eliminó exitosamente'
            });
        } catch (error: any) {
            console.error("Error deleting document:", error);
            showToast({
                type: 'error',
                title: 'Error al eliminar',
                description: error.response?.data?.message || 'No se pudo eliminar el documento'
            });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <LoadingIcon icon="spinning-circles" className="w-8 h-8" />
            </div>
        );
    }
    return (
        <>
            <div className="grid w-full col-span-12 xl:col-span-9">
                <div className="flex flex-col p-5 box box--stacked">
                    <div className="pb-5 mb-6 font-medium border-b border-dashed border-slate-300/70 text-[0.94rem]">
                        Información de Perfil
                    </div>
                    <div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Nombre Completo</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Ingrese su nombre completo tal como aparece en su identificación oficial.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <div className="flex flex-col items-center md:flex-row">
                                    <FormInput
                                        type="text"
                                        className="first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10"
                                        placeholder="Nombre"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                    <FormInput
                                        type="text"
                                        className="first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10"
                                        placeholder="Apellido"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Fecha de Nacimiento</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Esta información es necesaria para verificar su edad y proporcionar servicios apropiados.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="date"
                                    value={dateOfBirth}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Género</div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Seleccione su género de las opciones.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <div className="flex flex-col items-center md:flex-row">
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="gender-male"
                                                type="radio"
                                                name="gender"
                                                value="Masculino"
                                                checked={gender === "Masculino"}
                                                onChange={(e) => setGender(e.target.value)}
                                            />
                                            <FormCheck.Label htmlFor="gender-male">
                                                Masculino
                                            </FormCheck.Label>
                                        </FormCheck>
                                    </div>
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="gender-female"
                                                type="radio"
                                                name="gender"
                                                value="Femenino"
                                                checked={gender === "Femenino"}
                                                onChange={(e) => setGender(e.target.value)}
                                            />
                                            <FormCheck.Label htmlFor="gender-female">
                                                Femenino
                                            </FormCheck.Label>
                                        </FormCheck>
                                    </div>
                                    <div className="bg-white w-full px-3 py-2 border rounded-md shadow-sm border-slate-300/60 first:rounded-b-none first:md:rounded-bl-md first:md:rounded-r-none [&:not(:first-child):not(:last-child)]:-mt-px [&:not(:first-child):not(:last-child)]:md:mt-0 [&:not(:first-child):not(:last-child)]:md:-ml-px [&:not(:first-child):not(:last-child)]:rounded-none last:rounded-t-none last:md:rounded-l-none last:md:rounded-tr-md last:-mt-px last:md:mt-0 last:md:-ml-px focus:z-10 dark:bg-darkmode-600">
                                        <FormCheck>
                                            <FormCheck.Input
                                                id="gender-other"
                                                type="radio"
                                                name="gender"
                                                value="Prefiero no decir"
                                                checked={gender === "Prefiero no decir"}
                                                onChange={(e) => setGender(e.target.value)}
                                            />
                                            <FormCheck.Label htmlFor="gender-other">
                                                Prefiero no decir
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
                                        <div className="font-medium">Correo Electrónico</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            No Editable
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        El correo electrónico no se puede modificar.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    value={email}
                                    disabled
                                    className="bg-slate-100 cursor-not-allowed"
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Número de Teléfono</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Proporcione un número de teléfono válido donde podamos contactarlo.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    placeholder="+56 9 1234 5678"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">País</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Especifique el país donde reside actualmente.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <TomSelect
                                    value={selectedCountryId?.toString() || ""}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        console.log("Country changed:", value);
                                        setSelectedCountryId(value ? parseInt(value) : null);
                                        // Resetear región y ciudad cuando cambia el país
                                        setSelectedRegionId(null);
                                        setSelectedCityId(null);
                                    }}
                                    options={{
                                        placeholder: "Seleccione su país",
                                    }}
                                    className="w-full"
                                >
                                    <option value="">Seleccione un país</option>
                                    {countries.map((country) => (
                                        <option key={country.id} value={country.id}>
                                            {country.name}
                                        </option>
                                    ))}
                                </TomSelect>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Región</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Seleccione su región o estado.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormSelect
                                    value={selectedRegionId?.toString() || ""}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setSelectedRegionId(value ? parseInt(value) : null);
                                        // Resetear ciudad cuando cambia la región
                                        setSelectedCityId(null);
                                    }}
                                    className="w-full"
                                    disabled={!selectedCountryId}
                                >
                                    <option value="">Seleccione una región</option>
                                    {regions.map((region) => (
                                        <option key={region.id} value={region.id}>
                                            {region.name}
                                        </option>
                                    ))}
                                </FormSelect>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Ciudad</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Seleccione su ciudad.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormSelect
                                    value={selectedCityId?.toString() || ""}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setSelectedCityId(value ? parseInt(value) : null);
                                    }}
                                    className="w-full"
                                    disabled={!selectedRegionId}
                                >
                                    <option value="">Seleccione una ciudad</option>
                                    {cities.map((city) => (
                                        <option key={city.id} value={city.id}>
                                            {city.name}
                                        </option>
                                    ))}
                                </FormSelect>
                            </div>
                        </div>
                        <div className="flex-col block pt-2 mt-2 xl:items-center sm:flex xl:flex-row first:mt-0 first:pt-0">
                            <label className="inline-block mb-2 sm:mb-0 sm:mr-5 sm:text-right xl:w-60 xl:mr-14">
                                <div className="text-left">
                                    <div className="flex items-center">
                                        <div className="font-medium">Dirección</div>
                                        <div className="ml-2.5 px-2 py-0.5 bg-slate-100 text-slate-500 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md border border-slate-200">
                                            Requerido
                                        </div>
                                    </div>
                                    <div className="mt-1.5 xl:mt-3 text-xs leading-relaxed text-slate-500/80 dark:text-slate-400">
                                        Ingrese su dirección completa, incluyendo número de casa o edificio y nombre de la calle.
                                    </div>
                                </div>
                            </label>
                            <div className="flex-1 w-full mt-3 xl:mt-0">
                                <FormInput
                                    type="text"
                                    placeholder="Av. Principal 123, Depto 456"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                        </div>
                        
                        {/* Save Button */}
                        <div className="flex flex-col justify-end gap-3 mt-6 md:flex-row">
                            <Button
                                type="button"
                                variant="primary"
                                className="w-full md:w-52"
                                onClick={handleSaveProfile}
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <LoadingIcon icon="spinning-circles" className="w-4 h-4 mr-2" />
                                        Guardando...
                                    </>
                                ) : (
                                    <>
                                        <Lucide icon="Save" className="stroke-[1.3] w-4 h-4 mr-2" />
                                        Guardar Cambios
                                    </>
                                )}
                            </Button>
                        </div>

                        {/* Documents Section */}
                        <div className="flex flex-col grid-cols-12 mt-10">
                            <div className="pb-2 mb-5 font-medium border-b border-dashed border-slate-300/70 text-[0.94rem] grids-col-span-12">
                                Documentos Requeridos
                            </div>
                            
                            {loadingDocuments ? (
                                <div className="flex items-center justify-center py-8">
                                    <LoadingIcon icon="spinning-circles" className="w-6 h-6" />
                                </div>
                            ) : documents.length === 0 ? (
                                <div className="py-8 text-center text-slate-500">
                                    No hay documentos requeridos para tu tipo de usuario.
                                </div>
                            ) : (
                                <div>
                                    {documents.map((doc) => (
                                        <div key={doc.id} className="grid grid-cols-12 items-center gap-4 py-2 border-b border-slate-200/60 last:border-0">
                                            {/* Icon */}
                                            <div className="col-span-1 justify-center">
                                                <div className={`flex items-center justify-center w-10 h-10 border rounded-full ${
                                                    doc.isUploaded ? 'bg-success/10 border-success/20' : 'bg-danger/10 border-danger/20'
                                                }`}>
                                                    <Lucide 
                                                        icon={doc.isUploaded ? "Check" : "X"} 
                                                        className={`stroke-[1.3] w-4 h-4 ${
                                                            doc.isUploaded ? 'text-success' : 'text-danger'
                                                        }`} 
                                                    />
                                                </div>
                                            </div>

                                            {/* Document Name */}
                                            <div className="col-span-7 px-4 md:px-0">
                                                <div className="font-medium">{doc.name}</div>
                                                {doc.required && (
                                                    <div className="text-xs text-slate-500 mt-0.5">Requerido</div>
                                                )}
                                            </div>

                                            {/* Actions */}
                                            <div className="col-span-4 flex justify-end gap-2">
                                                {doc.isUploaded ? (
                                                    <>
                                                        <Button 
                                                            type="button"
                                                            variant="outline-secondary" 
                                                            size="sm"
                                                            onClick={(e: React.MouseEvent) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                console.log('Opening document modal:', doc.uploadedDocument);
                                                                console.log('showDocumentModal before:', showDocumentModal);
                                                                setSelectedDocument(doc.uploadedDocument || null);
                                                                setShowDocumentModal(true);
                                                                console.log('showDocumentModal after:', true);
                                                            }}
                                                            title="Ver documento"
                                                        >
                                                            <Lucide icon="Eye" className="stroke-[1.3] w-4 h-4" />
                                                        </Button>
                                                        <Button 
                                                            type="button"
                                                            variant="outline-secondary" 
                                                            size="sm"
                                                            onClick={() => {
                                                                const link = document.createElement('a');
                                                                link.href = doc.uploadedDocument?.filePath || '';
                                                                link.download = `${doc.name}.${doc.uploadedDocument?.filePath.startsWith('data:application/pdf') ? 'pdf' : 'jpg'}`;
                                                                link.click();
                                                            }}
                                                            title="Descargar documento"
                                                        >
                                                            <Lucide icon="Download" className="stroke-[1.3] w-4 h-4" />
                                                        </Button>
                                                        <Button 
                                                            type="button"
                                                            variant="outline-danger" 
                                                            size="sm"
                                                            onClick={() => doc.uploadedDocument && handleDeleteDocument(doc.uploadedDocument.id)}
                                                            title="Eliminar documento"
                                                        >
                                                            <Lucide icon="Trash2" className="stroke-[1.3] w-4 h-4" />
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <Button 
                                                        type="button"
                                                        variant="outline-primary" 
                                                        size="sm" 
                                                        className="border-primary/50"
                                                        onClick={() => handleUploadDocument(doc.id)}
                                                        disabled={uploadingDocId === doc.id}
                                                    >
                                                        {uploadingDocId === doc.id ? (
                                                            <>
                                                                <LoadingIcon icon="spinning-circles" className="w-4 h-4 mr-2" />
                                                                Subiendo...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Lucide icon="Upload" className="stroke-[1.3] w-4 h-4 mr-2" />
                                                                Subir
                                                            </>
                                                        )}
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal para ver documento */}
            <Dialog
                open={showDocumentModal}
                onClose={() => {
                    console.log('Closing document modal');
                    setShowDocumentModal(false);
                    setSelectedDocument(null);
                }}
                size="xl"
            >
                <Dialog.Panel className="!p-0 !bg-black">
                    {selectedDocument && (
                        <div className="relative bg-black">
                            {/* Botón cerrar */}
                            <button
                                onClick={() => {
                                    setShowDocumentModal(false);
                                    setSelectedDocument(null);
                                }}
                                className="absolute top-2 right-2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-slate-900/50 hover:bg-slate-900/70 text-white transition-colors"
                            >
                                <Lucide icon="X" className="w-5 h-5" />
                            </button>

                            {/* Documento */}
                            <div className="flex items-center justify-center bg-black min-h-[400px]">
                                {selectedDocument.filePath.startsWith('data:application/pdf') ? (
                                    <div className="w-full h-[600px] flex items-center justify-center bg-slate-50">
                                        <div className="text-center p-8">
                                            <Lucide icon="FileText" className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                                            <p className="text-slate-600 mb-4">Vista previa de PDF no disponible</p>
                                            <Button
                                                variant="primary"
                                                onClick={() => {
                                                    const link = document.createElement('a');
                                                    link.href = selectedDocument.filePath;
                                                    link.download = 'documento.pdf';
                                                    link.click();
                                                }}
                                            >
                                                <Lucide icon="Download" className="w-4 h-4 mr-2" />
                                                Descargar PDF
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <img
                                        src={selectedDocument.filePath}
                                        alt="Documento"
                                        className="max-w-full max-h-[80vh] object-contain"
                                    />
                                )}
                            </div>
                        </div>
                    )}
                </Dialog.Panel>
            </Dialog>
        </>
    );
}

export default Background;