import { Trash2 } from "lucide-react";
import { Todotypes } from "../types/todo"

interface ToDoItemProps{
    todo:Todotypes;
    onCompleteChange: (id:number, completed:boolean)=>void;
    onDelete:(id:number)=>void;

}
const ToDoItem = ({todo, onCompleteChange, onDelete}: ToDoItemProps) => {
  return (
    <div className="flex items-center gap-1">
      <label className="flex gap-2 items-center border rounded-md p-2 bg-white hover:bg-slate-100 grow">
        <input 
        type="checkbox" 
        checked={todo.completed}
        onChange={(e)=>onCompleteChange(todo.id, e.target.checked)}
        className="scale-125"/>
        <span className={todo.completed ? "line-through text-gray-400" : " "}>{todo.title}</span>
      </label>
      <button onClick={()=>onDelete(todo.id)}>
        <Trash2 size={20} className="text-gray-500"/>
      </button>
    </div>
  )
}

export default ToDoItem
