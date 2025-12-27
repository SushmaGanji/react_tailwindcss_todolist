import { useEffect, useState } from "react";
import { Todotypes } from "../types/todo";
import { dummyData } from "../data/todos";

const useTodoHook = () => {
    const[toDos, setToDos]=useState(()=>{
    const savedTodo :Todotypes[]=JSON.parse(localStorage.getItem("todoItem") || "[]");
    return savedTodo.length >0 ? savedTodo :dummyData
  })

  useEffect(()=>{
    localStorage.setItem("todoItem", JSON.stringify(toDos));
  },[toDos])
  function setToDoCompleted(id:number, completed:boolean){
setToDos((prevToDos)=>prevToDos.map((toDo)=>toDo.id===id ? {...toDo, completed:completed}: toDo))
  }
  const addToDo=(title:string)=>{
setToDos(prevToDos=>[
  {
    id:Date.now(),
    title:title,
    completed:false
  },
  ...prevToDos
])
  }
  const deleteToDo=(id:number)=>{
    setToDos(prevToDos=>prevToDos.filter(todo=>todo.id!== id))

  }
  const deleteAllCompleted=()=>{
    setToDos(prevToDos=>prevToDos.filter(toDo=> !toDo.completed))
  }
return{
  toDos,
  setToDoCompleted,
  addToDo,
  deleteToDo,
  deleteAllCompleted
}
 
}

export default useTodoHook
