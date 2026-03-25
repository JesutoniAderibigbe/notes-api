const jwt = require('jsonwebtoken')

//// This is a middleware function — it has access to req, res, and next
// next is a function that tells Express to move on to the next middleware or route handler
// If we don't call next(), the request stops here


const protect = (req, res, next) => {
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({ message: 'Unauthorized access' })
    }

    const token = authHeader.split(' ')[1]

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = { userId: decoded.userId }
        next()
    }
    catch(error){
        res.status(401).json({ message: 'Invalid token' })
    }
}




module.exports = protect