import { ArticlesPreview } from "../components/ArticlesPreview"
import { Header } from "../components/Header"
import '../styles/home.css'

const Home = () => {
    return (
        <section className="home">
            <Header />
            <div className="home-welcome">
                <h2 className="home-welcome-title">
                    Your box of ideas!!
                </h2>
                <p className="home-welcome-text">
                    "You fail only if you stop writing"
                </p>
                <p className="home-welcome-quote">
                    - Ray Bradbury.
                </p>
                <img className="home-welcome-img" src="/assets/girlWriting.png" alt="A girl writing with a pencil." />
            </div>
            <ArticlesPreview />
        </section>
    )
}

export { Home }