import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const server = express()

const PORT = process.env.PORT || 3000

server.use(express.json())

server.post("/students",(req ,res)=>{
    console.log("req.body");
    
});

server.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
})
