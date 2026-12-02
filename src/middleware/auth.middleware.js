import jwt from "jsonwebtoken"
 
const verifyJwt = (req, res,next) => {
    const header = req.headers.authorization

    if (!header) {
       return res.status(401).json({
            success: false,
            message: "Access token is required"
        })
    }

    const part = header.split(" ")
    const token = part[1]

    if (!token || part[0] != "Bearer") {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization header"
        })
    }
   try {
    
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next();
} catch (error) {
    
       return res.status(401).json({
           success: false,
           message: "Invalid or expired token"
       })
}
}

export {verifyJwt}