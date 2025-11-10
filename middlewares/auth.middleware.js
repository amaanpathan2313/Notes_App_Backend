
var jwt = require('jsonwebtoken');
require('dotenv').config();



const authMiddleware = (req, res, next) => {

    /// checks the token 
    // if token valid , then allow next 
    // else send response as UnAuthorized

    const token = req.headers?.authorization.split(" ")[1];  // Optional chaining

    if (!token) {
        return res.status(404).json({ msg: `Token not found ! ` })
    }


    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);

        req.user = decoded.userId;
        next();  

    } catch (err) {

       
        return res.status(401).json({msg: "Invalid or expired token", error: err.message });



    };

}
module.exports = authMiddleware;