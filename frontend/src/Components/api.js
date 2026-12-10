import axios from "axios"

const API = axios.create({
    baseURL: "https://individual-project-zkot.vercel.app"
})

export default API
