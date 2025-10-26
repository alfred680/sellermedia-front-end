import { useState } from 'react'

import './App.css'
import Header from './Header'
import Footer from './Footer'

import Landing from './Landing';
import { Route, Routes } from 'react-router-dom';
import Optionpage from './Optionpage';
import Form from './Form';
import Buyproduct from './Buyproduct';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/optionpage" element={<Optionpage/>} />
      <Route path='/form' element={<Form/>} />
      <Route path='/buyproduct' element={<Buyproduct/>}/>
    </Routes>
    <Footer/>
      
        
    </>
  )
}

export default App
