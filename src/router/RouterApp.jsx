import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from '../views/Home'
import { PrivateRoute } from '../components/PrivateRoute'
import { Welcome } from '../views/Welcome'
import { Login } from '../views/Login'
import { Register } from '../views/Register'
import { Article } from '../views/Article'
import { CreateArticle } from '../views/CreateArticle'

const RouterApp = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />
                <Route path='/welcome' element={<Welcome />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/articles/:id' element={<PrivateRoute><Article /></PrivateRoute>} />
                <Route path='/articles' element={<PrivateRoute><CreateArticle /></PrivateRoute>} />
            </Routes>
        </BrowserRouter>
    )
}

export { RouterApp }