import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import {Link, Outlet, useLocation} from "react-router-dom";


function Main() {
  const { search } = useLocation();

  const queryParams = new URLSearchParams(search);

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
                      { active: queryParams.get("page") === null },
                    ])}
                >
                  <Lucide
                      icon="AppWindow"
                      className="stroke-[1.3] w-4 h-4 mr-3"
                  />{" "}
                  mi Perfil
                </Link>
                <Link
                    to="/profile/my-vehicles"
                    className={clsx([
                      "flex items-center py-3 first:-mt-3 last:-mb-3 [&.active]:text-primary [&.active]:font-medium hover:text-primary",
                      { active: queryParams.get("page") === "email-settings" },
                    ])}
                >
                  <Lucide
                      icon="MailCheck"
                      className="stroke-[1.3] w-4 h-4 mr-3"
                  />{" "}
                  Mis vehiculos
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
