import express, { Router } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const server = express()

server.use(express.json())
server.use(cors())

const arr = [{id:1, name:"sriakash", course:"mernstack"},
            {id:2, name:"sriakash", course:"mernstack"},
            {id:3, name:"sriakash", course:"mernstack"}]

server.get("/students",(req,res)=>{
    res.json(arr)
})

server.get("/students/:id",(req,res)=>{
    
    const studentID = req.params.id;

    res.send(`student ID is ${studentID}`)

})

const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
})

// http://localhost:5000/students/:id