import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const UserContext = createContext()

const UserContextProvider = ({children}) => {

    const [count, setcount] = useState(1)

  return (
    <UserContext.Provider value={{count, setcount}}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider
