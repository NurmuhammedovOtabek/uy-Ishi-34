const jwt = require("jsonwebtoken")
const {secretKey} = require("../routes/user.routes")

function auth(req,res,next){
    let token = req.headers.authorization?.split(" ")?.[1]
    if(!token){
        return res.status(401).json({message: "token not exists"})
    }
    try{
        const data = jwt.verify(token, secretKey)
        next()
    }catch(e){
        res.status(401).json({message: "token wrong"})
    }
}

module.exports = auth