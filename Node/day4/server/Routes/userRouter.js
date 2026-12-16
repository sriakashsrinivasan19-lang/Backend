import express from 'express'

const router = express.Router()

router.get("/students",(req,res)=>{
   res.send("all students");
    
});

router.post("/students",(req,res)=>{
    res.send("create students");
});

router.get("/students/:id",(req,res)=>{
    res.send("update students");
});

router.delete("/students",(req,res)=>{
    res.send("detleted students")
})

export default router
