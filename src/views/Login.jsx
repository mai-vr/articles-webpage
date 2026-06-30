import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import '../styles/login.css'

const Login = () => {

    const [userInput, setUserInput] = useState({})
    const [result, setResult] = useState(null)
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setUserInput({ ...userInput, [name]: value })
    }

    const handleSubmitForm = async (e) => {
        e.preventDefault()
        try {
            const data = await login(userInput)

            if (data?.success) {
                setResult(true)
                navigate('/')
            } else {
                setResult(false)
            }

        } catch (error) {
            console.log(error)
            setResult(false)
        }
    }

    return (
        <section className="login">
            <div className="login-title">
                <h2 className="login-welcome-title">
                    We are happy you are back!!
                </h2>
                <p className="login-welcome-text">
                    Write your email and your password to continue reading about your favourites topics.
                </p>
            </div>
            <form className="login-form" onSubmit={handleSubmitForm}>
                <div>
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" name="email" placeholder="Email..." className="form-control" onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" placeholder="Password..." className="form-control" onChange={handleChange} />
                </div>
                <div>
                    <button className="login-submit-btn">
                        Submit
                    </button>
                </div>
            </form>
            <p className="login-result">
                {
                    result === true && 'Login successfully'
                }
            </p>
            <img src="/assets/loginAnimation.png" alt="Login illustration of a man reading." />
        </section>
    )
}

export { Login }