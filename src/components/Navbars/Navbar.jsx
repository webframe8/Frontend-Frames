import { Link } from "react-router-dom"

export default function Navbar(){
    return (
        <header id="navbar">
            <nav>
                <Link to="/">
                Home
                </Link>

                <div className="auth_navigators">
                    <Link to="/Login/">Sign in</Link>
                    <Link to="/register/">Sign up</Link>
                </div>
            </nav>
        </header>
    )
}