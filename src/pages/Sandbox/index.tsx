import Button from "@/components/Base/Button";
import {useState} from "react";
import VehicleRequest from "@/pages/External/Request/VehicleRequest";

function Sandbox () {
    const [showVehicleRequest, setShowVehicleRequest] = useState(false);

    return (
        <>
            <div className="text-center">
                <Button
                    variant="primary"
                    onClick={() => setShowVehicleRequest(true)}
                >
                    Show Vehicle Request
                </Button>
            </div>

            <VehicleRequest show={showVehicleRequest} setShow={setShowVehicleRequest} />
        </>
    );
}

export default Sandbox;