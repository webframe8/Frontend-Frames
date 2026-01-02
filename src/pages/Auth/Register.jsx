import Authimage from '../../assets/images/memecoins.png'
import '../../assets/styles/auth.scss'
import { Link } from 'react-router-dom'

export default function RegisterPage() {
    return (
        <>

        <section className="Auth">

            <section className='image_holder'>
                <img src={Authimage} alt="" />
            </section>

            <section className='form-holder'>
                <form action="">
                    <h2>Create An Account</h2>
                    <div className='input-group'>
                        <label htmlFor="name">Enter Full-Name</label> <br />
                        <input type="text" name="name" id="name" required placeholder='John Doe' />
                    </div>

                    <div className='input-group'>
                        <label htmlFor="email">Enter Email</label> <br />
                        <input type="email" name="email" id="email" required placeholder='yourname@email.com'  />
                    </div>

                    <div className='input-group'>
                        <label htmlFor="name">Enter Password</label> <br />
                        <input type="password" name="password" id="password" required placeholder='*************' />
                    </div>

                    <div className='input-group'>
                        <button type="submit">
                            Create Account
                        </button>
                    </div>

                    <div className='input-group'>
                        <small>Already have an account? <Link to="/login/">Login</Link></small>
                    </div>
                </form>
            </section>
            
        </section>

        </>
    )
}