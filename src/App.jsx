import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import LibraryMain from './components/LibraryMain'
import DisplayOffice from './components/DisplayOffice'
import LibraryLogin from './components/LibraryLogin'

function App() {


  return (
        <Routes>
          <Route path="/" element={<LibraryLogin />}/>
          
          <Route path="/office" element={<DisplayOffice />}/>
          <Route path="/main" element={<LibraryMain />}/>

        </Routes>

  )
}

export default App
