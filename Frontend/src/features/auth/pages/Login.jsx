import { useState } from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import LoadingScreen from '../../../components/LoadingScreen'

const Login = () => {

    const navigate = useNavigate()

    const {loading, handleLogin} = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) =>{
        e.preventDefault()
        await handleLogin({email, password})
        navigate("/")
    }

    if(loading){
        return (
            <LoadingScreen
                message='Loading your interview plan...'
                detail='Signing you in securely'
            />
        )
    }
  return (
    <main className='auth-page'>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' name='email' placeholder='Enter your email' value={email} onChange={(e)=> {setEmail(e.target.value)}}/>
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id='password' name='password' placeholder='Enter your password' value={password} onChange={(e)=> {setPassword(e.target.value)}}/>
                </div>

                <button className='button primary-button'>Login</button>
            </form>

            <p>Don't have an account? <Link to={"/register"}>Register</Link></p>
        </div>
    </main>
  )
}

export default Login
