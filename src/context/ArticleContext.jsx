import { createContext, useContext, useState } from "react"
import {
    getArticles as getArticlesApi,
    getOneArticle as getOneArticleApi,
    deleteArticle as deleteArticleApi,
    createArticle as createArticleApi,
    updateArticle as updateArticleApi
} from "../services/articlesApi"

const ArticleContext = createContext()

const ArticleProvider = ({ children }) => {

    const [articles, setArticles] = useState([]) // Stores the list of articles provided by the API.
    const [oneArticle, setOneArticle] = useState(null) // Stores the currently selected article.

    const getArticles = async (queryParams) => { // It optionally acepts query params that will be sent to the API to fetch the correct data.
        try {
            const data = await getArticlesApi(queryParams)
            if (data.success) {
                setArticles(data.data) // If the request was successfull, 'articles' will contain the array of articles on the data base.
                return data
            }
            return null
        } catch (error) {
            console.log(error)
        }
    }

    const getOneArticle = async (id) => {
        try {
            const data = await getOneArticleApi(id)
            if (data.success) {
                setOneArticle(data.data)
                return data
            }
            return null
        } catch (error) {
            console.log(error)
        }
    }

    const deleteArticle = async (id) => {  // Returns a boolean value indicating success or failure.
        try {
            const data = await deleteArticleApi(id)
            if (data.success) {
                return true
            }
            return false
        } catch (error) {
            console.log(error)
        }
    }

    const createArticle = async (newArticleData) => { // Connects with the API and sends the data that the user wrote to create a new article.
        try {
            const data = await createArticleApi(newArticleData)
            if (data.success) {
                return true // Returns true if the operation was successful.
            }
            return false
        } catch (error) {
            console.log(error)
        }
    }

    const updateArticle = async (id, newValues) => {
        try {
            const data = await updateArticleApi(id, newValues)
            if (data.success) {
                return data.data // Returns the updated article object on success.
            }
            return false
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <ArticleContext.Provider value={{ articles, getArticles, oneArticle, getOneArticle, deleteArticle, createArticle, updateArticle, setOneArticle }}>
            {children}
        </ArticleContext.Provider>
    )
}

export { ArticleContext, ArticleProvider }