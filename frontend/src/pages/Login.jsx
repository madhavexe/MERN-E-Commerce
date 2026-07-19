import React from 'react'
import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { loginUser } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { login } = useContext(AuthContext)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const data = await loginUser({email, password })
            console.log(data)
            if(data === null || data === undefined){
            alert('Invalid email or password')
            }
            login(data)
            navigate('/')
        } catch (err) {
            console.log(err)
        }
    }


    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h2>Login</h2>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" className="btn">Login</button>
                <p>Don't have an account? <Link to="/register">Register</Link></p>
            </form>
        </div>
    );
}

export default Login