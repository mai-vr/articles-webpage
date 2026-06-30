const API_URL = 'https://proyecto-final-backend-2637.onrender.com'
const TOKEN = localStorage.getItem('authToken')

const getArticles = async (queryParams) => {
    try {
        const { page, limit, category, sort, order } = queryParams

        const response = await fetch(`${API_URL}/api/articles?page=${page}&limit=${limit}&category=${category}&sort=${sort}&order=${order}`, {
            method: 'GET',
            headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${TOKEN}` }
        })
        const data = await response.json()
        return data

    } catch (error) {
        console.log(error.message)
        return error.message
    }
}

const getOneArticle = async (idArticle) => {
    try {
        // const token = localStorage.getItem('authToken')

        const response = await fetch(`${API_URL}/api/articles/${idArticle}`, {
            method: 'GET',
            headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${TOKEN}` }
        })
        const data = await response.json()
        return data

    } catch (error) {
        console.log(error)
        return error.message
    }
}

const createArticle = async (articleData) => {

    try {
        const response = await fetch(`${API_URL}/api/articles`, {
            method: 'POST',
            headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${TOKEN}` },
            body: JSON.stringify(articleData)
        })
        const data = await response.json()
        console.log(data)
        return data

    } catch (error) {
        console.log(error)
        return error.message
    }
}

const updateArticle = async (idArticle, newData) => {
    try {
        const response = await fetch(`${API_URL}/api/articles/${idArticle}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${TOKEN}` },
            body: JSON.stringify(newData)
        })
        const data = await response.json()
        return data

    } catch (error) {
        console.log(error)
        return error.message
    }
}

const deleteArticle = async (idArticle) => {
    try {
        const response = await fetch(`${API_URL}/api/articles/${idArticle}`, {
            method: 'DELETE',
            headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${TOKEN}` }
        })
        const data = await response.json()
        return data

    } catch (error) {
        console.log(error)
        return error.message
    }
}

export { getArticles, getOneArticle, createArticle, updateArticle, deleteArticle }