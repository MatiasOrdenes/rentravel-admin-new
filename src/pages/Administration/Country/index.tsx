import Crud from "@/components/Crud";
import {useCountryCrudService} from "@/pages/Administration/Country/useCountryCrudService";
import {EntityNames} from "@/utils/entities";


function Main() {
    const {
        endpoint,
        columns,
        actions,
    } = useCountryCrudService();

    return (
        <>
            <Crud
                title={EntityNames.COUNTRY}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;