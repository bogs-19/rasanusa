import { Navigate, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

function ProtectedRoute({ children }) {
    const navigate = useNavigate();

    const isLoggedIn =
        localStorage.getItem("rasanusa_merchant_login") === "true";

    function handleLogout() {
        localStorage.removeItem("rasanusa_merchant_login");
        navigate("/login");
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            {children}

            <button className="global-logout-button" onClick={handleLogout}>
                <LogOut size={17} />
                Keluar
            </button>
        </>
    );
}

export default ProtectedRoute;
