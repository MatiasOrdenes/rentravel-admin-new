import {Outlet, Navigate}  from "react-router-dom";
import {useAuth} from "@/contexts/AuthContext";
import Loading from "@/components/Loading";

type ProtectedRouteProps = {
    is_external : boolean;
}

const ProtectedRoute = ({is_external} : ProtectedRouteProps ) => {
    const { isAuthenticated, loading } = useAuth();

    const resolveRedirect = () => {
        if (!is_external) {
            return "/admin/login";
        } else {
            return "/login";
        }
    }

    return (
            !loading ?
            isAuthenticated ? <Outlet /> : <Navigate to={resolveRedirect()} replace /> :
            <Loading />
    );
};

export default ProtectedRoute;
