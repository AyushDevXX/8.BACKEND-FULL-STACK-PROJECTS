import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import School from './Pages/School'
import Contact from './Pages/Contact'
import College from './Pages/College'
import Primary from './Pages/Primary'
import ContextPractice from './Pages/ContextPractice'

import UserContextProvider from './components/context/UserContextProvider'

const App = () => {
  return (
    <>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/primary' element={<Primary/>}/>
        <Route path="/context" element={<UserContextProvider><ContextPractice/></UserContextProvider>}/>

        <Route path='/contact' element={<Contact />}>
          <Route index element={<School />} />
          <Route path='college' element={<College />} />
        </Route>

      </Routes>

    </>
  )
}

export default App
