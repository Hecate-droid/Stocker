import { Route, Routes } from 'react-router-dom'
import HomePage from '../components/HomePage'
import References from '../components/References'
import FormReference from '../components/FormReference'
import Inventory from '../components/Inventory'
import Wineries from '../components/Wineries'
import FormWineries from '../components/FormWineries'
import Users from '../components/Users'
import Reports from '../components/Reports'
import Login from '../components/Login'
import ProtectedRoute from '../components/ProtectedRoute'

export default function AppRouter() {
  return (
     <Routes>
          <Route path='/' element={ <Login/> } />
          <Route path='/inicio' element={ <ProtectedRoute><HomePage/></ProtectedRoute> } />
          <Route path='/references' element={ <ProtectedRoute><References/></ProtectedRoute> } />
          <Route path='/formularioreferencia' element={ <ProtectedRoute><FormReference/></ProtectedRoute> } />
          <Route path='/inventory' element={ <ProtectedRoute><Inventory/></ProtectedRoute> } />
          <Route path='/formulariobodegas' element={ <ProtectedRoute><FormWineries/></ProtectedRoute> } />
          <Route path='/wineries' element={ <ProtectedRoute><Wineries/></ProtectedRoute> } />
          <Route path='/users' element={ <ProtectedRoute><Users/></ProtectedRoute> } />
          <Route path='/reports' element={ <ProtectedRoute><Reports/></ProtectedRoute> } />   
    </Routes> 
  )
}
