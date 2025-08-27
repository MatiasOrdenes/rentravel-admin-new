import Crud from "@/components/Crud";
import {useUserCrudService} from "@/pages/Administration/User/useUserCrudService";
import {EntityNames} from "@/utils/entities";


function Main() {
    const {
        endpoint,
        columns,
        actions,
    } = useUserCrudService();

    return (
        <>
            <Crud
                title={EntityNames.USER}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;