import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import { Link, Outlet, useLocation } from "react-router-dom";


function Main() {

  const location = useLocation();
  const isMyVehicles = location.pathname.includes('/my-vehicles');
  const isReceivedRequests = location.pathname.includes('/received-requests');
  const isSentRequests = location.pathname.includes('/sent-requests');

  return (
    <>
      <div className="mt-3.5 grid grid-cols-12 gap-y-10 gap-x-6">
        <div className="relative col-span-12 xl:col-span-3">
          <div className="sticky top-[104px]">
            <div className="flex flex-col px-5 pt-5 pb-6 box box--stacked">
              <Link
                to="/profile"
                className={clsx([
                  "flex items-center py-3 first:-mt-3 last:-mb-3 [&.active]:text-primary [&.active]:font-medium hover:text-primary",
                  { active: !isMyVehicles && !isReceivedRequests && !isSentRequests },
                ])}
              >
                <Lucide
                  icon="AppWindow"
                  className="stroke-[1.3] w-4 h-4 mr-3"
                />{" "}
                Mi Perfil
              </Link>
              <Link
                to="/profile/my-vehicles"
                className={clsx([
                  "flex items-center py-3 first:-mt-3 last:-mb-3 [&.active]:text-primary [&.active]:font-medium hover:text-primary",
                  { active: isMyVehicles },
                ])}
              >
                <Lucide
                  icon="Car"
                  className="stroke-[1.3] w-4 h-4 mr-3"
                />{" "}
                Mis Vehículos
              </Link>
              <Link
                to="/profile/received-requests"
                className={clsx([
                  "flex items-center py-3 first:-mt-3 last:-mb-3 [&.active]:text-primary [&.active]:font-medium hover:text-primary",
                  { active: isReceivedRequests },
                ])}
              >
                <Lucide
                  icon="Inbox"
                  className="stroke-[1.3] w-4 h-4 mr-3"
                />{" "}
                Solicitudes Recibidas
              </Link>
              <Link
                to="/profile/sent-requests"
                className={clsx([
                  "flex items-center py-3 first:-mt-3 last:-mb-3 [&.active]:text-primary [&.active]:font-medium hover:text-primary",
                  { active: isSentRequests },
                ])}
              >
                <Lucide
                  icon="Send"
                  className="stroke-[1.3] w-4 h-4 mr-3"
                />{" "}
                Solicitudes Enviadas
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-12 xl:col-span-9">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default Main;
