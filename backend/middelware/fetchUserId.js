const jwt = require("jsonwebtoken");
const JWT_SCERET = "thisisalumniportal";

const fetchUserId = (req, res, next) => {

    const token = req.header("token")
    if (!token) {
       return res.status(404).json({ success: false, msg: "Authentication is not done!" })
    }
    try {
        const data = jwt.verify(token,JWT_SCERET)
        req.user = data.user
        next()
    } catch (error) {
       return res.json({success:false,msg: "Authentication is not done"})
    }
}

module.exports = fetchUserId