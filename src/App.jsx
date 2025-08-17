import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { myRouter } from './components/Router.jsx'
import './App.css'

function App() {
  return (
    <div>
        <RouterProvider router={myRouter} />
    </div>
  )
}

export default App