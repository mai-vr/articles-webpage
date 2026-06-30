const API_URL = 'https://proyecto-final-backend-2637.onrender.com'

const registerUser = async (newUserData) => {
    try {
        const { username, email, password, degree, biography } = newUserData

        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUserData)
        })

        const data = await response.json()
        return data

    } catch (error) {
        console.log(error)
        return error.message
    }
}

const loginUser = async (userData) => {
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        })

        const data = response.json()
        return data
    } catch (error) {
        console.log(error)
        return error.message
    }
}

export { registerUser, loginUser }