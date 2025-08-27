import Crud from "@/components/Crud";
import {useRegionCrudService} from "@/pages/Administration/Region/useRegionCrudService";
import {useParams} from "react-router-dom";
import {EntityNames} from "@/utils/entities";


function Main() {
    const { countryId } = useParams<{ countryId: string }>();

    const {
        endpoint,
        columns,
        actions,
    } = useRegionCrudService(countryId ?? "");

    return (
        <>
            <Crud
                title={EntityNames.REGION}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;