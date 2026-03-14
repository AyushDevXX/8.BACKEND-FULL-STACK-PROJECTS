
import axios from "axios"

// url = `http://localhost:3000/user/auth/google?code=${code}`

// export const googleAuth = (code) =>{
//     return (
//         axios.get(url, {withCredentials: true})
//     )
// }

const api = axios.create({
    baseURL: "http://localhost:3000/user/auth/"
})

export const googleAuth = (code) => {
    return api.get(`/google?code=${code}`)
}

