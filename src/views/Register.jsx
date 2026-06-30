import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import '../styles/register.css'

const Register = () => {

    const [userInput, setUserInput] = useState({})
    const [isSucess, setIsSuccess] = useState(null)
    const { register, user } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleChangeRegister = (e) => {
        const { name, value } = e.target
        setUserInput({ ...userInput, [name]: value }) // It saves the user´s data to send it to the data base.
    }

    const handleSubmitRegister = async (e) => {
        e.preventDefault()
        try {
            const data = await register(userInput)
            if (data?.success) {
                setIsSuccess(true)
                navigate('/')
            } else {
                setIsSuccess(false)
            }

        } catch (error) {
            console.log(error)
            setIsSuccess(false)
        }
    }

    return (
        <section className="register">
            <div className="register-title">
                <h2 className="register-welcome-title">
                    Welcome to your source of information!!
                </h2>
                <p className="register-welcome-text">
                    Join our beautiful community to start reading about your favourites topics.
                </p>
            </div>
            <form className="register-form" onSubmit={handleSubmitRegister}>
                <label htmlFor="username">Username</label>
                <input type="text" name="username" placeholder="Username..." onChange={handleChangeRegister} />
                <label htmlFor="email">Email</label>
                <input type="email" name="email" placeholder="Email..." onChange={handleChangeRegister} />
                <label htmlFor="password">Password</label>
                <input type="password" name="password" placeholder="Password..." onChange={handleChangeRegister} />
                <label htmlFor="degree">Degree (optional)</label>
                <input type="text" name="degree" placeholder="Degree..." onChange={handleChangeRegister} />
                <textarea name="biography" placeholder="Biography (optional)..." onChange={handleChangeRegister}></textarea>
                <button className="register-submit-btn">
                    Submit
                </button>
                <p>
                    {
                        isSucess === false && 'Some fields are incorrect'
                    }
                </p>

            </form>
            <img src="/assets/registerAnimation.png" alt="register illustration of a group of people." />
        </section>
    )
}

export { Register }