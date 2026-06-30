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

    const [articles, setArticles] = useState([])
    const [oneArticle, setOneArticle] = useState(null)

    const getArticles = async (queryParams) => {
        try {
            const data = await getArticlesApi(queryParams)
            if (data.success) {
                setArticles(data.data)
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

    const deleteArticle = async (id) => {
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

    const createArticle = async (newArticleData) => {
        try {
            const data = await createArticleApi(newArticleData)
            if (data.success) {
                return true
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
                return data.data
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