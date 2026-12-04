import React from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Students from './pages/Students'
import About from './pages/About'
import StudentDetails from './pages/StudentDetails'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import UserList from './pages/UserList'
import AddStudent from './pages/AddStudent'
import AxiosUsers from './pages/FetchUserWithAxios'

export default function App() {
  return (
    // This is telling the you are developing the browser-based application
    <BrowserRouter>
         {/*  Routes is like container of all the routes */}
         <nav>
             <Link to='/'>Home</Link> &nbsp;&nbsp; |&nbsp;&nbsp;
             <Link to='/students'>Students</Link> &nbsp;&nbsp; |&nbsp;&nbsp;
             <Link to='/about'>About</Link> &nbsp;&nbsp; |&nbsp;&nbsp;
             <Link to='/login'>Login</Link>

         </nav>

        <Routes>
            <Route path='/' element={<Navigate to="/login" />} /> 
           

             <Route path='/student-list' element={<Navigate to="/students"/>}/>


            <Route path='/students' element={<Students />}> 
                 
                    <Route path='details/:id' element={<StudentDetails/>}/>
            </Route>
            
             <Route path='/login' element={<Login/>}/>
 
            <Route path='/about' element={<About />} />
            <Route path='/users' element={<UserList/>}/>
            <Route path='/add-student' element={<AddStudent/>}/>
            <Route path='/fetchUsers' element={<AxiosUsers/>}/>

            <Route path='*' element={<NotFound/>} />

        </Routes>
    </BrowserRouter>
  )
}
