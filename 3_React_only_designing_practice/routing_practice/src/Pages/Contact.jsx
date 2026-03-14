import React from 'react'
import { Outlet } from 'react-router-dom'

const Contact = () => {
  return (
    <div>
      this is contact page
      <div className='my-5'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Contact
