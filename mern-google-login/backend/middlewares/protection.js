import jwt from "jsonwebtoken"

export const authMiddleware = (req, res, next)=>{
    try {
        console.log("request aayi")
        const token = req.headers["authorization"]?.split(" ")[1]
        console.log(token)

        if(!token){
             return res.status(401).json({message: "Unauthorized"})
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded
        console.log(req.user)
        next()

    } catch (error) {
        console.log(error.message)
    }
}