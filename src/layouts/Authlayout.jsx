import { Outlet, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function AuthLayout() {
    const { IsAuthenticated } = useContext(AuthContext)

    if (IsAuthenticated) {
        return <Navigate to="/dashboard" />;
    }

    return <Outlet />;
}