import api from './api'

export const getProducts = async () => {
    const response = await api.get('/api/products')
    return response.data
}

export const getSingleProduct = async (id) => {
    const response = await api.get(`/api/products/${id}`)
    return response.data
}