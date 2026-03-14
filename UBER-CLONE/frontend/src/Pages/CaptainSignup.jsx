import React, { useState } from 'react'
import driverLogo from "../assets/uber_driver.png"
import { Link } from 'react-router-dom'

const CaptainSignup = () => {

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userData, setUserData] = useState({})

  const submitHandler = (e) => {
    e.preventDefault()
    setUserData({
      fullName: {
        firstName: firstName,
        lastName: lastName
      },
      email: email,
      password: password
    })

    console.log(userData);

    setFirstName("")
    setLastName("")
    setEmail("")
    setPassword("")
  }

  return (
    <div className='h-screen p-7 flex flex-col justify-between'>
      <div>
        <img className='w-16 mb-10' src={driverLogo} alt="Uber Logo" />
        <form onSubmit={submitHandler}>

          <h3 className='text-base mb-2 font-medium'>What's our Captain's Name</h3>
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

          <h3 className='text-base mb-2 font-medium'>What's our Captain's email</h3>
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
        <p className='text-center'>Already have an account?<Link to="/captain-login" className='text-blue-600'>login here</Link></p>
      </div>
      <div>
        <p className='text-[10px] leading-tight'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi enim, obcaecati ratione deserunt odit <span className='underline'>maiores possimus officia</span> eos distinctio? <span className='underline'>Quae quidem placeat</span>
        </p>
      </div>
    </div>
  )
}

export default CaptainSignup
