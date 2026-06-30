import { createContext, useContext, useState, useEffect } from "react"
import { loginUser, registerUser } from "../services/authApi"
import { jwtDecode } from 'jwt-decode'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const STORED_TOKEN = 'authToken' // Key used to store the authentication token in localStorage.
    const [user, setUser] = useState(null) // All the user info.
    const [authError, setAuthError] = useState(false) // Indicates whether an authentication error occurred.
    const [token, setToken] = useState(null)  // Stores the JWT authentication token.
    const [isAuthLoading, setIsAuthLoading] = useState(true)

    useEffect(() => { // Checks if a token exists in localStorage and restores the user session.
        const storedToken = localStorage.getItem(STORED_TOKEN)
        if (storedToken) {
            setToken(storedToken)
            const decodedData = jwtDecode(storedToken) // Decodes the JWT to retrieve user information.
            setUser({ id: decodedData._id, username: decodedData.username, email: decodedData.email, degree: decodedData.degree && decodedData.degree, biography: decodedData.biography && decodedData.biography })
        }
        setIsAuthLoading(false)
    }, [])

    const register = async (newUserData) => {
        const data = await registerUser(newUserData) // Sends data to the API.

        if (data.success) { // If successful, stores the token and creates the user session.
            const userToken = data.data.token
            setToken(userToken)
            localStorage.setItem(STORED_TOKEN, userToken)

            const decodedData = jwtDecode(userToken) // Decodes the token to extract user information.
            setUser({ id: decodedData.id, username: decodedData.username, email: decodedData.email, degree: decodedData.degree && decodedData.degree, biography: decodedData.biography && decodedData.biography })
            return data
        } else {
            setAuthError(true)
        }
    }

    const login = async (userData) => { // Stores the JWT token and updates the global user state
        const data = await loginUser(userData) // Sends the data to the data base throw the API.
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
        <AuthContext.Provider value={{ user, register, login, isAuthLoading, logout, setUser, }} >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }