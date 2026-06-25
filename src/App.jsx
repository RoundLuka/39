import { useState } from 'react';
import { Route, Routes } from 'react-router';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';



function App() {
    
    return (
        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<h1>Home</h1>} />
                <Route path='/register' element={<Register />} />
                <Route path='/login' element={<Login />} />
                <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            </Routes>
        </>
    )
}

export default App
