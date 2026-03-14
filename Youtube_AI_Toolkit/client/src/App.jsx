import React, { lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import PrivateRoute from './components/auth/PrivateRoute'
import PublicRoute from './components/auth/PublicRoute'
import { useSelector, useDispatch } from 'react-redux';
import { userExists, userNotExists } from './redux/reducers/auth';
import axios from 'axios';

import {LayoutLoader} from './components/layout/Loaders';
import NotFound from './pages/NotFound';
import ForgotPassword from './pages/FrogotPassword';
import ResetPassword from './pages/ResetPassword';
import TrendVideos from "./pages/TrendVideos"
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Home = lazy(() => import('./pages/Home'));
const Generate = lazy(() => import('./pages/Generate'));
const Agent = lazy(() => import('./pages/Agent'));

const App = () => {

  const dispatch = useDispatch()

  const { user, loader } = useSelector((state) => state.auth)

  useEffect(() => {
    const fetchingUser = async () => {
      try {
        const url = `http://localhost:3000/api/user/me`
        const { data } = await axios.get(url, { withCredentials: true })
        dispatch(userExists(data.user))
      } catch (error) {
        dispatch(userNotExists())
      }
    }
    fetchingUser()
  }, [dispatch])


  return (
    loader ? (
      <LayoutLoader />
    ) : (
      <div>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<PublicRoute user={user}><Login /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute user={user}><Signup /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute user={user}><ForgotPassword /></PublicRoute>} />
            <Route path="/reset-password/:token" element={<PublicRoute user={user}><ResetPassword /></PublicRoute>} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute user={user} />}>
              <Route path="/" element={<Home />} />
              <Route path="/generate" element={<Generate />} />
              <Route path="/agent" element={<Agent />} />
              <Route path="/trending" element={<TrendVideos />} />
            </Route>

            <Route path='*' element={<NotFound/>}/>
          </Routes>
        </BrowserRouter>

        <ToastContainer position='top-right' />
      </div>
    )
  )
}

export default App
