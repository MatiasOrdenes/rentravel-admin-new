import Breadcrumb from "@/components/Base/Breadcrumb";
import ExternalTopBar from "@/components/TopBar/ExternalTopBar";

function Main () {
    return (
        <>
            <Breadcrumb className="flex-1 hidden xl:block">
                <Breadcrumb.Link
                    className="dark:before:bg-chevron-white"
                    to="/"
                >
                    App
                </Breadcrumb.Link>
                <Breadcrumb.Link
                    className="dark:before:bg-chevron-white"
                    to="/"
                >
                    Dashboards
                </Breadcrumb.Link>
                <Breadcrumb.Link
                    className="dark:before:bg-chevron-white"
                    to="/"
                    active={true}
                >
                    Analytics
                </Breadcrumb.Link>
            </Breadcrumb>
        </>
    );
}

export default Main;