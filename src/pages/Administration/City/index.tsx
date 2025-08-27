import Crud from "@/components/Crud";
import {useCityCrudService} from "@/pages/Administration/City/useCityCrudService";
import {useParams} from "react-router-dom";
import {EntityNames} from "@/utils/entities";


function Main() {
    const { regionId } = useParams<{ regionId: string }>();

    const {
        endpoint,
        columns,
        actions,
    } = useCityCrudService(regionId ?? "");

    return (
        <>
            <Crud
                title={EntityNames.CITY}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;