
import './App.css'
import EmpCom from './Component/EmpCom' 
import FooterCom from './Component/FooterCom'
import HeaderCom from './Component/HeaderCom'
import ListEmpCom from './Component/ListEmpCom'
import { BrowserRouter, Route, Routes } from 'react-router-dom'




function App() {


  return (
    <>
    <BrowserRouter> 
              <HeaderCom/>
              <Routes>
                {/* //http:localhost:2002 */}
                <Route path='/'element={<ListEmpCom/>}></Route>
                {/* //http:localhost:2002/employee */}
                <Route path='/employee'element={<ListEmpCom/>}></Route>
                {/* //http:localhost:2002/add-employee */}
                <Route path='/add-employee'element={<EmpCom/>}></Route>
                {/* //http:localhost:2002/update-employee/1 */}
                <Route path ='/update-employee/:id'element={<EmpCom/>}></Route>
                </Routes>   
              <FooterCom/> 
              </BrowserRouter>
    </>
  )
}

export default App
