import React from 'react'
import uberLogo from "../assets/uber_logo.png"
import { Link } from 'react-router-dom'

const Start = () => {
    return (
        <div>
            <div className='bg-cover bg-center bg-[url(assets/cab_image.jpg)] h-screen pt-8 w-full flex justify-between flex-col'>
                <img className='w-16 ml-8 filter brightness-0 invert sepia hue-rotate-60 saturate-200' src={uberLogo} alt="Uber Logo" />
                <div className='bg-white pb-7 py-4 px-4'>
                    <h2 className='text-3xl font-bold text-center'>Get started with Uber</h2>
                    <Link to="/login" className="flex items-center justify-center w-full bg-black text-white py-3 rounded mt-5">
                        Continue
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Start
