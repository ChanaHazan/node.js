const jwt = require('jsonwebtoken');

exports.ErrorHandler=(err, req, res, next) => {
    console.log(err.stack);
    res.send("Something broke!");
}

module.exports = (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            return res.status(401).json({ message: "אימות נכשל - חסר טוקן בבקשה" });
        }

        const token = req.headers.authorization.split(' ')[1];
        
        // אימות הטוקן
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        
        req.userData = { userId: decodedToken.id };
        
        next();
    } catch (error) {
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "פג התוקף של הטוקן, נא להתחבר מחדש" });
        }
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: "טוקן לא תקין או שגוי" });
        }

        return res.status(401).json({ message: "אימות נכשל" });
    }
};