import React, { useState } from 'react'
import driverLogo from "../assets/uber_driver.png"
import { Link } from 'react-router-dom'

const CaptainLogin = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [captainData, setCaptainData] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setCaptainData({
            email: email,
            password: password
        })
        console.log(captainData);


        setEmail("")
        setPassword("")
    }

    return (
        <div className='h-screen p-7 flex flex-col justify-between'>
            <div>
                <img className='w-16 mb-10' src={driverLogo} alt="Uber Logo" />
                <form onSubmit={submitHandler}>

                    <h3 className='text-lg mb-2 font-medium'>What's our Captain's email</h3>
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
                <p className='text-center'>Join a fleet?<Link to="/captain-signup" className='text-blue-600'>Register as a Captian</Link></p>
            </div>
            <div>
                <Link
                    to="/login"
                    className='bg-[#ebaf2d] flex items-center justify-center text-white font-semibold mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >
                    Sign in as User
                </Link>
            </div>
        </div>
    )
}

export default CaptainLogin
