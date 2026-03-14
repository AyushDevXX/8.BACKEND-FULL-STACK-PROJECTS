import React, { useContext, useState } from 'react'
import { useGoogleLogin } from "@react-oauth/google"
import { googleAuth } from '../api'
import { useNavigate } from 'react-router-dom'
import UserContext from '../utils/UserContext'
import { UserDataContext } from '../utils/UserContext'



const GoogleLogin = () => {

    const {user, setUser} = useContext(UserDataContext)

    const responseGoogle = async(authResult)=>{
        try {
            console.log(authResult)
            if(authResult["code"]){
                const result = await googleAuth(authResult["code"])
                const {email, name, image} = result.data.user
                const token = result.data.token

                const obj = {email, name, image, token}
                localStorage.setItem("user-info", JSON.stringify(obj))

                setUser(result?.data?.user)

                console.log(result.data.token)
                console.log(result.data.user)
            }
        } catch (error) {
            console.error("Error while requesting the google code : ", error) 
        }
    }

    const googleLogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: responseGoogle,
        flow: "auth-code"
    })


    return (
        <div>
            <button onClick={googleLogin}>Login with Google</button>
        </div>
    )
}

export default GoogleLogin
