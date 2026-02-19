const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const userId = "12345";

        const token = jwt.sign(
            { id: userId }, 
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: "התחברת בהצלחה!",
            token: token
        });

    } catch (error) {
        console.error(error); 
        return res.status(500).json({ message: "שגיאה בשרת בזמן התחברות" });
    }
};