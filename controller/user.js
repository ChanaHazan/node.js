const jwt = require('jsonwebtoken')

const users = [
    { id: "1", firstName: "haya", lastName: "cohen", passWord:"1234" },
    { id: "2", firstName: "yael", lastName: "levi",passWord:"4567" },
    { id: "3", firstName: "esti", lastName: "cohen",passWord:"8569" }
]

exports.login=(req,res)=>{
    const { username, password } = req.body
    if (!username || !password) {
        return res.status(400).json({message:'All fields are required'})
    }
    const activeUser = users.find(x=>x.passWord === password)
    if(!activeUser)
        {
            res.status(401).json({ err: "user not found" })
        }
    const userInfo={
        fName:activeUser.firstName,
        lname:activeUser.lastName,
        id:activeUser.id
    }

    const token=jwt.sign(userInfo,"60cce3f8bf6b98c4a6122de1fe3668eb263dfda52645b5beaa2aec7708b774fbc5997d51089c94955f57541df20967d616e0959358c2d8ae97d5e82575d5e0bd")
    res.send(token)
}