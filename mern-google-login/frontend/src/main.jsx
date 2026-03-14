import React, {StrictMode} from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import UserContext from './utils/UserContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <UserContext>
    {/* <StrictMode> */}
      <App />
    {/* </StrictMode> */}
  </UserContext>
)
