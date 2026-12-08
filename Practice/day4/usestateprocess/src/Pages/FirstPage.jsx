import {  useState } from "react"


const FirstPage = () => {
  
    const [show,setShow]= useState("")
    const [savedata,setSaveData]= useState([])
    const handleChange=(e)=>{
        setShow(e.target.value)
        console.log(show);
        
    }

    const handleClick =()=>{
        alert("your successfully loggedin...")

    }

    const handleSubmit=(e)=>{
        e.preventdefault()
    }
   
    return (
    <>
    
        <form onSubmit={handleSubmit}>
            <div className="flex justify-center items-center my-40">
         <div className="flex flex-col border rounded-2xl w-100 h-80 ">
        <h1 className="text-2xl text-center mt-3"> Login Form</h1>
        <input type="text" placeholder="enter your name..." onChange={handleChange}  className="border w-70 rounded mx-12 mt-10 " />
        <input type="password" placeholder="enter your password..." onChange={handleChange} className="border w-70 rounded mx-12 mt-5"/>
        <button className="bg-black text-white rounded w-25 my-10 mx-35" onClick={handleClick}>login</button>
       
    </div>
    </div>
        </form>
   
   
    </>
  )
}

export default FirstPage