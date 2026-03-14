import React from 'react'
import { UserContext } from '../components/context/UserContextProvider'
import { useContext } from 'react'

const ContextPractice = () => {

    const { count, setcount } = useContext(UserContext)

    return (
        <div className=' w-screen h-screen flex flex-col items-center justify-center'>
            <div>{count}</div>
            <div onClick={()=>{setcount(count+1)}}>
                <button>click</button>
            </div>
        </div>

    )
}

export default ContextPractice
