import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='h-screen w-screen bg-amber-300'>
      this is home page

      <div className='min-h-15  p-3 gap-3 w-full border my-4 bg-red-400 flex flex-col justify-center '>
        <Link className='p-2 border border-black w-40 text-center rounded-2xl bg-violet-400' to="/about">Path to about</Link>

        <Link className='p-2 border border-black w-40 text-center rounded-2xl bg-violet-400' to="/contact">Path to contact</Link>

        <Link className='p-2 border border-black w-40 text-center rounded-2xl bg-violet-400 whitespace-normal wrap-break-word' to="/primary">Path to primary</Link>

        <Link className='p-2 border border-black w-40 text-center rounded-2xl bg-violet-400 whitespace-normal wrap-break-word' to="/contact/college">Path to conatact/college</Link>
      </div>
    </div>
  )
}

export default Home
