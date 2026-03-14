import React from 'react'
import { Outlet } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

const Protected = ({ children, user, redirect = "/login" }) => {

    if(!user){
        console.log("first block")
        return <Navigate to={redirect}/>
    }
    console.log("second block")
    return children ? children : <Outlet/>
}

export default Protected
