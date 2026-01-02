import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function DashboardPage() {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <>
        <h2>Dashboard</h2>
        <button style={{cursor: "pointer"}} onClick={handleLogout}>logout</button>
        </>
    )
}