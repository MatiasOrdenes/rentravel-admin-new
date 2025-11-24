import Button from "@/components/Base/Button";
import {useState} from "react";
import VehicleRequest from "@/pages/External/Request/VehicleRequest";
import RejectRequestModal from "./RejectRequestModal";

function Sandbox () {
    const [showVehicleRequest, setShowVehicleRequest] = useState(false);
    const [showRejectRequest, setShowRejectRequest] = useState(false);

    return (
        <>
            <div className="text-center space-x-4">
                <Button
                    variant="primary"
                    onClick={() => setShowVehicleRequest(true)}
                >
                    Show Vehicle Request
                </Button>

                <Button
                    variant="danger"
                    onClick={() => setShowRejectRequest(true)}
                >
                    Rechazar Solicitud
                </Button>
            </div>

            <VehicleRequest show={showVehicleRequest} setShow={setShowVehicleRequest} />
            <RejectRequestModal show={showRejectRequest} setShow={setShowRejectRequest} />
        </>
    );
}

export default Sandbox;