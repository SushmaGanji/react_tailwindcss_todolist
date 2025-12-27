import React, { useState } from "react"
interface ToDoFormProps{
    onSubmit:(title:string)=>void
}
const ToDoForm = ({onSubmit}:ToDoFormProps) => {
    const[input,setInput]=useState("")
    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
         e.preventDefault();
         if(!input.trim())
         {
            return
         }

       onSubmit(input)
      setInput("")
    }
    return (
    <form  className="flex" onSubmit={handleSubmit}>
        <input 
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        placeholder="what needs to be done?"
        className="rounded-s-md grow border border-gray-400 p-2"/>
  <button type="submit" className="w-16 rounded-e-md  bg-slate-900 text-white hover:bg-slate-800">Add</button>
    </form>
  )
}

export default ToDoForm
