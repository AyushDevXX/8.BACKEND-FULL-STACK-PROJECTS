import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from "styled-components"
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import axios from 'axios';
import { toast } from "react-toastify"

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  }

  // submitHandler function
  const HandleSignup = async (e) => {
    e.preventDefault();
    try {
      const url = `http://localhost:3000/api/user/register`
      const postData = {
        name: name,
        email: email,
        password: password
      }
      const config = {
        headers: {
          "Content-Type": "application/json"
        }
      };
      const { data } = await axios.post(url, postData, config)
      if (data.success) {
        toast.success(data.message)
        setName("")
        setEmail("")
        setPassword("")
      }
    } catch (error) {
      console.log(error)
      // toast.error(error.response.data.message)
      toast.error(error.message)
    }
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-r from-purple-200 via-indigo-400 to-violet-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Create an Account
        </h2>

        <form onSubmit={HandleSignup} className="flex flex-col gap-5">
          <input
            value={name}
            onChange={(e) => { setName(e.target.value) }}
            type="text"
            name="name"
            placeholder="Enter your Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <input
            value={email}
            onChange={(e) => { setEmail(e.target.value) }}
            type="email"
            name="email"
            placeholder="Enter your Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <PasswordWrapper>
            <Input
              value={password}
              onChange={(e) => { setPassword(e.target.value) }}
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your Password"
              required
              style={{ paddingRight: '2.5rem' }}
            />
            <ToggleButton
              type="button"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <AiFillEyeInvisible size={24} /> : <AiFillEye size={24} />}
            </ToggleButton>
          </PasswordWrapper>
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account? <Link to={"/login"} className="text-indigo-600 hover:underline">Log in</Link>
        </p>
        <p className="text-sm text-center text-gray-600 mt-6">
          Forgot Password? <Link to={"/forgot-password"} className="text-indigo-600 hover:underline">Click Here</Link>
        </p>
      </div>
    </div>
  );
};

const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const ToggleButton = styled.button`
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;

  &:hover {
    color: #6366f1;
  }
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.5);
  }
`;

export default Signup;
