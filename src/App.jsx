import React from 'react'
import Contact from './Component/Contact/Contact'
import Globalcontext from './globalcontext/Globalcontext'
import Services from './Component/Services/Services'
import Hero from './Component/hero/hero'
import Aboutteam from './Component/About_team/Aboutteam'
import Portfolio from './Component/Portfolio/Portfolio'
import AboutUs from './Component/Aboutus/AboutUs'
import Servicesfilmpro from './Component/Services_film_productions/Servicesfilmpro'
import Servicesbranding from './Component/Services_Branding/Servicesbranding'
import Serviceartcuration from './Component/Serviceartcuration/Serviceartcuration'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


const App = () => {
  return (
      <>

      <Globalcontext>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Services/>}></Route>
            <Route path='/Branding' element={<Servicesbranding/>}></Route>
            <Route path='/film-production' element={<Servicesfilmpro/>}></Route>
            <Route path='/art-curations' element={<Serviceartcuration/>}></Route>

          </Routes>
        
        
        </BrowserRouter>


      </Globalcontext>
      
      </>

  )
}

export default App