import { Route, Routes } from "react-router-dom"

import RegisterPage from "../pages/Auth/Register"
import LoginPage from "../pages/Auth/Login"
import HomePage from "../pages/Home/HomePage"
import DashboardPage from "../pages/dashboard/DashboardPage"

import GeneralLayout from "../layouts/GeneralLayout"
import AuthLayout from "../layouts/Authlayout"
import ProtectedLayout from "../layouts/ProtectedLayout"


export default function Router() {
    return(
        <>
        <Routes>
            <Route element={<GeneralLayout />}>
            <Route path="/" element={<HomePage />} />
            </Route>

            <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            </Route>
        </Routes>
        </>
    )
}