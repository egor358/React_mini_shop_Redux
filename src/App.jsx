import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/Header'
import { Shop } from './components/Shop'
import { Footer} from './components/Footer'

function App() {

  return (
    <>
      <div className='wrapper'>
        <Header/>
        <Shop/>
        <Footer/>
      </div>
      
    </>
  )
}

export default App
