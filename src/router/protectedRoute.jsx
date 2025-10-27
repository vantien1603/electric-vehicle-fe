import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { toast } from "sonner";

export default function ProtectedRoute({ children }) {
    const isAuthenticated = useSelector((state) => state.auth.user);
    useEffect(() => {
        if (!isAuthenticated) {
            toast.warning("Vui lòng đăng nhập để tiếp tục!");
        }
    },[isAuthenticated])

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return children;
}
