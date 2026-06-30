import { useNavigate } from "react-router-dom"
import '../styles/welcome.css'

const Welcome = () => {

    const navigate = useNavigate()

    const handleClickLogIn = () => {
        navigate('/login')
    }

    const handleClickRegister = () => {
        navigate('/register')
    }

    return (
        <section className="welcome">
            <div className="welcome-description">
                <h3 className="welcome-text">
                    Welcome to
                </h3>
                <h1 className="welcome-brand-title">
                    Articles.com
                </h1>
                <p className="welcome-subtitle">
                    Your source of information
                </p>
                <div className="welcome-btn">
                    <button type="button" className="welcome-login-btn" onClick={handleClickLogIn}>
                        Log in
                    </button>
                    <button type="button" className="welcome-register-btn" onClick={handleClickRegister}>
                        Register
                    </button>
                </div>
            </div>
            <img src="/assets/welcomeAnimation.png" alt="A man in a chair drinking a coffee" className="welcome-brand-logo" />
        </section>
    )
}

export { Welcome }