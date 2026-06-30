import { useContext, useEffect, useState } from "react"
import { ArticleContext } from "../context/ArticleContext"
import { useNavigate, useParams } from "react-router-dom"
import { Header } from '../components/Header'
import '../styles/article.css'

const Article = () => {

    const { oneArticle, getOneArticle, deleteArticle, updateArticle, setOneArticle } = useContext(ArticleContext)
    const navigate = useNavigate()
    const { id } = useParams()
    const [update, setUpdate] = useState(false)
    const [newValues, setNewValues] = useState({})

    useEffect(() => {
        getOneArticle(id)
    }, [id])

    useEffect(() => {
        oneArticle && setNewValues(oneArticle) // NewValues has the same data as oneArticle but this can be modified.
    }, [oneArticle])

    const handleClickDelete = async () => {
        await deleteArticle(id)
        navigate('/') // After deleting an article the user is redirected to home.
    }

    const handleChangeUpdate = (e) => {
        const { name, value } = e.target
        setNewValues({ ...newValues, [name]: value }) // NewValues has the values of the original article but modifies them.
    }

    const handleSubmitUpdate = async (e) => {
        e.preventDefault()
        try {
            const data = await updateArticle(id, newValues)
            if (data) {
                setOneArticle(data) // The article shown must have the new values (updated values).
                setUpdate(false) // A boolean variable to control if in the user will see the info of the article or the inputs to change the fields.
            } else {
                setUpdate(true)
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <Header />
            <section className="article">
                {
                    oneArticle ? update ? <div className="article-update">
                        <form onSubmit={handleSubmitUpdate}>
                            <label htmlFor="title">Title</label>
                            <input type="text" name="title" placeholder="Type the title..." value={newValues.title} onChange={handleChangeUpdate} />
                            <label htmlFor="subtitle">Subtitle</label>
                            <input type="text" name="subtitle" placeholder="Type the subtitle..." value={newValues.subtitle} onChange={handleChangeUpdate} />
                            <label htmlFor="category">Category (optional)</label>
                            <input type="text" name="category" placeholder="Type the category..." value={newValues.category} onChange={handleChangeUpdate} />
                            <label htmlFor="text">Text</label>
                            <textarea type="text" name="text" placeholder="Type the text..." value={newValues.text} onChange={handleChangeUpdate} />
                            <button>
                                Update
                            </button>
                        </form>
                    </div> :
                        <section className="edit-article">
                            <div className="one-article">
                                <p className="one-article-category">
                                    {oneArticle.category}
                                </p>
                                <h2 className="one-article-title">
                                    {oneArticle.title}
                                </h2>
                                <p className="one-article-subtitle">
                                    {oneArticle.subtitle}
                                </p>
                                <p className="one-article-text">
                                    {oneArticle.text}
                                </p>
                                <p className="one-article-date">
                                    {new Date(oneArticle.createdAt).toLocaleDateString('es-AR')}
                                </p>
                            </div>
                            <div className="article-options">
                                <button className="article-delete-btn" onClick={handleClickDelete}>
                                    Delete
                                </button>
                                <button onClick={() => setUpdate(true)}>
                                    Update
                                </button>
                            </div>
                        </section>
                        :
                        <p className="article-error">
                            Error with this article
                        </p>
                }
            </section>
        </>

    )
}

export { Article }