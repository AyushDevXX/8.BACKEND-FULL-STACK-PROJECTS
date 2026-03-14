import React, { useContext, useState } from 'react'
import uberLogo from "../assets/uber_logo.png"
import { Link, useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import axios from 'axios'

const UserLogin = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const navigate = useNavigate()

    const { user, setUser } = useContext(UserDataContext)

    const submitHandler = async (e) => {
        e.preventDefault()
        const userData = {
            email: email,
            password: password
        }
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, userData)
            if (response.status === 200) {
                const data = response.data
                setUser(data.user)
                navigate("/home")
            }
            setEmail("")
            setPassword("")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='h-screen p-7 flex flex-col justify-between'>
            <div>
                <img className='w-16 mb-10' src={uberLogo} alt="Uber Logo" />
                <form onSubmit={submitHandler}>

                    <h3 className='text-lg mb-2 font-medium'>What's your email</h3>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='bg-[#eeeeee] font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        type="email"
                        name='email'
                        placeholder='email@example.com'
                        required
                    />

                    <h3 className='text-lg mb-2 font-medium'>Enter Password</h3>
                    <input
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                        className='bg-[#eeeeee] font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        type="password"
                        name='password'
                        placeholder='password'
                    />

                    <button
                        type='submit'
                        className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    >
                        Login
                    </button>
                </form>
                <p className='text-center'>New here?<Link to="/signup" className='text-blue-600'>Create new account</Link></p>
            </div>
            <div>
                <Link
                    to="/captain-login"
                    className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >
                    Sign in as Captain
                </Link>
            </div>
        </div>
    )
}

export default UserLogin
