import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import userRoutes from './Routes/userRouter.js'


dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json({
  "name":"Sriakash",
  "mobile":"9840986931"
}))
app.use("/api", userRoutes)


app.get("/api/users",(req,res)=>{
    res.send("students api is working")
    
})


app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
    
})
// http://localhost:5000/api/students
