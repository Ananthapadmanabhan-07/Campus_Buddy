const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
    try {
        const token = req.headers['authorization'].split(' ')[1];
        if (token) {
            const jwtResponse = jwt.verify(token, process.env.JWT_SECRET);
            console.log(jwtResponse);
            req.payload = jwtResponse.userId;
            next();
        }
    } catch (err) {
        return res.status(403).json("please login");
    }
};

module.exports = jwtMiddleware;