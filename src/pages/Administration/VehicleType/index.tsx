import Crud from "@/components/Crud";
import {useVehicleTypeService} from "@/pages/Administration/VehicleType/useVehicleTypeService";
import {EntityNames} from "@/utils/entities";


function Main() {
    const {
        endpoint,
        columns,
        actions,
    } = useVehicleTypeService();

    return (
        <>
            <Crud
                title={EntityNames.VEHICLE_TYPE}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;