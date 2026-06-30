import { useContext, useState } from "react"
import { ArticleContext } from "../context/ArticleContext"
import { useNavigate } from "react-router-dom"
import '../styles/create-article.css'

const CreateArticle = () => {

    const [articleInput, setArticleInput] = useState(null)
    const navigate = useNavigate()
    const { createArticle } = useContext(ArticleContext)

    const handleChangeArticle = (e) => {
        const { name, value } = e.target
        setArticleInput({ ...articleInput, [name]: value.toLowerCase() }) // Save the values of the article written by the user.
    }

    const handleSubmitCreate = async (e) => {
        e.preventDefault()
        try {
            const data = await createArticle(articleInput) // Return true if the process is successfull.

            if (data) {
                navigate('/')
            }
        } catch (error) {
            setResult(false)
        }
    }

    return (
        <section className="create-article">
            <div className="create-article-title">
                <h2 className="create-article-welcome">
                    We want to know what you are passionate about!!
                </h2>
                <p className="create-article-welcome-text">
                    Start writing about what you feel interesting.
                </p>
                <img className="create-article-welcome-img" src="/assets/personHugPencil.png" alt="a person hugging a pencil." />
            </div>
            <form onSubmit={handleSubmitCreate}>
                <label htmlFor="title">Title</label>
                <input type="text" name="title" placeholder="Type the title..." onChange={handleChangeArticle} />
                <label htmlFor="subtitle">Subtitle</label>
                <input type="text" name="subtitle" placeholder="Type the subtitle..." onChange={handleChangeArticle} />
                <label htmlFor="category">Category (optional)</label>
                <input type="text" name="category" placeholder="Type the category..." onChange={handleChangeArticle} />
                <label htmlFor="text">Text</label>
                <textarea type="text" name="text" placeholder="Type the text..." onChange={handleChangeArticle} />
                <button>
                    Submit
                </button>
            </form>
        </section>
    )
}

export { CreateArticle }