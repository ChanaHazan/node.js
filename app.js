const express=require('express')
const app = express()
app.use(express.json())
const studentsRouter=require('./routes/school')
const userRouter=require('./routes/user')

app.use('/school', studentsRouter)
app.use('/user',userRouter)

app.listen(6000,()=>{
    console.log("port 3000");
})