const jwt = require("jasonwebtoken");
function auth(req,res,next){
    const token = req.headers.authorization;
    if(!token){
        return res.status(403).json({
            msg:"token missing"
        });
    }
    try{
        const decoded = jwt.verify(
            token,process.env.JWT_SECRET
        );
        req.userId = decoded.id;
        next();
    }catch(e){
        res.status(403).json({
            msg:"invalid credentials"
        });
    }
}

module.exports = auth;