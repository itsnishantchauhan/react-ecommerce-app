import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MyContext from './components/MyContext.jsx'

function Root() {
    const [cart, setCart] = useState(0)
    return (
        <MyContext.Provider value={{ cart, setCart }} >
            <App />
        </MyContext.Provider>
    )
}



createRoot(document.getElementById('root')).render(
    <Root />
)
