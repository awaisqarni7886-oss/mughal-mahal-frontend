import axios from 'axios'
import { API_BASE } from './config'

const bookingApi = axios.create({
    baseURL: API_BASE,
    withCredentials: true
})

export default bookingApi
