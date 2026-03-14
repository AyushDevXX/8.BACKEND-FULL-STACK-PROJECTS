import jwt from "jsonwebtoken"

export const isAuthenticated = (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({ success: false, message: "Please login to access the route..." })
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY)

        if (!decoded) {
            return res.status(401).json({ success: false, message: "Authentication Failed..." })
        }
        req.user = decoded
        console.log(req.user)
        next()
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server Error" })
    }
}

export const isLoggedOut = async(req, res, next)=>{
    try {
        const token = req.cookies.token
        if(!token){
            next()
        }
        return res.status(400).json({message: "user must be logged out to access this route...."})
    } catch (error) {
        return res.status(500).json({message: "internal server error...."})
    }
}