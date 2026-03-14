import React, { Suspense } from 'react'
import "./App.css"
import { lazy } from 'react'
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom"

import GoogleLogin from './components/GoogleLogin'
// const GoogleLogin = lazy(()=>import('./components/GoogleLogin')) 
const Dashboard = lazy(() => import('./components/Dashboard'))
const NotFound = lazy(() => import('./components/NotFound'))
const Contact = lazy(() => import('./components/Contact'))
const About = lazy(() => import('./components/About'))

import { GoogleOAuthProvider } from "@react-oauth/google"
import { useContext } from 'react'
import { UserDataContext } from './utils/UserContext'
import Protected from './utils/Protected'
import axios from 'axios'
import Loader from './components/Loader'

const App = () => {

  const GoogleAuthWrapper = () => {
    return (
      <GoogleOAuthProvider clientId='162766179584-2c37nialuju42e5c94ggi6r2sa2v7sl4.apps.googleusercontent.com'>
        <GoogleLogin />
      </GoogleOAuthProvider>
    )
  }

  const { user, setUser } = useContext(UserDataContext)

  const { isLoading, setIsLoading } = useContext(UserDataContext)

  useEffect(() => {
    const fetchUser = async () => {
      const storedUserStr = localStorage.getItem('user-info'); // JSON string
      if (!storedUserStr) {
        setIsLoading(false)
        return;
      }

      const storedUser = JSON.parse(storedUserStr); // ✅ parse only once
      const token = storedUser.token;

      // console.log("Stored user:", storedUser);

      try {
        const response = await axios.get("http://localhost:3000/user/auth/me", {
          headers: {
            'Authorization': `Bearer ${token}` // ✅ use only the token
          },
        });
        const data = response?.data;
        // console.log("Fetched user:", data.user);
        setUser(response?.data?.user)
        // console.log(user)

      } catch (error) {
        console.log("Fetch user error:", error);
      } finally {
        setIsLoading(false)
      }
    };

    fetchUser();
  }, []);

  console.log(`the user is ${user?.name}`)

  return (
    isLoading ? (
      <Loader />
    ) : (
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path='/login' element={<Protected user={!user} redirect="/dashboard"><GoogleAuthWrapper /></Protected>} />
            <Route path='/' element={<Protected user={user} ><Navigate to={"/dashboard"}/></Protected>} />

            <Route element={<Protected user={user} />}>
              <Route path='/dashboard' element={<Dashboard />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
            </Route>

            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    )
  )
}

export default App
