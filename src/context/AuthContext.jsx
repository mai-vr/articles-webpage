import { createContext, useContext, useState, useEffect } from "react"
import { loginUser, registerUser } from "../services/authApi"
import { jwtDecode } from 'jwt-decode'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const STORED_TOKEN = 'authToken'
    const [user, setUser] = useState(null) // Toda la info. del usuario.
    const [authError, setAuthError] = useState(false)
    const [token, setToken] = useState(null)
    const [isAuthLoading, setIsAuthLoading] = useState(true)
    const [expandSidenav, setExpandSidenav] = useState(false)

    useEffect(() => {
        const storedToken = localStorage.getItem(STORED_TOKEN)
        if (storedToken) {
            setToken(storedToken)
            const decodedData = jwtDecode(storedToken)
            setUser({ id: decodedData._id, username: decodedData.username, email: decodedData.email, degree: decodedData.degree && decodedData.degree, biography: decodedData.biography && decodedData.biography })
        }
        setIsAuthLoading(false)
    }, [])

    const register = async (newUserData) => {
        const data = await registerUser(newUserData) // Sends data to the API.

        if (data.success) {
            const userToken = data.data.token
            setToken(userToken)
            localStorage.setItem(STORED_TOKEN, userToken)

            const decodedData = jwtDecode(userToken)
            setUser({ id: decodedData.id, username: decodedData.username, email: decodedData.email, degree: decodedData.degree && decodedData.degree, biography: decodedData.biography && decodedData.biography })
            return data
        } else {
            setAuthError(true)
        }
    }

    const login = async (userData) => {
        const data = await loginUser(userData)
        console.log(data)

        if (data.success) {
            const userToken = data.data.token

            localStorage.setItem(STORED_TOKEN, userToken)
            setToken(userToken)

            const decodedData = jwtDecode(userToken)
            console.log(decodedData)
            setUser({ id: decodedData.id, username: decodedData.username, email: decodedData.email, degree: decodedData.degree && decodedData.degree, biography: decodedData.biography && decodedData.biography })
            return data
        } else {
            setAuthError(true)
        }
    }

    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem(STORED_TOKEN)
    }

    return (
        <AuthContext.Provider value={{ user, register, login, isAuthLoading, logout, setUser, setExpandSidenav, expandSidenav }} >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }