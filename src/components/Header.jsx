import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import '../styles/header.css'

const Header = () => {

    const { logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleClickLogout = () => {
        logout()
        navigate('/welcome')
    }

    return (
        <section className="header">
            <nav className="header-nav">
                <ul className="header-nav-list">
                    <li className="header-nav-item">
                        <a className="header-nav-link header-nav-logo" href="/">
                            <img src="/assets/logo.png" alt="Brand´s logo" />
                            Articles.com
                        </a>
                    </li>
                    <li className="header-nav-item">
                        <a className="header-nav-link" href="/articles">Create article</a>
                    </li>
                    <li className="header-nav-item">
                        <button className="header-nav-btn" onClick={handleClickLogout}>Log out</button>
                    </li>
                </ul>
            </nav>
        </section>
    )
}

export { Header }