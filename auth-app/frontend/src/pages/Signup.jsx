import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import the Link component
import { ToastContainer } from 'react-toastify'; // Correct the typo
import { handleError, handleSuccess } from '../utils';

const Signup = () => {

  const [signupInfo, setsignupInfo] = useState({
    name: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value)
    const copySignupInfo = { ...signupInfo }
    copySignupInfo[name] = value
    setsignupInfo(copySignupInfo)
  }
  console.log("signupinfo ---> ", signupInfo)

  const handleSignup = async (e) => {
    e.preventDefault()  //refresh hone se rokta hai 
    console.log("hendlesignup triggered......")
    const { name, email, password } = signupInfo;
    if (!name || !email || !password) {
      return handleError('name , email , password are required')
    }
    try {
      const url = "http://localhost:3000/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signupInfo)
      });

      const result = await response.json();
      console.log(result)
      const { success, message, error } = result;
      // console.log(success,message);
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate('/login')
        }, 1000);
      } else if (error) {
        const details = error?.details[0].message;
        handleError(details);
      } else if (!success) {
        handleError(message);
      }
    } catch (err) {
      handleError(err);
    }
  }

  return (
    <div className='container'>
      <h1>Signup</h1>
      <form onSubmit={handleSignup}>
        <div>
          <label htmlFor="name">Name</label>
          <input onChange={handleChange}
            type="text"
            id="name"
            name="name"
            autoFocus placeholder='Enter your name'
            value={signupInfo.name}
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input onChange={handleChange}
            type="email" id="email"
            name="email"
            placeholder='Enter your email'
            value={signupInfo.email}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input onChange={handleChange}
            type="password"
            id="password"
            name="password"
            placeholder='Enter your password'
            value={signupInfo.password}
          />
        </div>

        <button type="submit">Signup</button>
        <span>
          Already have an account? <Link to='/login'>Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Signup;
