import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:8000/",
    headers: {
        "Content-Type": "application/json",
    },
})

export const get = async <T>(endpoint: string): Promise<T> => {
    try {
        const response = await api.get<T>(endpoint)
        return response.data
    } catch (error) {
        console.error("API GET Error:", error)
        throw error
    }
}

export const post = async <T>(endpoint: string, data: any): Promise<T> => {
    try {
        const response = await api.post<T>(endpoint, data)
        return response.data
    } catch (error) {
        console.error("API POST Error:", error)
        throw error
    }        
} 

export const put = async <T>(endpoint: string, data: any): Promise<T> => {
    try {
        const response = await api.put<T>(endpoint, data)
        return response.data
    } catch (error) {
        console.error("API PUT Error:", error)
        throw error
    }
}

export const del = async <T>(endpoint: string): Promise<T> => {
    try {
        const response = await api.delete<T>(endpoint)
        return response.data
    } catch (error) {
        console.error("API DELETE Error:", error)
        throw error
    } 
}

