import Authimage from '../../assets/images/memecoins.png'
import { Link } from 'react-router-dom'
import '../../assets/styles/auth.scss'
import { AuthContext } from '../../context/AuthContext'
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {

    const { login } = useContext(AuthContext)
    const navigate = useNavigate();

    const [email, setemail] = useState("");
    const [password, setpassword] = useState("")
    const [error, seterror] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        seterror('');

        try{
            await login(email, password);
            navigate('/dashboard');
        }catch(err) {
            if (err.response && err.response.data) {
                seterror(err.response.data.detail || "Login Failed")
            }else{
                seterror("Login Failed")
            }
        }
    }

    return (
        <>
        <section className="Auth">

            <section className='image_holder'>
                <img src={Authimage} alt="" />
            </section>

            <section className='form-holder'>
                <form onSubmit={handleSubmit}>
                    <h2>Welcome Back</h2>

                    <div className='input-group'>
                        <label htmlFor="email">Enter Email</label> <br />
                        <input type="email" name="email" id="email" required placeholder='yourname@email.com' onChange={(e) => setemail(e.target.value)} />
                    </div>

                    <div className='input-group'>
                        <label htmlFor="password">Enter Password</label> <br />
                        <input type="password" name="password" id="password" required minLength={6} placeholder='*************' onChange={(e) => setpassword(e.target.value)} />
                    </div>

                    <div className='input-group'>
                        <Link to="">
                        Forgot Password?
                        </Link>
                    </div>

                    <div className='input-group'>
                        <button type="submit">
                            Login
                        </button>
                    </div>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <div className='input-group'>
                        <small>Don't have an account? <Link to="/register/">Create Account</Link></small>
                    </div>

                </form>
            </section>
            
        </section>
        </>
    )
}