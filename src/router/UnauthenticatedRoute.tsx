import {Outlet, Navigate}  from "react-router-dom";
import {useAuth} from "@/contexts/AuthContext";
import Loading from "@/components/Loading";

type UnauthenticatedRouteProps = {
    is_external : boolean;
}

const UnauthenticatedRoute = ({is_external} : UnauthenticatedRouteProps) => {
    const { isAuthenticated, loading } = useAuth();

    const resolveRedirect = () => {
        if (!is_external) {
            return "/admin";
        } else {
            return "/";
        }
    }

    return (
        !loading ?
            !isAuthenticated ? <Outlet /> : <Navigate to={resolveRedirect()} replace /> :
            <Loading />
    );
};

export default UnauthenticatedRoute;
