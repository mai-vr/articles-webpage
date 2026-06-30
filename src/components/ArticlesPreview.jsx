import { useContext, useEffect, useState } from "react"
import { ArticleContext } from "../context/ArticleContext"
import { useNavigate } from "react-router-dom"
import '../styles/articles-preview.css'

const ArticlesPreview = () => {

    const { articles, getArticles } = useContext(ArticleContext)
    const navigate = useNavigate()

    const [page, setPage] = useState(1) // First page by default.
    const [category, setCategory] = useState('')
    const [sort, setSort] = useState('createdAt')
    const [order, setOrder] = useState('desc')
    const limit = 4

    useEffect(() => {
        getArticles({ page, limit, category, sort, order }) // By default limit will be 4 articles per page.
    }, [page, category, sort, order])

    const handleClickArticle = (id) => {
        navigate(`/articles/${id}`)
    }

    const handlePrevPage = () => {
        setPage(p => Math.max(p - 1, 1)) // The min. limit is page 1.
    }

    const handleNextPage = () => {
        setPage(p => p + 1)
    }

    const handleChangeCategory = (e) => {
        setCategory(e.target.value)
        setPage(1) // If the filter change the page must be the first one.
    }

    const handleChangeSort = (e) => {
        setSort(e.target.value)
        setPage(1)
    }

    const handleChangeOrder = (e) => {
        setOrder(e.target.value)
        setPage(1)
    }

    return (
        <section className="articles-preview">
            <div className="filters-section">
                <label>
                    Category
                    <select value={category} onChange={handleChangeCategory}>
                        <option value="">All</option>
                        <option value="biology">Biology</option>
                        <option value="software">Software</option>
                        <option value="astronomy">Astronomy</option>
                    </select>
                </label>
                <label>
                    Sort by
                    <select value={sort} onChange={handleChangeSort}>
                        <option value="title">Title</option>
                        <option value="createdAt">Date</option>
                    </select>
                </label>
                <label>
                    Order by
                    <select value={order} onChange={handleChangeOrder}>
                        <option value="asc">Newest [ Z-A ]</option>
                        <option value="desc">Oldest [ A-Z ]</option>
                    </select>
                </label>
            </div>
            <div className="articles-preview-cards">
                {
                    articles.length > 0 ? articles.map(m => (
                        <div className="articles" key={m._id} onClick={() => handleClickArticle(m._id)}>
                            <h2 className="articles-preview-title">
                                {m.title}
                            </h2>
                            <p className="articles-preview-category">
                                {m.category}
                            </p>
                            <p className="articles-preview-subtitle">
                                {m.subtitle}
                            </p>
                            <p className="articles-preview-date">
                                {new Date(m.createdAt).toLocaleDateString('es-AR')}
                            </p>
                        </div>
                    )) :
                        <p>No articles uploaded</p>
                }
            </div>
            <div className="articles-pagination">
                <button onClick={handlePrevPage}>
                    Previous
                </button>
                <p>
                    Page: {page}
                </p>
                <button onClick={handleNextPage} disabled={articles?.length < 4}>
                    Next
                </button>
            </div>

        </section>
    )
}

export { ArticlesPreview }