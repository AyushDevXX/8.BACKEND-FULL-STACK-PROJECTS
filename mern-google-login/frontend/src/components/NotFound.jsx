import React from 'react'
import { Link } from 'react-router-dom'
import { UserDataContext } from '../utils/UserContext'
import { useContext } from 'react'

const NotFound = () => {
  const {user} = useContext(UserDataContext)
  return (
    <div>
      PAGE NOT FOUND Error 404
      <div>
        <div>{user?.name}</div>
        <Link to={"/login"}>login</Link>
      </div>
    </div>
    
  )
}

export default NotFound
