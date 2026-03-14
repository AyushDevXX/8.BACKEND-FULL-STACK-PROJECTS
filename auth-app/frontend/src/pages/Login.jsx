import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import the Link component
import { ToastContainer } from 'react-toastify'; // Correct the typo
import { handleError, handleSuccess } from '../utils';

const Login = () => {

  const [loginInfo, setloginInfo] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value)
    const copyloginInfo = { ...loginInfo }
    copyloginInfo[name] = value
    setloginInfo(copyloginInfo)
  }
  console.log("logininfo ---> ", loginInfo)

  const handleLogin = async (e) => {
    e.preventDefault()  //refresh hone se rokta hai 
    console.log("hendlesignup triggered......")
    const {email, password } = loginInfo;
    if (!email || !password) {
      return handleError('email , password are required')
    }
    try {
      const url = "http://localhost:3000/auth/login";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginInfo)
      });

      const result = await response.json();
      console.log(result)
      const { success, message, jwtToken, name, error } = result;
      // console.log(success,message);
      if (success) {
        handleSuccess(message);
        console.log('Setting token and user in localStorage:', jwtToken, name);
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("loggedInUser", name);
        setTimeout(() => {
          navigate('/home')   // jaise he login hoo jaaye to home pe redirect kar denge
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
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">Email</label>
          <input onChange={handleChange}
            type="email" id="email"
            name="email"
            placeholder='Enter your email'
            value={loginInfo.email}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input onChange={handleChange}
            type="password"
            id="password"
            name="password"
            placeholder='Enter your password'
            value={loginInfo.password}
          />
        </div>

        <button type="submit">Login</button>
        <span>
          Don't have an account? <Link to='/signup'>Signup</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Login;

