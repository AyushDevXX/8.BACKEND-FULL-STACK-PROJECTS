import React, { useState } from 'react'
import uberLogo from "../assets/uber_logo.png"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import { UserDataContext } from '../context/UserContext'
import { useContext } from 'react'


const UserSignup = () => {

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const { user, setUser } = useContext(UserDataContext)

  const submitHandler = async (e) => {
    e.preventDefault()
    const newUser = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password
    }
    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, newUser)

      if (response.status === 201) {
        const data = response.data
        setUser(data)
        navigate("/home")
      }

      setFirstName("")
      setLastName("")
      setEmail("")
      setPassword("")
    } catch (error) {
      console.log(error);
    }
  }

  
  return (
    <div className='h-screen p-7 flex flex-col justify-between'>
      <div>
        <img className='w-16 mb-10' src={uberLogo} alt="Uber Logo" />
        <form onSubmit={submitHandler}>

          <h3 className='text-base mb-2 font-medium'>What's your Name</h3>
          <div className='flex gap-4 mb-6'>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className='bg-[#eeeeee] font-semibold w-1/2 rounded px-4 py-2 border text-base placeholder:text-sm'
              type="text"
              name='firstname'
              placeholder='firstname'
              required
            />
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className='bg-[#eeeeee] font-semibold  w-1/2 rounded px-4 py-2 border text-base placeholder:text-sm'
              type="text"
              name='text'
              placeholder='lastname'
              required
            />
          </div>

          <h3 className='text-base mb-2 font-medium'>What's your email</h3>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='bg-[#eeeeee] font-semibold mb-6 rounded px-4 py-2 border w-full text-base placeholder:text-sm'
            type="email"
            name='email'
            placeholder='email@example.com'
            required
          />

          <h3 className='text-base mb-2 font-medium'>Enter Password</h3>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='bg-[#eeeeee] font-semibold mb-6 rounded px-4 py-2 border w-full text-base placeholder:text-sm'
            type="password"
            name='password'
            placeholder='password'
          />

          <button
            type='submit'
            className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
          >
            Signup
          </button>
        </form>
        <p className='text-center'>Already have an account?<Link to="/login" className='text-blue-600'>login here</Link></p>
      </div>
      <div>
        <p className='text-[10px] leading-tight'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi enim, obcaecati ratione deserunt odit maiores possimus officia eos distinctio? Quae quidem placeat
        </p>
      </div>
    </div>
  )
}

export default UserSignup
