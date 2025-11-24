import {ChangeEvent, useState } from "react";
import {useTranslation} from "react-i18next";
import PageHeader from "@/components/Common/PageHeader";
import FormInput from "@/components/Base/Form/FormInput";
import AdministrationLink from "@/components/Links/AdministrationLink";

type EntityLink = {
    name : string
    route: string
    enabled: boolean
};

const links : EntityLink[] = [
    {name: "user",route : "/admin/users", enabled : true},
    {name: "brand",route : "/admin/brands", enabled : true},
    {name: "country",route : "/admin/countries", enabled : true},
    {name: "document-requirement",route : "/admin/document-requirements", enabled : true},
    {name: "vehicle-type",route : "/admin/vehicle-type", enabled : true},
    {name: "vehicle-request",route : "/admin/vehicle-requests", enabled : true},
];

function Administration() {
    const [filteredItems, setFilteredItems] = useState(links);

    const {t} = useTranslation("entities", {"keyPrefix" : "entities"});
    const handleFilter = (event : ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value.toLowerCase();
        setFilteredItems(links.filter(link =>
            link.name.toLowerCase().includes(value) ||
            link.route.toLowerCase().includes(value) ||
            t(`${link.name}`).toLowerCase().includes(value)
        ));

    };

    return (
        <>
            <div className={"grid grid-cols-1 mt-8  md:grid-cols-2 md:justify-items-stretch"}>

                <PageHeader title={t("admin.title")} description={t("admin.description")} icon={"Cog"} />

                <div className=" mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0 md:place-self-end">
                    <div className="relative w-full md:w-56 text-slate-500">
                        <FormInput
                            type="text"
                            className="w-full md:w-56 pr-10 !box"
                            placeholder={t('search', {ns:"common", keyPrefix :""})}
                            onChange={handleFilter}
                        />

                    </div>
                </div>
            </div>

            {/* BEGIN: Page Layout */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredItems.map(item => (
                    <AdministrationLink
                        key={item.name}
                        name={t(item.name)}
                        route={item.route}
                        enabled={item.enabled}
                    />
                ))}
            </div>

            {/* END: Page Layout */}

        </>
    );
}

export default Administration;