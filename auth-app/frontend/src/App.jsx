import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // Import Routes and Route
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Login from './pages/Login';
import Home from './pages/Home';
import Signup from './pages/Signup';
import RefreshHandler from './RefreshHandler';

function App() {

  const [isAuthenticated, setisAuthenticated] = useState(false)
  
  const PrivateRoute = ({element}) =>{
    return isAuthenticated ? element : <Navigate to="/login"/>
  }
  return (
    <div className="App">
      <RefreshHandler setisAuthenticated={setisAuthenticated}/>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<PrivateRoute element={<Home/>}/>} />
      </Routes>
    </div>
  );
}

export default App;

