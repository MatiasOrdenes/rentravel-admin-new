import Crud from "@/components/Crud";
import {useBrandCrudService} from "@/pages/Administration/Brand/useBrandCrudService";
import {EntityNames} from "@/utils/entities";

function Main() {
    const {
        endpoint,
        columns,
        actions,
    } = useBrandCrudService();

    return (
        <>
            <Crud
                title={EntityNames.BRAND}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;