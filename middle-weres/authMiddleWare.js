const jwt = require('jsonwebtoken');

exports.ErrorHandler=(err, req, res, next) => {
    console.log(err.stack);
    res.send("Something broke!");
}

module.exports = (req, res, next) => {
    try {
        // בדיקה אם בכלל נשלח Header של Authorization
        if (!req.headers.authorization) {
            return res.status(401).json({ message: "אימות נכשל - חסר טוקן בבקשה" });
        }

        // חילוץ הטוקן
        const token = req.headers.authorization.split(' ')[1];
        
        // אימות הטוקן
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        
        // שמירת נתוני המשתמש להמשך
        req.userData = { userId: decodedToken.id };
        
        next();
    } catch (error) {
        // --- כאן אנחנו מוסיפים את הבדיקות הספציפיות לטוקן ---
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "פג התוקף של הטוקן, נא להתחבר מחדש" });
        }
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: "טוקן לא תקין או שגוי" });
        }

        // שגיאה כללית אחרת בתהליך האימות
        return res.status(401).json({ message: "אימות נכשל" });
    }
};