import React, { Component } from 'react'
import Header from './components/Header/Header'
import Macbook from './components/MacBook/Macbook.jsx'
import Iphone from './components/iPhone-11/Iphone.jsx'
import YouTube from './components/YouTubeVideo/YouTube.jsx'
import Footerr from './components/footer/Footerr.jsx'
import './components/css/styles.css'
import {Route, Routes} from 'react-router-dom'
import FourO4 from './components/FourOfour/FourO4.jsx'
import SharedOut from './components/shoared/SharedOut.jsx'

class App extends Component {
 render(){
  return (
    <>
     
      <Routes>
        <Route path='/' element={<SharedOut/>}>
            <Route path='Macbook' element={ <Macbook />}/>
            <Route path='YouTube' element={<YouTube />}/>
            <Route path='Iphone' element={<Iphone />}/>
            
            <Route path='/' element={ <Macbook />}/>
        </Route>
        <Route path='*' element={<FourO4 />}/>     
      </Routes>
                
    </>
  )
}
}

export default App
