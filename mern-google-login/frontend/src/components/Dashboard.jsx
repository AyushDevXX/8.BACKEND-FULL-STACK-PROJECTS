import React from 'react'
import { useState, useEffect } from 'react'
import { useContext } from 'react'
import { UserDataContext } from '../utils/UserContext'
import styled from "styled-components"

const Dashboard = () => {

  const {user} = useContext(UserDataContext)

  const logout = ()=>{
    localStorage.removeItem('user-info')
    window.location.href = "/login"
  }

  return (
    <div>
      {/* showing the logged in user info */}
      <CustomBox>
          <div>{user.name}</div>
          <div>{user.email}</div>
      </CustomBox>

      <Logoutbutton onClick={logout} >Logout</Logoutbutton>
      
    </div>
  )
}

const CustomBox = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1rem;
  border: 1px solid red;
  border-radius: 17px;
  height: 40vh;
  width: 40vh;
  overflow-y: auto;
  font-family: sans-serif;
  font-weight: bold;
  box-shadow: 8px 7px 10px gray;
`

const Logoutbutton = styled.button`
  padding: 0.5rem;
  border: none;
  background-color: aquamarine;
  color: black;
  font-weight: bold;
  font-size: 1.5rem;
  margin-top: 1rem;
`

export default Dashboard
