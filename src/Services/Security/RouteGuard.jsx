import { Navigate } from "react-router-dom";

const RouteGuard = ({ children }) => {
    const authToken = localStorage.getItem("authToken");

    return authToken ? children : <Navigate to="/admin/auth" replace />;
};

export default RouteGuard;
